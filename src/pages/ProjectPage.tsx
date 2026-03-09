import type { TaskType, BoardType } from '../helpers/types.ts'
import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Board } from '../components/Board.tsx'
import { Trashcan } from '../components/Trashcan.tsx'
import { PostitBlock } from '../components/PostitBlock.tsx'
import { TaskEditor } from '../components/TaskEditor.tsx'
import { useParams } from 'react-router'

const board1 = uuidv4()
const board2 = uuidv4()
const board3 = uuidv4()
const DEFAULT_TASKS = [
  {
    id: uuidv4(),
    text: 'Definir requisitos del proyecto',
    description: '',
    board: board1,
  },
  {
    id: uuidv4(),
    text: 'Diseñar wireframes en Figma',
    description: '',
    board: board1,
  },
  {
    id: uuidv4(),
    text: 'Crear estructura HTML base',
    description: '',
    board: board2,
  },
  {
    id: uuidv4(),
    text: 'Aplicar estilos con CSS',
    description: '',
    board: board2,
  },
  {
    id: uuidv4(),
    text: 'Agregar interactividad con JavaScript',
    description: '',
    board: board3,
  },
  {
    id: uuidv4(),
    text: 'Revisar y corregir errores',
    description: '',
    board: board3,
  },
]
const DEFAULT_BOARDS = [
  {
    id: board1,
    title: 'todo',
    color: 'text-amber-800',
  },
  {
    id: board2,
    title: 'in progress',
    color: 'text-blue-400',
  },
  {
    id: board3,
    title: 'done',
    color: 'text-green-400',
  },
]

export default function ProjectPage() {
  // Router
  const { projectId } = useParams()

  // States
  const [boards, setBoards] = useState<BoardType[]>(() => {
    const savedBoards = localStorage.getItem('boards')
    console.log('loaded boards')
    return savedBoards ? JSON.parse(savedBoards) : []
  })
  const [tasks, setTasks] = useState<TaskType[]>(() => {
    const savedTasks = localStorage.getItem('Tasks')
    console.log('Tasks loaded')
    return savedTasks ? JSON.parse(savedTasks) : []
  })
  const [isEditingTask, setIsEditingTask] = useState(false)
  const [editorData, setEditorData] = useState<TaskType>({
    // This number values are only for initialization
    // No existing board or Task should have "-1" for id
    id: uuidv4(),
    text: '',
    description: '',
    board: '',
  })

  // Effects
  useEffect(() => {
    localStorage.setItem('boards', JSON.stringify(boards))
    console.log('Save Board')
  }, [boards])
  useEffect(() => {
    localStorage.setItem('Tasks', JSON.stringify(tasks))
    console.log('Save Tasks')
  }, [tasks])
  useEffect(() => {
    console.log(projectId)
  }, [projectId])

  // Functions
  function createNewBoard() {
    setBoards((prev) => [
      ...prev,
      {
        id: uuidv4(),
        title: '',
        color: 'text-inherit',
      },
    ])
  }
  function editBoard(boardId: string, changes: object) {
    const newBoard = [...boards].map((board) => {
      if (board.id !== boardId) return board
      return { ...board, ...changes }
    })
    setBoards(newBoard)
  }
  function createNewTask(boardId: string, beforeId: string) {
    const newList = [...tasks]
    const newTask: TaskType = {
      id: uuidv4(),
      text: '',
      description: '',
      board: boardId,
    }

    if (beforeId === '') {
      newList.push(newTask)
    } else {
      const indexToPlace = newList.findIndex((postIt) => postIt.id === beforeId)
      newList.splice(indexToPlace, 0, newTask)
    }

    setTasks(newList)
    enableTaskEditor(newTask)
  }
  function moveTask(id: string, boardId: string, beforeId: string) {
    let newList = [...tasks]
    if (beforeId !== id) {
      let currentPostIt = newList.find((postIt) => postIt.id === id)
      if (!currentPostIt) return
      currentPostIt = { ...currentPostIt, board: boardId }
      newList = newList.filter((postIt) => postIt.id !== id)

      if (beforeId === '') {
        newList.push(currentPostIt)
      } else {
        const newIndex = newList.findIndex((postIt) => postIt.id === beforeId)
        newList.splice(newIndex, 0, currentPostIt)
      }
    }

    setTasks(newList)
  }
  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((Task) => Task.id !== id))
  }
  function enableTaskEditor(data: TaskType) {
    setIsEditingTask(true)
    setEditorData(data)
  }
  function handleEditorChanges(e) {
    setEditorData({
      ...editorData,
      [e.target.name]: e.target.value,
    })
  }
  function handleEditorSubmit() {
    const newTasks = [...tasks].map((Task) => {
      if (Task.id !== editorData.id) return Task
      return editorData
    })
    setTasks(newTasks)
    setIsEditingTask(false)
  }

  return (
    <div className="flex relative min-w-dvw min-h-dvh">
      <div className="max-w-9/12 mx-auto">
        <header className="flex flex-col p-6 gap-2">
          <h1 className="text-5xl font-bold text-center">Kanbanized</h1>
          <div className="flex flex-row w-full justify-center gap-2">
            <button
              onClick={createNewBoard}
              className="bg-fuchsia-300 rounded-lg p-1"
            >
              Create Board
            </button>
            <button
              onClick={() => {
                localStorage.removeItem('board')
                localStorage.removeItem('Tasks')
                setTasks([])
                setBoards([])
              }}
              className="bg-red-400 rounded-lg p-1"
            >
              Delete All
            </button>
            <button
              onClick={() => {
                localStorage.setItem('board', JSON.stringify(DEFAULT_BOARDS))
                setBoards(DEFAULT_BOARDS)
                //
                localStorage.setItem('Tasks', JSON.stringify(DEFAULT_TASKS))
                setTasks(DEFAULT_TASKS)
              }}
              className="bg-blue-200 rounded-lg p-1"
            >
              Cargar Defaults
            </button>
          </div>
          <hr />
        </header>
        <main className="flex flex-row gap-4 p-6 overflow-x-auto justify-between">
          {boards.map((board) => {
            const filteredTasks = tasks.filter(
              (task) => task.board === board.id,
            )
            return (
              <Board
                key={board.id}
                {...board}
                tasks={filteredTasks}
                editBoard={editBoard}
                createNewTask={createNewTask}
                editTask={enableTaskEditor}
                moveTask={moveTask}
              ></Board>
            )
          })}
        </main>
      </div>
      {/** Absolute Elements */}
      {isEditingTask && (
        <TaskEditor
          editorData={editorData}
          handleEditorChanges={handleEditorChanges}
          handleEditorSubmit={handleEditorSubmit}
        />
      )}
      <div className="absolute right-0 top-0 flex flex-col gap-2 w-14">
        <PostitBlock />
        <Trashcan deleteTask={deleteTask} />
      </div>
    </div>
  )
}
