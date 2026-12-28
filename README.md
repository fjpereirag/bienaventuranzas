# Subir al monte · Las Bienaventuranzas

Una peregrinación digital en 10 etapas con fray Tomás, para el móvil. Hecha a partir de la web «Peregrinos».

Web: https://fjpereirag.github.io/bienaventuranzas/

- Cada etapa: saludo de fray Tomás, vídeo (`video/NN.mp4`), lectura (Evangelio, un signo del lugar, una idea y un gesto), oración y pregunta.
- Al acertar se gana una pieza de la vidriera octogonal. Con las 10, el certificado.
- Se avanza a cualquier ritmo. El progreso se guarda solo en el móvil de cada persona.
- Para verla: `python -m http.server 8790` y abrir http://localhost:8790
- Para revisar una etapa: `?previa=5`. Para el certificado: `?previa=11`.

| Archivo | Para qué sirve |
|---|---|
| `datos.js` | Todos los textos: saludos, lecturas, preguntas y oraciones |
| `monumentos.js` | El dibujo de cada etapa |
| `piezas.js` | La vidriera y sus 10 piezas |
| `certificado.js` | El certificado, dibujado en el propio móvil |
| `app.js`, `estilo.css` | Camino, ventanas y puzle |

Imágenes y voz de fray Tomás creadas con IA. Letras Cormorant Garamond y Source Serif 4: licencia OFL.
