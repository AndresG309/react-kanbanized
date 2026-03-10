import { useState } from 'react'
import type {
  BoardChanges,
  BoardId,
  BoardType,
  TaskId,
  TasksList,
  TaskType,
} from '../helpers/types'
import { Task } from './Task'
import { Separator } from './Separator'

type PropsTypes = BoardType & {
  tasks: TasksList
  editBoard: (boardId: BoardId, changes: BoardChanges) => void
  createNewTask: (boardId: BoardId, beforeId: TaskId) => void
  editTask: (data: TaskType) => void
  moveTask: (id: TaskId, board: BoardId, beforeId: TaskId) => void
}

export function Board({
  id,
  title,
  color,
  tasks,
  editBoard,
  createNewTask,
  editTask,
  moveTask,
}: PropsTypes) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)

  function handleChange(e) {
    const newValue = { [e.target.name]: e.target.value }
    editBoard(id, newValue)
  }
  // Drag Functions
  function handleDragOver(e) {
    e.preventDefault()
    highlightIndicator(e)
  }
  function handleDragleave() {
    clearHighlights()
  }
  function handleDrop(e) {
    clearHighlights()
    const taskId = e.dataTransfer.getData('taskId')
    const indicators = getIndicators()
    const { element } = getNearestIndicator(e, indicators)
    const before = element.dataset.before
    // Create new post It
    if (taskId === '') {
      createNewTask(id, before)
      return
    }
    // Change existing Task position

    moveTask(taskId, id, before)
  }
  // Drag Functions - Indicators
  function getIndicators() {
    return Array.from(
      document.querySelectorAll<HTMLElement>(`[data-board="${id}"]`),
    )
  }
  function getNearestIndicator(e, indicators) {
    const nearest = indicators.reduce(
      (closest, child) => {
        const box = child.getBoundingClientRect()
        const offset = e.clientY - (box.top + 30)
        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child }
        } else {
          return closest
        }
      },
      {
        offset: Number.NEGATIVE_INFINITY,
        element: indicators[indicators.length - 1],
      },
    )

    return nearest
  }
  function clearHighlights() {
    const indicators = getIndicators()
    indicators.forEach((i) => {
      i.style.opacity = '0'
    })
  }
  function highlightIndicator(e) {
    clearHighlights()
    const indicators = getIndicators()
    const currentIndicator = getNearestIndicator(e, indicators)
    currentIndicator.element.style.opacity = '1'
  }

  return (
    <section
      className="w-58 shrink-0 min-h-96 rounded-lg bg-gray-300 border overflow-hidden p-2"
      onDragOver={handleDragOver}
      onDragLeave={handleDragleave}
      onDrop={handleDrop}
    >
      <header className="relative flex flex-row justify-center min-h-10">
        {isEditingTitle ? (
          <input
            type="text"
            name="title"
            value={title}
            onChange={handleChange}
            autoFocus
            onBlur={() => setIsEditingTitle(false)}
            className={`text-center outline-0 ${color}`}
          />
        ) : (
          <h3
            className={`w-full font-semibold content-center text-center ${color}`}
            onClick={() => setIsEditingTitle(true)}
          >
            {title}
          </h3>
        )}
      </header>
      <hr />
      <div>
        {tasks.map((task) => (
          <Task key={task.id} task={task} editTask={editTask}></Task>
        ))}
        <Separator beforeId="" boardId={id} />
      </div>
    </section>
  )
}
