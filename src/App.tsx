import type { PostitType, ColumnType } from './types.tsx'
import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Column } from './components/Column.tsx'
import { Trashcan } from './components/Trashcan.tsx'
import { PostitBlock } from './components/PostitBlock.tsx'

const column1 = uuidv4()
const column2 = uuidv4()
const column3 = uuidv4()
const DEFAULT_PostitS = [
  {
    id: uuidv4(),
    text: 'Definir requisitos del proyecto',
    description: '',
    column: column1,
  },
  {
    id: uuidv4(),
    text: 'Diseñar wireframes en Figma',
    description: '',
    column: column1,
  },
  {
    id: uuidv4(),
    text: 'Crear estructura HTML base',
    description: '',
    column: column2,
  },
  {
    id: uuidv4(),
    text: 'Aplicar estilos con CSS',
    description: '',
    column: column2,
  },
  {
    id: uuidv4(),
    text: 'Agregar interactividad con JavaScript',
    description: '',
    column: column3,
  },
  {
    id: uuidv4(),
    text: 'Revisar y corregir errores',
    description: '',
    column: column3,
  },
]
const DEFAULT_COLUMNS = [
  {
    id: column1,
    title: 'todo',
    color: 'text-amber-800',
  },
  {
    id: column2,
    title: 'in progress',
    color: 'text-blue-400',
  },
  {
    id: column3,
    title: 'done',
    color: 'text-green-400',
  },
]

function App() {
  const [columns, setColumns] = useState<ColumnType[]>(() => {
    const savedColumns = localStorage.getItem('columns')
    console.log('loaded columns')
    return savedColumns ? JSON.parse(savedColumns) : []
  })
  const [Postits, setPostits] = useState<PostitType[]>(() => {
    const savedPostits = localStorage.getItem('Postits')
    console.log('loaded Postits')
    return savedPostits ? JSON.parse(savedPostits) : []
  })
  const [isEditingPostit, setIsEditingPostit] = useState(false)
  const [editorData, setEditorData] = useState<PostitType>({
    // This number values are only for initialization
    // No existing column or Postit should have "-1" for id
    id: uuidv4(),
    text: '',
    description: '',
    column: '',
  })

  // Localstorage
  useEffect(() => {
    localStorage.setItem('columns', JSON.stringify(columns))
    console.log('Save Columns')
  }, [columns])
  useEffect(() => {
    localStorage.setItem('Postits', JSON.stringify(Postits))
    console.log('Save Postits')
  }, [Postits])
  // End Localstorage

  // Functions
  function createNewColumn() {
    setColumns((prev) => [
      ...prev,
      {
        id: uuidv4(),
        title: '',
        color: 'text-inherit',
      },
    ])
  }
  function editColumn(columnId: string, changes: object) {
    const newColumns = [...columns].map((column) => {
      if (column.id !== columnId) return column
      return { ...column, ...changes }
    })
    setColumns(newColumns)
  }
  function createNewPostit(columnId: string) {
    const newPostit: PostitType = {
      id: uuidv4(),
      text: '',
      description: '',
      column: columnId,
    }
    setPostits((prev) => [...prev, newPostit])
    enablePostitEditor(newPostit)
  }
  function movePostit(PostitId: string, newColumn: string) {
    const newList = [...Postits].map((Postit) => {
      if (Postit.id !== PostitId) return Postit
      return { ...Postit, column: newColumn }
    })
    setPostits(newList)
  }
  function deletePostit(id: string) {
    setPostits((prev) => prev.filter((Postit) => Postit.id !== id))
  }
  function enablePostitEditor(data: PostitType) {
    setIsEditingPostit(true)
    setEditorData(data)
  }
  function handleEditorChanges(e) {
    setEditorData({
      ...editorData,
      [e.target.name]: e.target.value,
    })
  }
  function handleEditorSubmit(e) {
    const newPostits = [...Postits].map((Postit) => {
      if (Postit.id !== editorData.id) return Postit
      return editorData
    })
    setPostits(newPostits)
    setIsEditingPostit(false)
  }

  return (
    <div className="flex relative min-w-dvw min-h-dvh">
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
                localStorage.removeItem('Postits')
                setPostits([])
                setColumns([])
              }}
              className="bg-red-400 rounded-lg p-1"
            >
              Borrar Todo
            </button>
            <button
              onClick={() => {
                localStorage.setItem('columns', JSON.stringify(DEFAULT_COLUMNS))
                setColumns(DEFAULT_COLUMNS)
                //
                localStorage.setItem('Postits', JSON.stringify(DEFAULT_PostitS))
                setPostits(DEFAULT_PostitS)
              }}
              className="bg-blue-200 rounded-lg p-1"
            >
              Cargar Defaults
            </button>
          </div>
          <hr />
        </header>
        <main className="flex flex-row gap-4 p-6 overflow-x-auto justify-between">
          {columns.map((column) => {
            const filteredPostits = Postits.filter(
              (Postit) => Postit.column === column.id,
            )
            return (
              <Column
                key={column.id}
                {...column}
                Postits={filteredPostits}
                editColumn={editColumn}
                createNewPostit={createNewPostit}
                editPostit={enablePostitEditor}
                movePostit={movePostit}
              ></Column>
            )
          })}
        </main>
      </div>
      {/** Absolute Elements */}
      {isEditingPostit && (
        <div className="absolute top-0 left-0 w-full h-full bg-gray-700/70 backdrop-blur-xs z-5">
          <div className="mx-auto w-80 h-80 p-3 bg-red-400">
            <textarea
              name="text"
              className="w-full outline-0 resize-none font-bold"
              autoFocus
              rows={2}
              value={editorData.text}
              onChange={handleEditorChanges}
            />
            <hr />
            <textarea
              className="w-full outline-0 resize-none"
              rows={8}
              name="description"
              value={editorData.description}
              onChange={handleEditorChanges}
            />
            <button onClick={handleEditorSubmit}>Volver</button>
          </div>
        </div>
      )}
      <div className="absolute right-0 top-0 flex flex-col gap-2 w-14">
        <PostitBlock />
        <Trashcan deletePostit={deletePostit}/>
      </div>
    </div>
  )
}

export default App
