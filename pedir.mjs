// Pide la función al modelo con uno de los prompts y guarda
// el código de la respuesta.
// Uso: node pedir.mjs <prompt> <salida.js>
import { readFileSync, writeFileSync } from 'node:fs';

const [prompt, salida] = process.argv.slice(2);
const respuesta = await fetch(
  'http://127.0.0.1:11434/api/generate',
  {
    method: 'POST',
    body: JSON.stringify({
      model: 'qwen3:1.7b',
      prompt: readFileSync(`prompts/${prompt}.txt`, 'utf8'),
      think: false,
      stream: false,
    }),
  },
);
const { response } = await respuesta.json();
writeFileSync(salida.replace(/\.js$/, '.txt'), response);
// Se queda con el primer bloque de código, si lo hay.
const bloque = response.match(/```(?:js|javascript)?\n([\s\S]*?)```/);
writeFileSync(salida, bloque ? bloque[1] : response);
