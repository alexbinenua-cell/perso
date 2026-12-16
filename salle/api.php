<?php
/* Carnet de salle : stockage PHP, un fichier par personne.
   data/membres.json          la liste de l'équipe
   data/seances/<id>.json     les séances de chaque personne (ex. data/seances/alex.json)
   data/codes.json            les codes perso, HACHÉS (password_hash) : aucun code en clair dans ce fichier source.
   Le code de l'owner est administrateur : importer. Seuls les fondateurs (FONDATEURS) peuvent ajouter un membre.
   data/appareils.json        les appareils autorisés de chaque membre (empreinte de l'identifiant secret de l'appareil) :
                              le 1er appareil d'un membre est enregistré, un nouveau doit être autorisé depuis un appareil connu.
   Chaque membre (avec son code) peut VOIR les séances de tous, mais ne peut MODIFIER que les siennes.
   Première installation : copier codes.example.json en data/codes.json (hors git) et le remplir, ex. {"membre1":"<code à 4 chiffres>"} ;
   les codes en clair sont hachés automatiquement au premier appel. */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$DATA = getenv('SALLE_DATA') ?: __DIR__ . '/data'; /* SALLE_DATA : dossier de test (tests/api_test.php) */
$SEANCES = $DATA . '/seances';
if (!is_dir($SEANCES)) { mkdir($SEANCES, 0755, true); }
$HT = "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n";
if (@file_get_contents($DATA . '/.htaccess') !== $HT) { file_put_contents($DATA . '/.htaccess', $HT); }

function out($a) { echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function fail($m, $code = 400) { http_response_code($code); out(['ok' => false, 'error' => $m]); }

function num($v) { return is_numeric($v) ? round((float)$v, 2) : null; }
function str($v, $n) { return mb_substr(trim((string)$v), 0, $n); }
function slug($v) { return substr(preg_replace('/[^a-z0-9-]/', '', strtolower((string)$v)), 0, 40); }
/* un fichier présent mais illisible bloque tout : sinon la prochaine écriture repartirait d'une liste vide et effacerait le carnet */
function read_json($f, $def) { if (!file_exists($f)) return $def; $d = json_decode(file_get_contents($f), true); if (!is_array($d)) fail('fichier illisible : ' . basename($f), 500); return $d; }
/* écriture dans un fichier temporaire puis rename : une coupure (disque plein, quota) ne laisse jamais un fichier à moitié écrit */
function write_json($f, $d) { $t = $f . '.' . uniqid() . '.tmp'; if (file_put_contents($t, json_encode($d, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)) === false || !rename($t, $f)) { @unlink($t); fail('écriture impossible', 500); } }
function membres_file() { global $DATA; return $DATA . '/membres.json'; }
function seances_file($id) { global $SEANCES; return $SEANCES . '/' . slug($id) . '.json'; }
function membres() { return read_json(membres_file(), [['id' => 'alex', 'name' => 'Alex', 'owner' => true]]); }
function seances($id) { return read_json(seances_file($id), []); }

function clean_session($s) {
  if (!is_array($s) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $s['date'] ?? '')) return null;
  $ex = [];
  foreach (array_slice(is_array($s['ex'] ?? null) ? $s['ex'] : [], 0, 30) as $e) {
    $sets = [];
    foreach (array_slice(is_array($e['sets'] ?? null) ? $e['sets'] : [], 0, 20) as $x) {
      if (!is_array($x) || num($x[0] ?? null) === null || $x[0] <= 0 || $x[0] > 200) continue;
      $w = isset($x[1]) ? num($x[1]) : null;
      $sets[] = [num($x[0]), ($w !== null && $w >= 0 && $w < 1000) ? $w : null];
    }
    $n = str($e['n'] ?? '', 60);
    if ($n !== '' && $sets) $ex[] = ['n' => $n, 'd' => str($e['d'] ?? '', 120), 'sets' => $sets];
  }
  if (!$ex && str($s['seance'] ?? '', 40) === '') return null; /* séance sans détail (rattrapage) : le type suffit */
  $id = preg_replace('/[^a-z0-9_-]/i', '', str($s['id'] ?? '', 40));
  $o = ['id' => $id ?: uniqid(), 'date' => $s['date'], 'seance' => str($s['seance'] ?? '', 40),
          'tag' => str($s['tag'] ?? '', 20), 'ex' => $ex, 'at' => (int)($s['at'] ?? time() * 1000)];
  if (!empty($s['by'])) $o['by'] = slug($s['by']);
  return $o;
}

/* sauvegarde : journal de chaque ajout / suppression (avec la séance complète, pour pouvoir la restaurer)
   + une copie complète de toutes les données par jour dans data/sauvegardes/ */
function journal_file() { global $DATA; return $DATA . '/journal.json'; }
function jlog($e) { $j = read_json(journal_file(), []); $e['n'] = (count($j) ? max(array_column($j, 'n')) : 0) + 1; $e['t'] = date('c'); $j[] = $e; write_json(journal_file(), array_slice($j, -1000)); }
function snapshot() {
  global $DATA; $dir = $DATA . '/sauvegardes'; if (!is_dir($dir)) mkdir($dir, 0755, true);
  $f = $dir . '/' . date('Y-m-d') . '.json'; if (file_exists($f)) return;
  $s = []; foreach (membres() as $x) $s[$x['id']] = seances($x['id']);
  write_json($f, ['date' => date('c'), 'members' => membres(), 'sessions' => $s]);
  $all = glob($dir . '/*.json'); sort($all); foreach (array_slice($all, 0, -60) as $old) @unlink($old); /* on garde 60 jours */
}

function codes_file() { global $DATA; return $DATA . '/codes.json'; }
function codes() {
  $c = read_json(codes_file(), null);
  if (!is_array($c) || !$c) fail('setup', 503); /* data/codes.json absent : voir l'en-tête du fichier */
  $changed = false;
  foreach ($c as $id => $h) { if (!preg_match('/^\$(2y|argon2)/', (string)$h)) { $c[$id] = password_hash((string)$h, PASSWORD_DEFAULT); $changed = true; } }
  if ($changed) write_json(codes_file(), $c);
  return $c;
}
function who_has($code, $c) { foreach ($c as $id => $h) if (password_verify($code, $h)) return (string)$id; return false; }
const FONDATEURS = ['alex', 'deyan', 'sael']; /* les seuls qui peuvent ajouter quelqu'un */
function appareils_file() { global $DATA; return $DATA . '/appareils.json'; }
function is_owner($id) { foreach (membres() as $x) if ($x['id'] === $id && !empty($x['owner'])) return true; return false; }
function clean_maxis($l) {
  $o = [];
  foreach (array_slice(is_array($l) ? $l : [], 0, 30) as $x) {
    $n = str($x['n'] ?? '', 60); $k = isset($x['kg']) ? num($x['kg']) : null; $r = isset($x['reps']) ? num($x['reps']) : null;
    if ($n === '' || ($k === null && $r === null)) continue;
    $e = ['n' => $n]; if ($k !== null && $k > 0 && $k < 1000) $e['kg'] = $k; if ($r !== null && $r > 0 && $r <= 500) $e['reps'] = (int)$r;
    if (count($e) > 1) $o[] = $e;
  }
  return $o;
}
$CODE = preg_replace('/\D/', '', (string)($_SERVER['HTTP_X_PIN'] ?? ''));
/* anti-devinette : 10 codes faux depuis une même IP = bloquée 15 min (sinon 10 000 codes à 4 chiffres se testent en quelques heures) */
$IP = (string)($_SERVER['REMOTE_ADDR'] ?? ''); $EF = $DATA . '/echecs.json';
$E = array_filter(read_json($EF, []), fn($x) => time() - ($x['t'] ?? 0) < 900);
if (($E[$IP]['n'] ?? 0) >= 10) fail('bloque', 429);
$ME = $CODE === '' ? false : who_has($CODE, codes());
if ($ME === false) { $E[$IP] = ['n' => ($E[$IP]['n'] ?? 0) + 1, 't' => time()]; write_json($EF, $E); usleep(400000); fail('pin', 403); }
if (isset($E[$IP])) { unset($E[$IP]); write_json($EF, $E); }
$ADMIN = is_owner($ME);

/* appareil : la page envoie un identifiant secret aléatoire propre à l'appareil (X-Device) ; on n'en garde que l'empreinte.
   Un navigateur ne donne pas l'adresse MAC : c'est l'équivalent web. Avec le code d'un autre, un appareil inconnu reste refusé. */
$DEV = preg_replace('/[^a-f0-9]/', '', strtolower((string)($_SERVER['HTTP_X_DEVICE'] ?? '')));
if (strlen($DEV) < 32) fail('appareil-id', 400);
$DH = hash('sha256', $DEV);
$lk = fopen($DATA . '/.lock', 'c'); flock($lk, LOCK_EX);
$AP = read_json(appareils_file(), []); $mine = ($AP[$ME] ?? []) + ['ok' => [], 'attente' => []];
$ua = str($_SERVER['HTTP_USER_AGENT'] ?? '', 120);
if (!$mine['ok']) { $mine['ok'][$DH] = ['ua' => $ua, 'depuis' => date('c')]; $AP[$ME] = $mine; write_json(appareils_file(), $AP); }
elseif (!isset($mine['ok'][$DH])) {
  if (!isset($mine['attente'][$DH])) { $mine['attente'][$DH] = ['ua' => $ua, 't' => date('c')]; $mine['attente'] = array_slice($mine['attente'], -5, null, true); $AP[$ME] = $mine; write_json(appareils_file(), $AP); }
  flock($lk, LOCK_UN); fail('appareil', 403);
}
flock($lk, LOCK_UN);

function reply() {
  global $DATA, $ME, $ADMIN;
  $m = membres(); $s = [];
  $mine = read_json(appareils_file(), [])[$ME] ?? [];
  $att = []; foreach ($mine['attente'] ?? [] as $h => $x) $att[] = ['h' => $h, 'ua' => $x['ua'], 't' => $x['t']];
  foreach ($m as $x) $s[$x['id']] = seances($x['id']);
  $p = ['ok' => true, 'me' => $ME, 'admin' => $ADMIN, 'members' => $m, 'sessions' => (object)$s,
        'journal' => array_reverse(array_slice(read_json(journal_file(), []), -40)),
        'ajout' => in_array($ME, FONDATEURS, true), 'appareils' => ['ok' => count($mine['ok'] ?? []), 'attente' => $att]];
  /* le navigateur renvoie l'empreinte de ce qu'il a déjà : rien n'a changé = réponse de quelques octets au lieu de tout le carnet */
  $h = md5(json_encode($p));
  if (($_SERVER['HTTP_X_HAVE'] ?? '') === $h) out(['ok' => true, 'same' => true]);
  $p['h'] = $h; out($p);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') reply();

$op = json_decode(file_get_contents('php://input'), true);
if (!is_array($op)) fail('requête invalide');
$lock = fopen($DATA . '/.lock', 'c'); flock($lock, LOCK_EX);
$m = membres(); $ids = array_column($m, 'id');
$a = $op['a'] ?? ''; $u = slug($op['u'] ?? '');
/* chacun peut ajouter / supprimer une séance sur la page d'un autre (tout est journalisé) ; les maxis restent perso */
if ($a === 'maxis' && $u !== $ME && !$ADMIN) fail('pin-autre', 403);
if (in_array($a, ['add', 'edit', 'del', 'restore', 'maxis', 'import'], true)) snapshot();
if ($a === 'import' && !$ADMIN) fail('admin', 403);
if ($a === 'member' && !in_array($ME, FONDATEURS, true)) fail('fondateurs', 403);

if ($a === 'add') {
  $s = clean_session($op['s'] ?? null);
  if (!in_array($u, $ids, true) || !$s) fail('séance invalide');
  $s['by'] = $ME;
  $list = seances($u); $list[] = $s; write_json(seances_file($u), $list);
  jlog(['qui' => $ME, 'a' => 'add', 'u' => $u, 's' => $s]);
} elseif ($a === 'del') {
  $id = (string)($op['id'] ?? ''); $list = seances($u); $gone = null;
  foreach ($list as $s) if ($s['id'] === $id) $gone = $s;
  if (!$gone) fail('séance introuvable', 404);
  write_json(seances_file($u), array_values(array_filter($list, fn($s) => $s['id'] !== $id)));
  jlog(['qui' => $ME, 'a' => 'del', 'u' => $u, 's' => $gone]);
} elseif ($a === 'edit') {
  /* une seule écriture (avant : ajout puis suppression, doublon si la 2e requête échouait) ; l'ancienne version reste dans le journal */
  $s = clean_session($op['s'] ?? null); $id = (string)($op['id'] ?? ''); $list = seances($u);
  $k = array_search($id, array_column($list, 'id'), true);
  if (!$s || $k === false) fail('séance introuvable', 404);
  $old = $list[$k]; $s['id'] = $id; $s['by'] = $ME; $list[$k] = $s; write_json(seances_file($u), $list);
  jlog(['qui' => $ME, 'a' => 'edit', 'u' => $u, 's' => $s, 'avant' => $old]);
} elseif ($a === 'restore') {
  /* séance supprimée : on la remet ; séance modifiée : on remet la version d'avant */
  $n = (int)($op['n'] ?? 0); $e = null;
  foreach (read_json(journal_file(), []) as $x) if (($x['n'] ?? 0) === $n && in_array($x['a'], ['del', 'edit'], true)) $e = $x;
  if (!$e || !in_array($e['u'], $ids, true)) fail('rien à restaurer', 404);
  $back = $e['avant'] ?? $e['s'];
  $list = array_values(array_filter(seances($e['u']), fn($x) => $x['id'] !== $back['id'])); $list[] = $back;
  usort($list, fn($p, $q) => strcmp($p['date'], $q['date'])); write_json(seances_file($e['u']), $list);
  jlog(['qui' => $ME, 'a' => 'restore', 'u' => $e['u'], 's' => $back, 'de' => $n]);
} elseif ($a === 'member') {
  $id = slug($op['m']['id'] ?? ''); $name = str($op['m']['name'] ?? '', 30); $code = preg_replace('/\D/', '', (string)($op['m']['code'] ?? ''));
  $c = codes();
  if ($id === '' || $name === '' || in_array($id, $ids, true) || count($ids) >= 40) fail('membre invalide');
  if (strlen($code) < 4 || who_has($code, $c) !== false) fail('code invalide');
  $m[] = ['id' => $id, 'name' => $name, 'owner' => false];
  write_json(membres_file(), $m);
  $c[$id] = password_hash($code, PASSWORD_DEFAULT); write_json(codes_file(), $c);
  if (!file_exists(seances_file($id))) write_json(seances_file($id), []);
} elseif ($a === 'appareil') {
  /* depuis un appareil déjà autorisé : accepter ou refuser un appareil en attente de son propre compte */
  $h = preg_replace('/[^a-f0-9]/', '', (string)($op['h'] ?? '')); $AP = read_json(appareils_file(), []);
  if (!isset($AP[$ME]['attente'][$h])) fail('demande introuvable', 404);
  if (!empty($op['ok'])) $AP[$ME]['ok'][$h] = ['ua' => $AP[$ME]['attente'][$h]['ua'], 'depuis' => date('c')];
  unset($AP[$ME]['attente'][$h]); write_json(appareils_file(), $AP);
} elseif ($a === 'maxis') {
  if (!in_array($u, $ids, true)) fail('membre inconnu');
  foreach ($m as &$x) if ($x['id'] === $u) $x['maxis'] = clean_maxis($op['maxis'] ?? []);
  unset($x); write_json(membres_file(), $m);
} elseif ($a === 'import') {
  /* fusion : les membres absents de la sauvegarde (inscrits depuis) sont gardés */
  $old = array_column($m, null, 'id'); $nm = $old; $got = 0;
  foreach (array_slice(is_array($op['members'] ?? null) ? $op['members'] : [], 0, 40) as $x) {
    $id = slug($x['id'] ?? ''); if ($id === '') continue;
    $mx = clean_maxis($x['maxis'] ?? []); if (!$mx && !empty($old[$id]['maxis'])) $mx = $old[$id]['maxis']; /* on ne perd jamais les maxis */
    $nm[$id] = ['id' => $id, 'name' => str($x['name'] ?? 'Pote', 30), 'owner' => !empty($x['owner']), 'maxis' => $mx]; $got++;
  }
  if (!$got) fail('sauvegarde invalide');
  $nm = array_values($nm);
  write_json(membres_file(), $nm);
  foreach ($nm as $x) { /* fusion : on garde l'existant et on ajoute ce qui manque */
    $list = seances($x['id']); $have = array_column($list, 'id');
    foreach ((array)($op['sessions'][$x['id']] ?? []) as $s) { $c = clean_session($s); if ($c && !in_array($c['id'], $have, true)) { $list[] = $c; $have[] = $c['id']; } }
    usort($list, fn($p, $q) => strcmp($p['date'], $q['date']));
    write_json(seances_file($x['id']), $list);
  }
} else {
  fail('action inconnue');
}
flock($lock, LOCK_UN);
reply();
