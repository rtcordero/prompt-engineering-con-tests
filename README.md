# Prompt engineering con tests

Experimento del artículo [«Prompt engineering: qué es y cómo pedir código a una IA»](https://rubentejera.com/prompt-engineering/), de rubentejera.com (de próxima publicación). Se pide la misma función a un modelo local pequeño con tres prompts distintos, diez veces cada uno, y se mide con tests cuántas funciones son correctas.

La función, `dividirEnPlazos(total, n)`, divide un pago en `n` plazos, en céntimos, y los primeros plazos llevan el céntimo que sobra.

## Qué hay

| Ruta | Qué es |
| --- | --- |
| `prompts/` | Los tres prompts: vago, concreto y con ejemplos |
| `pedir.mjs` | Pide una función al modelo con uno de los prompts |
| `tests/plazos.test.js` | Los seis tests que pasa cada función |
| `evaluar.mjs` | Pasa los tests a una carpeta de funciones y cuenta las que pasan todos |
| `tandas/1/` y `tandas/2/` | Las 60 funciones de las dos ejecuciones, tal como las escribió el modelo, con su respuesta completa en `plazos.txt` |
| `comprobar.mjs` | Reproduce las cifras sin llamar al modelo; es lo que ejecuta la CI |

## Resultados

Funciones que pasan los seis tests, de diez por prompt:

| Prompt | Ejecución 1 | Ejecución 2 | Total |
| --- | --- | --- | --- |
| Vago | 0 | 0 | 0 de 20 |
| Concreto | 2 | 3 | 5 de 20 |
| Con ejemplos | 5 | 7 | 12 de 20 |

Son pocos intentos con un modelo pequeño: marcan una dirección, no un porcentaje general. Con veinte intentos, la diferencia entre el concreto y el de ejemplos podría deberse en parte al azar. Cuatro de los seis tests son los mismos ejemplos del prompt con ejemplos.

## Requisitos

Node.js 24.22.3 o posterior (`.node-version`). Para pedir funciones nuevas, además, Docker y unos 1,4 GB para el modelo.

## Reproducir las cifras (sin modelo)

```bash
node comprobar.mjs
```

O una sola ejecución:

```bash
node evaluar.mjs tandas/2
```

## Pedir funciones nuevas

Con Ollama 0.40.18 y `qwen3:1.7b`, como en el artículo:

```bash
docker run --rm -d --name ollama -p 127.0.0.1:11434:11434 \
  -v ollama:/root/.ollama ollama/ollama:0.40.18
docker exec ollama ollama pull qwen3:1.7b
for m in vago concreto con-ejemplos; do
  for i in $(seq 1 10); do
    mkdir -p tandas/3/$m-$i
    node pedir.mjs $m tandas/3/$m-$i/plazos.js
  done
done
node evaluar.mjs tandas/3
```

El modelo usa sus parámetros de muestreo por defecto, sin semilla: tus funciones y tus cifras serán otras. `pedir.mjs` se queda con el primer bloque de código de la respuesta, que a veces no es la función; la respuesta completa queda en `plazos.txt`. Al terminar, `docker stop ollama`.

## Versiones

Ejecutado el 26 de noviembre de 2026, en CPU, con Ollama 0.40.18 (`ollama/ollama:0.40.18`), `qwen3:1.7b` (digest `8f68893c685c`) con `think: false` y Node.js 24.22.3. La CI comprueba las cifras con Node 24.22.3 y 26.13.1.

## Qué hizo la IA

Desarrollado con el enfoque [IA Limpia](https://rubentejera.com/que-es-la-ia-limpia/): un agente de IA montó y ejecutó el experimento; las funciones de `tandas/` las escribió el modelo local y se publican sin tocar; las cifras salen de pasarles los tests, y el resultado se revisó y se aprobó a mano antes de publicarlo.

## Licencia

MIT. Ver `LICENSE`.
