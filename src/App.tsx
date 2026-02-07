import { useState, useRef, useEffect } from 'react'
import { Column } from './components/Column.tsx'

type ColumnType = {
  id: number
  title: string
  color: string
}

const DEFAULT_POSTITS = [
  {
    id: 1,
    text: 'Definir requisitos del proyecto',
    column: 0,
  },
  {
    id: 2,
    text: 'Diseñar wireframes en Figma',
    column: 0,
  },
  {
    id: 3,
    text: 'Crear estructura HTML base',
    column: 1,
  },
  {
    id: 4,
    text: 'Aplicar estilos con CSS',
    column: 1,
  },
  {
    id: 5,
    text: 'Agregar interactividad con JavaScript',
    column: 2,
  },
  {
    id: 6,
    text: 'Revisar y corregir errores',
    column: 2,
  },
]
const DEFAULT_COLUMNS = [
  {
    id: 0,
    title: 'todo',
    color: 'text-amber-800',
  },
  {
    id: 1,
    title: 'in progress',
    color: 'text-blue-400',
  },
  {
    id: 2,
    title: 'done',
    color: 'text-green-400',
  },
]

function App() {
  const [columns, setColumns] = useState<ColumnType[]>(() => {
    const savedColumns = localStorage.getItem('columns')
    console.log('loaded localstorage')
    return savedColumns ? JSON.parse(savedColumns) : []
  })

  // Localstorage
  useEffect(() => {
    localStorage.setItem('columns', JSON.stringify(columns))
    console.log('Save storage')
  }, [columns])
  // End Localstorage

  // Columns functions
  const columnCounter = useRef(columns.length)

  function createNewColumn() {
    columnCounter.current += 1
    setColumns((prev) => [
      ...prev,
      {
        id: columnCounter.current,
        title: '',
        color: 'text-inherit',
      },
    ])
  }
  function editColumn(columnId: number, changes: object) {
    const newColumns = [...columns].map((column) => {
      if (column.id !== columnId) return column
      return { ...column, ...changes }
    })
    setColumns(newColumns)
  }

  return (
    <div className="max-w-9/12 mx-auto">
      <header className="flex flex-col p-6 gap-2">
        <h1 className="text-5xl font-bold text-center">Kanbanized</h1>
        <div className="flex flex-row w-full justify-center gap-2">
          <button
            onClick={createNewColumn}
            className="bg-fuchsia-300 rounded-lg p-1"
          >
            Crear columna
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('columns')
              setColumns([])
            }}
            className="bg-red-400 rounded-lg p-1"
          >
            Borrar Columnas
          </button>
          <button
            onClick={() => {
              localStorage.setItem('columns', JSON.stringify(DEFAULT_COLUMNS))
              setColumns(DEFAULT_COLUMNS)
            }}
            className="bg-blue-200 rounded-lg p-1"
          >
            Cargar Columnas
          </button>
        </div>
        <hr />
      </header>
      <main className="flex flex-row gap-4 p-6 overflow-x-auto">
        {columns.map((column) => {
          return (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              color={column.color}
              postIts={DEFAULT_POSTITS}
              editColumn={editColumn}
            ></Column>
          )
        })}
      </main>
    </div>
  )
}

export default App
