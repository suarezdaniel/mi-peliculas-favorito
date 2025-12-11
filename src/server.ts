import express, { Request, Response } from 'express';
import { generarTablaPeliculas } from './peliculas_html';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Servidor funcionando correctamente');
});

app.get('/peliculas', (req: Request, res: Response) => {
  const tabla = generarTablaPeliculas();
  const html = `
    <!doctype html>
    <html lang="es">
      <head>
        <meta charset="utf-8">
        <title>Películas</title>
      </head>
      <body>
        <h1>Listado de películas</h1>
        ${tabla}
      </body>
    </html>
  `;
  res.status(200).send(html);
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
