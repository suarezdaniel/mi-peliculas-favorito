import { peliculas } from './peliculas';

export function generarTablaPeliculas(): string {
  const filas = peliculas.map(p => `
    <tr>
      <td>${p.titulo}</td>
      <td>${p.genero}</td>
      <td>${p.pais}</td>
      <td>${p.anio}</td>
    </tr>
  `).join('');

  return `
    <style>
      table {
        width: 80%;
        margin: 20px auto;
        border-collapse: collapse;
        font-family: Arial, sans-serif;
      }
      th {
        background-color: #4CAF50;
        color: white;
        padding: 10px;
      }
      td {
        padding: 8px;
        text-align: center;
      }
      tr:nth-child(even) {
        background-color: #f2f2f2;
      }
      tr:hover {
        background-color: #ddd;
      }
      h1 {
        text-align: center;
        color: #333;
      }
    </style>
    <h1>🎬 Catálogo de Películas</h1>
    <table border="1">
      <thead>
        <tr>
          <th>Título</th>
          <th>Género</th>
          <th>País</th>
          <th>Año</th>
        </tr>
      </thead>
      <tbody>
        ${filas}
      </tbody>
    </table>
  `;
}
