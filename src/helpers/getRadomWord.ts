let words:string[] = [
  'PROGRAMACION', 
    'DESARROLLO',
    'APLICACION',
    'COMPUTADORA',
    'TELEFONO',
    'INTELIGENCIA',
    'ALGORITMO',
    'SISTEMA',
    'PROGRAMADOR',
    'DESAFIO',
    'APRENDIZAJE',
    'TECNOLOGIA',
    'INNOVACION',
    'COMUNICACION',
    'INTERACTIVO',
    'DINAMICO',
    'EFICIENCIA',
    'OPTIMIZACION',
    'FUNCIONALIDAD',
    'USABILIDAD',
    'INTERFAZ',
    'USUARIO', 
];
export function getRandomWord(): string {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}   