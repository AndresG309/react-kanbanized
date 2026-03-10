import { v4 as uuidv4 } from 'uuid'

export const DEFAULT_BOARDS = [
  {
    id: uuidv4(),
    title: 'todo',
    color: 'text-amber-800',
  },
  {
    id: uuidv4(),
    title: 'in progress',
    color: 'text-blue-400',
  },
  {
    id: uuidv4(),
    title: 'done',
    color: 'text-green-400',
  },
]

export const DEFAULT_TASKS = [
  {
    id: uuidv4(),
    text: 'Definir requisitos del proyecto',
    description: '',
    board: DEFAULT_BOARDS[0].id,
  },
  {
    id: uuidv4(),
    text: 'Diseñar wireframes en Figma',
    description: '',
    board: DEFAULT_BOARDS[0].id,
  },
  {
    id: uuidv4(),
    text: 'Crear estructura HTML base',
    description: '',
    board: DEFAULT_BOARDS[1].id,
  },
  {
    id: uuidv4(),
    text: 'Aplicar estilos con CSS',
    description: '',
    board: DEFAULT_BOARDS[1].id,
  },
  {
    id: uuidv4(),
    text: 'Agregar interactividad con JavaScript',
    description: '',
    board: DEFAULT_BOARDS[2].id,
  },
  {
    id: uuidv4(),
    text: 'Revisar y corregir errores',
    description: '',
    board: DEFAULT_BOARDS[2].id,
  },
]
