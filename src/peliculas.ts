export enum Genero {
  ACCION = 'Acción',
  DRAMA = 'Drama',
  COMEDIA = 'Comedia',
  CIENCIA_FICCION = 'Ciencia ficción',
  TERROR = 'Terror',
  ANIMACION = 'Animación',
  DOCUMENTAL = 'Documental',
  MUSICAL = 'Musical',
  AVENTURA = 'Aventura',
  ROMANCE = 'Romance'
}

export enum Pais {
  VENEZUELA = 'Venezuela',
  ARGENTINA = 'Argentina',
  ESPANA = 'España',
  MEXICO = 'México',
  ESTADOS_UNIDOS = 'Estados Unidos',
  FRANCIA = 'Francia',
  JAPON = 'Japón',
  ITALIA = 'Italia',
  INDIA = 'India',
  ALEMANIA = 'Alemania'
}

export interface Pelicula {
  titulo: string;
  genero: Genero;
  pais: Pais;
  anio: number;
}

export const peliculas: Pelicula[] = [
  { titulo: 'El guardián del barrio', genero: Genero.ACCION, pais: Pais.MEXICO, anio: 2018 },
  { titulo: 'Camino de sal', genero: Genero.DRAMA, pais: Pais.VENEZUELA, anio: 2021 },
  { titulo: 'Risas en domingo', genero: Genero.COMEDIA, pais: Pais.ARGENTINA, anio: 2019 },
  { titulo: 'Horizonte 2049', genero: Genero.CIENCIA_FICCION, pais: Pais.ESTADOS_UNIDOS, anio: 2024 },
  { titulo: 'Sombras del bosque', genero: Genero.TERROR, pais: Pais.JAPON, anio: 2020 },
  { titulo: 'Una vida animada', genero: Genero.ANIMACION, pais: Pais.FRANCIA, anio: 2017 },
  { titulo: 'La verdad del cacao', genero: Genero.DOCUMENTAL, pais: Pais.ESPANA, anio: 2016 },
  { titulo: 'Melodías del alma', genero: Genero.MUSICAL, pais: Pais.ITALIA, anio: 2015 },
  { titulo: 'Aventura en los Andes', genero: Genero.AVENTURA, pais: Pais.VENEZUELA, anio: 2022 },
  { titulo: 'Amor bajo la lluvia', genero: Genero.ROMANCE, pais: Pais.INDIA, anio: 2018 },
  { titulo: 'El último acorde', genero: Genero.MUSICAL, pais: Pais.ALEMANIA, anio: 2020 },
  { titulo: 'Sueños de acero', genero: Genero.CIENCIA_FICCION, pais: Pais.ESTADOS_UNIDOS, anio: 2023 }
];


