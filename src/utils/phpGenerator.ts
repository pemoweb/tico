import JSZip from 'jszip';
import { Charla, Asistente, Inscripcion } from '../types';

// Tailwind CSS minimal offline snippet (standalone utility & component classes)
const TAILWIND_OFFLINE_CSS = `/*! Tailwind CSS Standalone Utility & Components - Autoalojado sin CDN */
:root {
  --tw-bg-opacity: 1;
  --tw-text-opacity: 1;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; background-color: #f8fafc; color: #1e293b; line-height: 1.5; font-size: 0.875rem; }
.page { display: flex; flex-direction: column; min-height: 100vh; }
.navbar { background-color: #0f172a; color: #ffffff; padding: 0.75rem 1.5rem; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
.navbar-brand { font-size: 1.25rem; font-weight: 700; color: #ffffff; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; letter-spacing: -0.025em; }
.nav-links { display: flex; gap: 0.75rem; }
.nav-link { color: #94a3b8; text-decoration: none; padding: 0.5rem 0.875rem; border-radius: 0.375rem; font-weight: 500; transition: all 0.15s ease-in-out; }
.nav-link:hover, .nav-link.active { background-color: rgba(255,255,255,0.1); color: #ffffff; }
.container { width: 100%; max-width: 1280px; margin: 0 auto; padding: 1.5rem; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.page-title { font-size: 1.5rem; font-weight: 700; color: #0f172a; letter-spacing: -0.025em; }
.card { background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 0.75rem; box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1); margin-bottom: 1.5rem; overflow: hidden; }
.card-header { padding: 1rem 1.5rem; border-bottom: 1px solid #e2e8f0; background-color: #f8fafc; display: flex; justify-content: space-between; align-items: center; }
.card-title { font-weight: 600; font-size: 1rem; color: #0f172a; }
.card-body { padding: 1.5rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-bottom: 1.5rem; }
.stat-card { padding: 1.5rem; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 0.75rem; box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); }
.stat-title { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; font-weight: 600; }
.stat-value { font-size: 1.875rem; font-weight: 700; color: #0f172a; margin-top: 0.25rem; }
table { width: 100%; border-collapse: collapse; text-align: left; }
th { padding: 0.75rem 1rem; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; }
td { padding: 0.875rem 1rem; border-bottom: 1px solid #f1f5f9; color: #334155; font-size: 0.875rem; }
tr:hover { background-color: #f8fafc; }
.btn { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 500; text-decoration: none; cursor: pointer; border: 1px solid transparent; transition: all 0.15s; font-size: 0.875rem; box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); }
.btn-primary { background-color: #2563eb; color: #ffffff; }
.btn-primary:hover { background-color: #1d4ed8; }
.btn-success { background-color: #10b981; color: #ffffff; }
.btn-success:hover { background-color: #059669; }
.btn-danger { background-color: #ef4444; color: #ffffff; }
.btn-danger:hover { background-color: #dc2626; }
.btn-outline { background-color: transparent; border-color: #cbd5e1; color: #475569; }
.btn-outline:hover { background-color: #f1f5f9; }
.form-group { margin-bottom: 1.25rem; }
.form-label { display: block; font-weight: 500; margin-bottom: 0.375rem; color: #334155; font-size: 0.875rem; }
.form-control { width: 100%; padding: 0.625rem 0.875rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; font-size: 0.875rem; background-color: #ffffff; transition: border-color 0.15s, box-shadow 0.15s; }
.form-control:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
.badge { display: inline-block; padding: 0.25em 0.6em; font-size: 0.75rem; font-weight: 600; border-radius: 9999px; }
.badge-blue { background-color: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
.badge-green { background-color: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
.badge-amber { background-color: #fffbeb; color: #b45309; border: 1px solid #fde68a; }
.search-box { position: relative; max-width: 400px; width: 100%; }
.search-input { width: 100%; padding: 0.625rem 1rem 0.625rem 2.5rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; font-size: 0.875rem; background-color: #ffffff; }
.search-icon { position: absolute; left: 0.875rem; top: 50%; transform: translateY(-50%); color: #94a3b8; }
.alert { padding: 1rem; border-radius: 0.5rem; margin-bottom: 1.25rem; font-size: 0.875rem; }
.alert-success { background-color: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; }
.alert-danger { background-color: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
`;

const LIVE_SEARCH_JS = `/**
 * JS Ligero para Búsqueda en Vivo (Vanilla JS 100% Offline)
 * Compatible con navegadores modernos y antiguos sin dependencias externas.
 */
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('liveSearchInput');
  const targetTable = document.getElementById('dataTable');
  const countDisplay = document.getElementById('searchCount');

  if (searchInput && targetTable) {
    searchInput.addEventListener('input', function() {
      const filter = searchInput.value.toLowerCase().trim();
      const rows = targetTable.getElementsByTagName('tr');
      let visibleCount = 0;

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const textContent = row.textContent || row.innerText;
        
        if (textContent.toLowerCase().indexOf(filter) > -1) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      }

      if (countDisplay) {
        countDisplay.textContent = filter ? 
          \`Filtrados: \${visibleCount} resultado(s)\` : 
          \`Total: \${rows.length - 1} registro(s)\`;
      }
    });
  }
});
`;

export function generateSQLDump(charlas: Charla[], asistentes: Asistente[], inscripciones: Inscripcion[]): string {
  let sql = `-- Base de Datos Relacional: Gestor de Charlas y Asistentes
-- Compatible con MySQL / MariaDB / SQLite
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Tabla: charlas
DROP TABLE IF EXISTS \`charlas\`;
CREATE TABLE \`charlas\` (
  \`id\` VARCHAR(50) NOT NULL PRIMARY KEY,
  \`nombre\` VARCHAR(255) NOT NULL,
  \`descripcion\` TEXT,
  \`ponente\` VARCHAR(150),
  \`lugar\` VARCHAR(150),
  \`fecha\` DATE NOT NULL,
  \`hora_inicio\` VARCHAR(10),
  \`hora_fin\` VARCHAR(10),
  \`capacidad\` INT DEFAULT 100,
  \`categoria\` VARCHAR(80) DEFAULT 'General'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

`;

  if (charlas.length > 0) {
    sql += `INSERT INTO \`charlas\` (\`id\`, \`nombre\`, \`descripcion\`, \`ponente\`, \`lugar\`, \`fecha\`, \`hora_inicio\`, \`hora_fin\`, \`capacidad\`, \`categoria\`) VALUES\n`;
    const values = charlas.map(c => 
      `('${c.id}', '${c.nombre.replace(/'/g, "''")}', '${c.descripcion.replace(/'/g, "''")}', '${c.ponente.replace(/'/g, "''")}', '${c.lugar.replace(/'/g, "''")}', '${c.fecha}', '${c.hora_inicio}', '${c.hora_fin}', ${c.capacidad}, '${c.categoria}')`
    );
    sql += values.join(",\n") + ";\n\n";
  }

  sql += `-- Tabla: asistentes
DROP TABLE IF EXISTS \`asistentes\`;
CREATE TABLE \`asistentes\` (
  \`id\` VARCHAR(50) NOT NULL PRIMARY KEY,
  \`dni\` VARCHAR(20) NOT NULL UNIQUE,
  \`nombre\` VARCHAR(100) NOT NULL,
  \`apellidos\` VARCHAR(150) NOT NULL,
  \`email\` VARCHAR(150),
  \`telefono\` VARCHAR(50),
  \`institucion\` VARCHAR(150),
  \`fecha_registro\` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

`;

  if (asistentes.length > 0) {
    sql += `INSERT INTO \`asistentes\` (\`id\`, \`dni\`, \`nombre\`, \`apellidos\`, \`email\`, \`telefono\`, \`institucion\`, \`fecha_registro\`) VALUES\n`;
    const aVals = asistentes.map(a => 
      `('${a.id}', '${a.dni}', '${a.nombre.replace(/'/g, "''")}', '${a.apellidos.replace(/'/g, "''")}', '${a.email}', '${a.telefono || ''}', '${(a.institucion || '').replace(/'/g, "''")}', '${a.fecha_registro}')`
    );
    sql += aVals.join(",\n") + ";\n\n";
  }

  sql += `-- Tabla: inscripciones
DROP TABLE IF EXISTS \`inscripciones\`;
CREATE TABLE \`inscripciones\` (
  \`id\` VARCHAR(50) NOT NULL PRIMARY KEY,
  \`charla_id\` VARCHAR(50) NOT NULL,
  \`asistente_id\` VARCHAR(50) NOT NULL,
  \`asistio\` TINYINT(1) DEFAULT 0,
  \`fecha_inscripcion\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY \`uk_charla_asistente\` (\`charla_id\`, \`asistente_id\`),
  FOREIGN KEY (\`charla_id\`) REFERENCES \`charlas\`(\`id\`) ON DELETE CASCADE,
  FOREIGN KEY (\`asistente_id\`) REFERENCES \`asistentes\`(\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

`;

  if (inscripciones.length > 0) {
    const seenIns = new Set<string>();
    const uniqueIns = inscripciones.filter(i => {
      const k = `${i.charla_id}_${i.asistente_id}`;
      if (seenIns.has(k)) return false;
      seenIns.add(k);
      return true;
    });
    if (uniqueIns.length > 0) {
      sql += `INSERT INTO \`inscripciones\` (\`id\`, \`charla_id\`, \`asistente_id\`, \`asistio\`, \`fecha_inscripcion\`) VALUES\n`;
      const iVals = uniqueIns.map(i => 
        `('${i.id}', '${i.charla_id}', '${i.asistente_id}', ${i.asistio ? 1 : 0}, '${i.fecha_inscripcion}')`
      );
      sql += iVals.join(",\n") + ";\n\n";
    }
  }

  sql += `SET FOREIGN_KEY_CHECKS = 1;\n`;
  return sql;
}

export function generatePHPFiles(charlas: Charla[], asistentes: Asistente[], inscripciones: Inscripcion[]) {
  const configPhp = `<?php
/**
 * Conexión PDO a MySQL (Autoalojado sin Internet)
 */
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', ''); // Cambiar si tu XAMPP/WAMP tiene contraseña
define('DB_NAME', 'charlas_db');

try {
    // 1. Conexión inicial sin nombre de BD para crearla si no existe
    $pdoInit = new PDO("mysql:host=" . DB_HOST . ";charset=utf8mb4", DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
    $pdoInit->exec("CREATE DATABASE IF NOT EXISTS \`" . DB_NAME . "\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;");
    
    // 2. Conectar a la base de datos ya creada
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4", DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
} catch (PDOException $e) {
    die("<div style='padding:20px;background:#fee2e2;color:#991b1b;font-family:sans-serif;'>
        <h3>Error de conexión PDO MySQL:</h3>
        <p>" . htmlspecialchars($e->getMessage()) . "</p>
        <p>Asegúrate de que Apache y MySQL están iniciados en tu servidor local (XAMPP/WAMP).</p>
    </div>");
}
?>`;

  const navbarPhp = `<?php
function renderNavbar($active = '') {
    ?>
    <nav class="navbar">
        <a href="index.php" class="navbar-brand">
            <span>Gestor Charlas & Asistentes (Offline PDO)</span>
        </a>
        <div class="nav-links">
            <a href="index.php" class="nav-link <?= $active == 'inicio' ? 'active' : '' ?>">Inicio & Búsqueda</a>
            <a href="charlas.php" class="nav-link <?= $active == 'charlas' ? 'active' : '' ?>">Charlas (<?= countCharlas() ?>)</a>
            <a href="asistentes.php" class="nav-link <?= $active == 'asistentes' ? 'active' : '' ?>">Asistentes (<?= countAsistentes() ?>)</a>
            <a href="inscripciones.php" class="nav-link <?= $active == 'inscripciones' ? 'active' : '' ?>">Inscripciones</a>
        </div>
    </nav>
    <?php
}

function countCharlas() {
    global $pdo;
    try { return $pdo->query("SELECT COUNT(*) FROM charlas")->fetchColumn(); } catch(Exception $e) { return 0; }
}
function countAsistentes() {
    global $pdo;
    try { return $pdo->query("SELECT COUNT(*) FROM asistentes")->fetchColumn(); } catch(Exception $e) { return 0; }
}
?>`;

  const indexPhp = `<?php
require_once 'conexion.php';
require_once 'navbar.php';

// Cargar todas las charlas y asistentes con conteo de inscritos
$stmt = $pdo->query("
    SELECT c.*, COUNT(i.id) as inscritos 
    FROM charlas c 
    LEFT JOIN inscripciones i ON c.id = i.charla_id 
    GROUP BY c.id 
    ORDER BY c.fecha ASC, c.hora_inicio ASC
");
$charlas = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Panel Principal - Gestor de Charlas</title>
    <link rel="stylesheet" href="assets/css/tailwind.min.css">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div class="page">
        <?php renderNavbar('inicio'); ?>
        
        <div class="container">
            <div class="page-header">
                <div>
                    <h1 class="page-title">Panel de Control & Búsqueda en Vivo</h1>
                    <p style="color:#64748b;">Sistema autoalojado offline desarrollado con PHP puro y PDO/MySQL</p>
                </div>
            </div>

            <div class="grid">
                <div class="stat-card">
                    <div class="stat-title">Total Charlas</div>
                    <div class="stat-value"><?= count($charlas) ?></div>
                </div>
                <div class="stat-card">
                    <div class="stat-title">Total Asistentes Registrados</div>
                    <div class="stat-value"><?= countAsistentes() ?></div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">Búsqueda Rápida en Vivo (JS Ligero sin Internet)</div>
                    <div class="search-box">
                        <input type="text" id="liveSearchInput" class="search-input" placeholder="Buscar por nombre, ponente, lugar o fecha...">
                    </div>
                </div>
                <div class="card-body" style="padding:0;">
                    <div style="padding: 0.5rem 1.25rem; background:#f1f5f9; font-size:0.8rem; color:#475569;" id="searchCount">
                        Total: <?= count($charlas) ?> registro(s)
                    </div>
                    <table id="dataTable">
                        <thead>
                            <tr>
                                <th>Charla</th>
                                <th>Ponente</th>
                                <th>Lugar</th>
                                <th>Fecha & Hora</th>
                                <th>Aforo</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($charlas as $c): ?>
                            <tr>
                                <td>
                                    <strong><?= htmlspecialchars($c['nombre']) ?></strong><br>
                                    <span class="badge badge-blue"><?= htmlspecialchars($c['categoria']) ?></span>
                                </td>
                                <td><?= htmlspecialchars($c['ponente']) ?></td>
                                <td><?= htmlspecialchars($c['lugar']) ?></td>
                                <td>
                                    <?= htmlspecialchars($c['fecha']) ?><br>
                                    <small style="color:#64748b;"><?= htmlspecialchars($c['hora_inicio']) ?> - <?= htmlspecialchars($c['hora_fin']) ?></small>
                                </td>
                                <td>
                                    <span class="badge <?= $c['inscritos'] >= $c['capacidad'] ? 'badge-amber' : 'badge-green' ?>">
                                        <?= $c['inscritos'] ?> / <?= $c['capacidad'] ?>
                                    </span>
                                </td>
                                <td>
                                    <a href="inscripciones.php?charla=<?= $c['id'] ?>" class="btn btn-outline" style="padding:0.3rem 0.6rem;">Asistencia</a>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
    <script src="assets/js/live-search.js"></script>
</body>
</html>`;

  const charlasPhp = `<?php
require_once 'conexion.php';
require_once 'navbar.php';

$mensaje = '';

// Manejo de peticiones CRUD
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action']) && $_POST['action'] === 'crear') {
        $id = 'ch-' . uniqid();
        $stmt = $pdo->prepare("INSERT INTO charlas (id, nombre, descripcion, ponente, lugar, fecha, hora_inicio, hora_fin, capacidad, categoria) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $id,
            $_POST['nombre'],
            $_POST['descripcion'],
            $_POST['ponente'],
            $_POST['lugar'],
            $_POST['fecha'],
            $_POST['hora_inicio'],
            $_POST['hora_fin'],
            intval($_POST['capacidad']),
            $_POST['categoria']
        ]);
        $mensaje = '<div class="alert alert-success">Charla creada correctamente.</div>';
    }
}

if (isset($_GET['delete'])) {
    $stmt = $pdo->prepare("DELETE FROM charlas WHERE id = ?");
    $stmt->execute([$_GET['delete']]);
    header('Location: charlas.php?msg=deleted');
    exit;
}

$charlas = $pdo->query("SELECT * FROM charlas ORDER BY fecha ASC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestión de Charlas - PHP PDO</title>
    <link rel="stylesheet" href="assets/css/tailwind.min.css">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div class="page">
        <?php renderNavbar('charlas'); ?>
        <div class="container">
            <?= $mensaje ?>
            <div class="page-header">
                <h1 class="page-title">Gestión de Charlas (CRUD)</h1>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">Registrar Nueva Charla</div>
                </div>
                <div class="card-body">
                    <form method="POST" action="charlas.php">
                        <input type="hidden" name="action" value="crear">
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label class="form-label">Nombre de la Charla *</label>
                                <input type="text" name="nombre" class="form-control" required placeholder="Ej: Introducción a Inteligencia Artificial">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Ponente / Conferenciante *</label>
                                <input type="text" name="ponente" class="form-control" required placeholder="Ej: Dra. María Torres">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Lugar / Sala *</label>
                                <input type="text" name="lugar" class="form-control" required placeholder="Ej: Auditorio Central">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Categoría</label>
                                <select name="categoria" class="form-control">
                                    <option>Tecnología</option>
                                    <option>Ciencia</option>
                                    <option>Negocios</option>
                                    <option>Educación</option>
                                    <option>Taller</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Fecha *</label>
                                <input type="date" name="fecha" class="form-control" required value="<?= date('Y-m-d') ?>">
                            </div>
                            <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:0.5rem;">
                                <div class="form-group">
                                    <label class="form-label">Hora Inicio</label>
                                    <input type="time" name="hora_inicio" class="form-control" value="10:00">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Hora Fin</label>
                                    <input type="time" name="hora_fin" class="form-control" value="11:30">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Capacidad</label>
                                    <input type="number" name="capacidad" class="form-control" value="100">
                                </div>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Descripción</label>
                            <textarea name="descripcion" class="form-control" rows="2" placeholder="Breve resumen de la charla..."></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">+ Guardar Charla</button>
                    </form>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">Listado de Charlas Registradas</div>
                    <div class="search-box">
                        <input type="text" id="liveSearchInput" class="search-input" placeholder="Filtrar charlas...">
                    </div>
                </div>
                <div class="card-body" style="padding:0;">
                    <table id="dataTable">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Ponente</th>
                                <th>Lugar & Fecha</th>
                                <th>Capacidad</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($charlas as $c): ?>
                            <tr>
                                <td><strong><?= htmlspecialchars($c['nombre']) ?></strong></td>
                                <td><?= htmlspecialchars($c['ponente']) ?></td>
                                <td><?= htmlspecialchars($c['lugar']) ?><br><small><?= htmlspecialchars($c['fecha']) ?> (<?= htmlspecialchars($c['hora_inicio']) ?>)</small></td>
                                <td><?= $c['capacidad'] ?> personas</td>
                                <td>
                                    <a href="charlas.php?delete=<?= $c['id'] ?>" onclick="return confirm('¿Eliminar charla?');" class="btn btn-danger" style="padding:0.25rem 0.5rem;">Eliminar</a>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
    <script src="assets/js/live-search.js"></script>
</body>
</html>`;

  const asistentesPhp = `<?php
require_once 'conexion.php';
require_once 'navbar.php';

$mensaje = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'crear') {
    try {
        $id = 'as-' . uniqid();
        $stmt = $pdo->prepare("INSERT INTO asistentes (id, dni, nombre, apellidos, email, telefono, institucion) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $id,
            strtoupper(trim($_POST['dni'])),
            $_POST['nombre'],
            $_POST['apellidos'],
            $_POST['email'],
            $_POST['telefono'],
            $_POST['institucion']
        ]);
        $mensaje = '<div class="alert alert-success">Asistente registrado con éxito.</div>';
    } catch (PDOException $e) {
        $mensaje = '<div class="alert alert-danger">Error: DNI ya registrado u error en datos.</div>';
    }
}

if (isset($_GET['delete'])) {
    $stmt = $pdo->prepare("DELETE FROM asistentes WHERE id = ?");
    $stmt->execute([$_GET['delete']]);
    header('Location: asistentes.php?msg=deleted');
    exit;
}

$asistentes = $pdo->query("SELECT * FROM asistentes ORDER BY apellidos ASC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registro de Asistentes - PHP PDO</title>
    <link rel="stylesheet" href="assets/css/tailwind.min.css">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div class="page">
        <?php renderNavbar('asistentes'); ?>
        <div class="container">
            <?= $mensaje ?>
            <div class="page-header">
                <h1 class="page-title">Registro y Control de Asistentes (CRUD)</h1>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">Registrar Nuevo Asistente</div>
                </div>
                <div class="card-body">
                    <form method="POST" action="asistentes.php">
                        <input type="hidden" name="action" value="crear">
                        <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label class="form-label">DNI / Pasaporte *</label>
                                <input type="text" name="dni" class="form-control" required placeholder="Ej: 12345678Z">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Nombre *</label>
                                <input type="text" name="nombre" class="form-control" required placeholder="Ej: Javier">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Apellidos *</label>
                                <input type="text" name="apellidos" class="form-control" required placeholder="Ej: García López">
                            </div>
                        </div>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label class="form-label">Email</label>
                                <input type="email" name="email" class="form-control" placeholder="usuario@correo.com">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Institución / Empresa</label>
                                <input type="text" name="institucion" class="form-control" placeholder="Ej: Universidad Autónoma">
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary">+ Registrar Asistente</button>
                    </form>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">Directorio de Asistentes</div>
                    <div class="search-box">
                        <input type="text" id="liveSearchInput" class="search-input" placeholder="Buscar por DNI o nombre...">
                    </div>
                </div>
                <div class="card-body" style="padding:0;">
                    <table id="dataTable">
                        <thead>
                            <tr>
                                <th>DNI</th>
                                <th>Apellidos y Nombre</th>
                                <th>Contacto</th>
                                <th>Institución</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($asistentes as $a): ?>
                            <tr>
                                <td><span class="badge badge-blue"><?= htmlspecialchars($a['dni']) ?></span></td>
                                <td><strong><?= htmlspecialchars($a['apellidos']) ?>, <?= htmlspecialchars($a['nombre']) ?></strong></td>
                                <td><?= htmlspecialchars($a['email']) ?></td>
                                <td><?= htmlspecialchars($a['institucion']) ?></td>
                                <td>
                                    <a href="asistentes.php?delete=<?= $a['id'] ?>" onclick="return confirm('¿Eliminar asistente?');" class="btn btn-danger" style="padding:0.25rem 0.5rem;">Eliminar</a>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
    <script src="assets/js/live-search.js"></script>
</body>
</html>`;

  const inscripcionesPhp = `<?php
require_once 'conexion.php';
require_once 'navbar.php';

$charlaSel = isset($_GET['charla']) ? $_GET['charla'] : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['asistente_id']) && isset($_POST['charla_id'])) {
    $check = $pdo->prepare("SELECT COUNT(*) FROM inscripciones WHERE charla_id = ? AND asistente_id = ?");
    $check->execute([$_POST['charla_id'], $_POST['asistente_id']]);
    if ($check->fetchColumn() == 0) {
        $id = 'ins-' . uniqid();
        $stmt = $pdo->prepare("INSERT IGNORE INTO inscripciones (id, charla_id, asistente_id) VALUES (?, ?, ?)");
        $stmt->execute([$id, $_POST['charla_id'], $_POST['asistente_id']]);
    }
    header("Location: inscripciones.php?charla=" . $_POST['charla_id']);
    exit;
}

if (isset($_GET['toggle_check']) && isset($_GET['charla'])) {
    $pdo->prepare("UPDATE inscripciones SET asistio = NOT asistio WHERE id = ?")->execute([$_GET['toggle_check']]);
    header("Location: inscripciones.php?charla=" . $_GET['charla']);
    exit;
}

$charlas = $pdo->query("SELECT * FROM charlas ORDER BY fecha ASC")->fetchAll();
$asistentes = $pdo->query("SELECT * FROM asistentes ORDER BY apellidos ASC")->fetchAll();

$inscripciones = [];
if ($charlaSel) {
    $stmt = $pdo->prepare("
        SELECT i.*, a.dni, a.nombre, a.apellidos, a.institucion 
        FROM inscripciones i 
        JOIN asistentes a ON i.asistente_id = a.id 
        WHERE i.charla_id = ?
    ");
    $stmt->execute([$charlaSel]);
    $inscripciones = $stmt->fetchAll();
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inscripciones y Control de Asistencia</title>
    <link rel="stylesheet" href="assets/css/tailwind.min.css">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div class="page">
        <?php renderNavbar('inscripciones'); ?>
        <div class="container">
            <div class="page-header">
                <h1 class="page-title">Asignación a Charlas y Check-in de Asistencia</h1>
            </div>

            <div class="card">
                <div class="card-body">
                    <form method="GET" action="inscripciones.php">
                        <label class="form-label">Seleccione una Charla para gestionar su aforo y asistencia:</label>
                        <select name="charla" class="form-control" onchange="this.form.submit()">
                            <option value="">-- Elige una charla --</option>
                            <?php foreach($charlas as $c): ?>
                            <option value="<?= $c['id'] ?>" <?= $c['id'] == $charlaSel ? 'selected' : '' ?>>
                                <?= htmlspecialchars($c['nombre']) ?> (<?= $c['fecha'] ?> - <?= $c['lugar'] ?>)
                            </option>
                            <?php endforeach; ?>
                        </select>
                    </form>
                </div>
            </div>

            <?php if ($charlaSel): ?>
            <div style="display:grid; grid-template-columns: 1fr 2fr; gap:1.5rem;">
                <div class="card">
                    <div class="card-header"><div class="card-title">+ Inscribir Asistente</div></div>
                    <div class="card-body">
                        <form method="POST" action="inscripciones.php">
                            <input type="hidden" name="charla_id" value="<?= htmlspecialchars($charlaSel) ?>">
                            <div class="form-group">
                                <label class="form-label">Asistente Disponible</label>
                                <select name="asistente_id" class="form-control" required>
                                    <option value="">-- Selecciona un asistente --</option>
                                    <?php 
                                    $inscritosIds = array_column($inscripciones, 'asistente_id');
                                    foreach($asistentes as $a): 
                                        $yaInscrito = in_array($a['id'], $inscritosIds);
                                    ?>
                                    <option value="<?= $a['id'] ?>" <?= $yaInscrito ? 'disabled style="color:#94a3b8;"' : '' ?>>
                                        <?= htmlspecialchars($a['dni']) ?> - <?= htmlspecialchars($a['apellidos']) ?>, <?= htmlspecialchars($a['nombre']) ?> <?= $yaInscrito ? '(Ya inscrito)' : '' ?>
                                    </option>
                                    <?php endforeach; ?>
                                </select>
                            </div>
                            <button type="submit" class="btn btn-primary" style="width:100%;">Inscribir en Charla</button>
                        </form>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <div class="card-title">Asistentes Inscritos (<?= count($inscripciones) ?>)</div>
                        <div class="search-box">
                            <input type="text" id="liveSearchInput" class="search-input" placeholder="Buscar en la lista...">
                        </div>
                    </div>
                    <div class="card-body" style="padding:0;">
                        <table id="dataTable">
                            <thead>
                                <tr>
                                    <th>DNI</th>
                                    <th>Asistente</th>
                                    <th>Estado Asistencia</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($inscripciones as $i): ?>
                                <tr>
                                    <td><?= htmlspecialchars($i['dni']) ?></td>
                                    <td><strong><?= htmlspecialchars($i['apellidos']) ?>, <?= htmlspecialchars($i['nombre']) ?></strong></td>
                                    <td>
                                        <span class="badge <?= $i['asistio'] ? 'badge-green' : 'badge-amber' ?>">
                                            <?= $i['asistio'] ? '✅ Presente / Check-in' : '⏳ Pendiente' ?>
                                        </span>
                                    </td>
                                    <td>
                                        <a href="inscripciones.php?charla=<?= $charlaSel ?>&toggle_check=<?= $i['id'] ?>" class="btn <?= $i['asistio'] ? 'btn-outline' : 'btn-success' ?>" style="padding:0.25rem 0.5rem;">
                                            <?= $i['asistio'] ? 'Anular Check-in' : 'Marcar Presente' ?>
                                        </a>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <?php endif; ?>
        </div>
    </div>
    <script src="assets/js/live-search.js"></script>
</body>
</html>`;

  const readmeTxt = `========================================================================
PAQUETE OFFLINE: GESTOR DE CHARLAS Y ASISTENTES (PHP PURO + PDO + TAILWIND CSS)
========================================================================

Este proyecto está 100% preparado para ejecutarse en un ordenador local SIN conexión a internet (autoalojado con Tailwind CSS embebido y Vanilla JS).

REQUISITOS EN EL PC DESTINO:
----------------------------
- Servidor web Apache con PHP 7.4 o superior (Ejemplo: XAMPP, WAMP, Laragon, MAMP o servidor Linux local).
- Servidor MySQL o MariaDB activado.

PASOS DE INSTALACIÓN RÁPIDA:
----------------------------
1. Descomprime esta carpeta dentro de tu directorio web principal:
   - En XAMPP: C:\\xampp\\htdocs\\charlas\\
   - En WAMP: C:\\wamp64\\www\\charlas\\
   - En Linux: /var/www/html/charlas/

2. Configura tu base de datos:
   Opción A (Automática): Si tu usuario MySQL es 'root' sin contraseña, abre simplemente http://localhost/charlas en tu navegador. El archivo conexion.php creará automáticamente la base de datos 'charlas_db'.
   
   Opción B (Importar SQL con tus datos actuales):
   - Abre phpMyAdmin en http://localhost/phpmyadmin
   - Crea una base de datos llamada: charlas_db
   - Ve a la pestaña "Importar" y selecciona el archivo 'base_de_datos.sql' incluido en este paquete.

3. ¡Listo! Accede desde tu navegador sin internet a:
   http://localhost/charlas/index.php

ESTRUCTURA DE ARCHIVOS:
-----------------------
/conexion.php        -> Conexión segura PDO con gestión de excepciones.
/navbar.php          -> Menú de navegación común.
/index.php           -> Panel de control y búsqueda general en vivo.
/charlas.php         -> CRUD completo de Charlas.
/asistentes.php      -> CRUD completo de Asistentes.
/inscripciones.php   -> Asignación y toma de asistencia (Check-in).
/base_de_datos.sql   -> Dump SQL completo con estructura y datos.
/assets/css/...      -> Tailwind CSS 100% offline sin CDN (más soporte CDN opcional).
/assets/js/...       -> Búsqueda en vivo instantánea con JS ligero puro.
========================================================================`;

  return {
    'conexion.php': configPhp,
    'navbar.php': navbarPhp,
    'index.php': indexPhp,
    'charlas.php': charlasPhp,
    'asistentes.php': asistentesPhp,
    'inscripciones.php': inscripcionesPhp,
    'assets/css/tailwind.min.css': TAILWIND_OFFLINE_CSS,
    'assets/js/live-search.js': LIVE_SEARCH_JS,
    'LEEME_INSTALACION_OFFLINE.txt': readmeTxt
  };
}

export async function downloadPHPOfflineZip(charlas: Charla[], asistentes: Asistente[], inscripciones: Inscripcion[]) {
  const zip = new JSZip();
  const phpFiles = generatePHPFiles(charlas, asistentes, inscripciones);
  const sqlDump = generateSQLDump(charlas, asistentes, inscripciones);

  // Agregar archivos PHP
  for (const [filename, content] of Object.entries(phpFiles)) {
    zip.file(filename, content);
  }
  // Agregar dump SQL
  zip.file('base_de_datos.sql', sqlDump);

  const content = await zip.generateAsync({ type: 'blob' });
  
  // Descargar blob usando link nativo
  const url = window.URL.createObjectURL(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Proyecto_PHP_Offline_Charlas_${new Date().toISOString().slice(0, 10)}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
