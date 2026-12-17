# Copie la base du site (data/ sur InfinityFree) vers E:\wamp64\www\salle\data, par FTP chiffre (TLS).
#
#   Premiere fois :  powershell -ExecutionPolicy Bypass -File sauvegarde-salle.ps1 -Setup
#                    (demande le mot de passe FTP, le chiffre pour ton compte Windows, puis copie)
#   Ensuite :        lancee chaque dimanche par la tache planifiee "Sauvegarde salle"
#
# L'identifiant et le mot de passe sont dans %APPDATA%\salle-sauvegarde\ftp.xml, chiffre par Windows (DPAPI) :
# seul ton compte sur ce PC peut le relire. Il n'est jamais dans ce script ni dans git.
# Le mot de passe de ~\.infinityfree-ftp.txt est deja en clair sur le disque : il est converti une seule fois,
# chiffre aussitot par DPAPI dans ftp.xml, puis le fichier texte est supprime.
[Diagnostics.CodeAnalysis.SuppressMessageAttribute('PSAvoidUsingConvertToSecureStringWithPlainText', '', Justification = 'mot de passe lu une fois depuis un fichier texte, chiffre aussitot par DPAPI puis fichier supprime')]
param([switch]$Setup)
$ErrorActionPreference = 'Stop'

$HostFtp = 'ftpupload.net'
$Remote  = '/theboy.fast-page.org/htdocs/data'
$Dest    = 'E:\wamp64\www\salle\data'
$Dir     = Join-Path $env:APPDATA 'salle-sauvegarde'
$CredF   = Join-Path $Dir 'ftp.xml'
$Log     = Join-Path $Dir 'journal.log'
New-Item -ItemType Directory -Force -Path $Dir | Out-Null
function Write-Log($m) { $l = "$(Get-Date -Format 'yyyy-MM-dd HH:mm')  $m"; Add-Content -Path $Log -Value $l -Encoding utf8; Write-Host $l }

if ($Setup) {
    # l'identifiant vient de FTP_USER dans le .env a la racine du depot (hors git), sinon il est demande
    $EnvF = Join-Path $PSScriptRoot '..\.env'
    $User = (Get-Content $EnvF -ErrorAction SilentlyContinue | Where-Object { $_ -match '^\s*FTP_USER\s*=\s*\S' } | Select-Object -First 1) -replace '^\s*FTP_USER\s*=\s*|\s+$'
    if (-not $User) { $User = Read-Host 'Identifiant FTP InfinityFree (if0_...)' }
    # le mot de passe vient de ~\.infinityfree-ftp.txt (une ligne) s'il existe, sinon d'une fenetre Windows
    $Txt = Join-Path $env:USERPROFILE '.infinityfree-ftp.txt'
    if (Test-Path $Txt) {
        # la ligne peut etre "Host: ftpupload.net User: if0_... Password: xxx" : le mot de passe est le dernier mot
        $pw = (((Get-Content $Txt -TotalCount 1) -as [string]).Trim() -split '\s+')[-1]
        if (-not $pw) { Write-Log "ERREUR : $Txt est vide"; exit 1 }
        $c = New-Object System.Management.Automation.PSCredential($User, (ConvertTo-SecureString $pw -AsPlainText -Force)); $pw = $null
        Write-Log "mot de passe lu dans $Txt"
    } else {
        $c = Get-Credential -UserName $User -Message 'Mot de passe FTP InfinityFree (celui du compte d''hebergement)'
    }
    $c | Export-Clixml -Path $CredF
    Write-Log 'identifiants FTP enregistres'
    # le mot de passe est maintenant chiffre dans ftp.xml : sa copie en clair ne doit pas rester sur le disque
    if (Test-Path $Txt) { Remove-Item $Txt -Force; Write-Log "$Txt supprime" }
}
if (-not (Test-Path $CredF)) { Write-Log 'ERREUR : lance d''abord ce script avec -Setup'; exit 1 }
$Cred = (Import-Clixml $CredF).GetNetworkCredential()

# InfinityFree coupe les transferts en TLS 1.3 (incident du 16/12/2026) : TLS 1.2 force
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
# FTP toujours chiffre (TLS) : si le serveur refuse le TLS, la copie echoue et l'erreur est notee dans le journal
function New-FtpRequest($path, $method) {
    $r = [System.Net.FtpWebRequest]::Create("ftp://$HostFtp$path")
    $r.Credentials = $Cred; $r.Method = $method; $r.EnableSsl = $true; $r.UsePassive = $true; $r.Timeout = 60000
    $r
}
function Get-FtpList($path) {
    $res = (New-FtpRequest $path ([System.Net.WebRequestMethods+Ftp]::ListDirectoryDetails)).GetResponse()
    $txt = (New-Object System.IO.StreamReader($res.GetResponseStream())).ReadToEnd(); $res.Close()
    foreach ($line in $txt -split "`r?`n") {
        $p = $line -split '\s+', 9            # format unix : droits liens prop groupe taille mois jour heure nom
        if ($p.Count -lt 9 -or $p[8] -in '.', '..') { continue }
        [pscustomobject]@{ Name = $p[8]; IsDir = $line.StartsWith('d') }
    }
}
function Copy-FtpDir($path, $local) {
    New-Item -ItemType Directory -Force -Path $local | Out-Null
    foreach ($e in Get-FtpList $path) {
        $rp = "$path/$($e.Name)"; $lp = Join-Path $local $e.Name
        if ($e.IsDir) { Copy-FtpDir $rp $lp; continue }
        $res = (New-FtpRequest $rp ([System.Net.WebRequestMethods+Ftp]::DownloadFile)).GetResponse()
        $out = [System.IO.File]::Create($lp); $res.GetResponseStream().CopyTo($out); $out.Close(); $res.Close()
        $script:Count++
    }
}

# Le reseau peut ne pas etre pret juste apres l'allumage : 3 essais espaces de 2 minutes
$Tmp = "$Dest.telechargement"
$copie = $false
for ($essai = 1; $essai -le 3; $essai++) {
    try {
        if (Test-Path $Tmp) { Remove-Item -Recurse -Force $Tmp }
        $script:Count = 0
        try { Copy-FtpDir $Remote $Tmp }
        catch {
            # 530 = mot de passe refuse : un autre essai n'y changera rien
            if ("$_" -match '\(530\)') { Write-Log 'ECHEC : mot de passe FTP refuse (530). Verifie-le dans InfinityFree > FTP Details, puis relance avec -Setup'; Remove-Item -Recurse -Force $Tmp -ErrorAction SilentlyContinue; exit 2 }
            throw
        }
        # une copie sans les seances serait inutilisable : on garde l'ancienne
        if (-not (Test-Path (Join-Path $Tmp 'membres.json')) -or -not (Get-ChildItem (Join-Path $Tmp 'seances') -Filter *.json -ErrorAction SilentlyContinue)) { throw 'copie incomplete (membres.json ou seances/ manquant)' }
        foreach ($j in Get-ChildItem $Tmp -Recurse -Filter *.json) {
            try { $null = Get-Content $j.FullName -Raw -Encoding UTF8 | ConvertFrom-Json } catch { throw "fichier abime : $($j.Name)" }
        }
        # echange en fin de copie : une coupure pendant le telechargement ne touche jamais au data/ actuel
        $Prev = "$Dest.precedent"
        if (Test-Path $Prev) { Remove-Item -Recurse -Force $Prev }
        if (Test-Path $Dest) { Rename-Item $Dest (Split-Path $Prev -Leaf) }
        Rename-Item $Tmp (Split-Path $Dest -Leaf)
        Write-Log "OK : $($script:Count) fichiers copies dans $Dest (TLS) ; l'ancienne copie est dans $Prev"
        $copie = $true; break
    } catch {
        Write-Log "essai $essai rate : $($_.Exception.Message)"
        if ($essai -lt 3) { Start-Sleep -Seconds 120 }
    }
}
if (-not $copie) {
    Remove-Item -Recurse -Force $Tmp -ErrorAction SilentlyContinue
    Write-Log 'ECHEC : data/ local inchange'
    exit 1
}
# copie hors du PC : les donnees vont aussi dans le depot GitHub prive salle (codes et jetons exclus par son .gitignore)
# hors des essais : un souci git ne refait pas la copie FTP ; Continue car git ecrit ses avertissements sur stderr
$ErrorActionPreference = 'Continue'
$Repo = Split-Path $Dest
if (Test-Path (Join-Path $Repo '.git')) {
    git -C $Repo add -A -- data 2>&1 | Out-Null
    git -C $Repo diff --cached --quiet -- data
    if ($LASTEXITCODE -ne 0) { git -C $Repo commit -q -m "chore(salle): sauvegarde des donnees du $(Get-Date -Format 'yyyy-MM-dd')" -- data 2>&1 | Out-Null }
    git -C $Repo push -q 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { Write-Log 'donnees envoyees dans le depot prive GitHub' } else { Write-Log 'ATTENTION : envoi GitHub rate, la copie locale est faite' }
}
exit 0
