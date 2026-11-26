// Vuelve a evaluar las dos ejecuciones guardadas, sin
// llamar al modelo, y falla si algún resultado no coincide con
// tandas/resultados.json. Es lo que ejecuta la CI.
// Uso: node comprobar.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const esperado = JSON.parse(
  readFileSync('tandas/resultados.json', 'utf8'),
);
let distintos = 0;
for (const ejecucion of Object.keys(esperado)) {
  const salida = execFileSync(
    process.execPath,
    ['evaluar.mjs', `tandas/${ejecucion}`],
    { encoding: 'utf8' },
  );
  const tandas = Object.entries(esperado[ejecucion]);
  for (const [tanda, pasan] of tandas) {
    const re = new RegExp(`^${tanda} +(\\d) de 6`, 'm');
    const linea = salida.match(re);
    if (!linea || Number(linea[1]) !== pasan) {
      console.error(`No coincide: ${ejecucion}/${tanda}`);
      distintos++;
    }
  }
  console.log(`Ejecución ${ejecucion}:`);
  const resumen = salida.trim().split('\n').slice(-3);
  console.log(resumen.join('\n'));
}
if (distintos > 0) process.exit(1);
console.log(
  'Las 60 funciones coinciden con tandas/resultados.json.',
);
