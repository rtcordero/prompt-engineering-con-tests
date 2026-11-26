// Pasa los mismos tests a cada función generada y cuenta,
// por prompt, cuántas pasan todos.
// Uso: node evaluar.mjs [carpeta]   (por defecto, tandas/1)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Devuelve cuántos tests pasan de cuántos.
function evaluar(codigo) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pr-'));
  try {
    fs.writeFileSync(
      path.join(dir, 'package.json'),
      '{ "type": "module" }',
    );
    fs.copyFileSync(codigo, path.join(dir, 'plazos.js'));
    fs.copyFileSync(
      'tests/plazos.test.js',
      path.join(dir, 'plazos.test.js'),
    );
    let salida;
    try {
      salida = execFileSync(
        process.execPath,
        ['--test', '--test-reporter=tap'],
        { cwd: dir, encoding: 'utf8', stdio: 'pipe' },
      );
    } catch (error) {
      salida = error.stdout ?? '';
    }
    const cuenta = (re) => (salida.match(re) ?? []).length;
    return {
      pasan: cuenta(/^ok \d+ - /gm),
      fallan: cuenta(/^not ok \d+ - /gm),
    };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const carpeta = process.argv[2] ?? 'tandas/1';
const filas = {};
for (const tanda of fs.readdirSync(carpeta).sort()) {
  const modo = tanda.replace(/-\d+$/, '');
  const codigo = path.join(carpeta, tanda, 'plazos.js');
  const r = evaluar(codigo);
  (filas[modo] ??= []).push(r);
  console.log(tanda.padEnd(16), `${r.pasan} de 6`);
}

console.log();
for (const modo of ['vago', 'concreto', 'con-ejemplos']) {
  const t = filas[modo] ?? [];
  const todos = t.filter((r) => r.pasan === 6).length;
  console.log(
    modo.padEnd(14),
    `pasan los 6 tests: ${todos} de ${t.length}`,
  );
}
