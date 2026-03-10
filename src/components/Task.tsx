import type { TaskType } from '../helpers/types'
import { Separator } from './Separator'

type PropsTypes = {
  task: TaskType
  editTask: (data: TaskType) => void
}

export function Task({ task, editTask }: PropsTypes) {
  const { id, text, board } = task

  function handleDragStart(e) {
    e.dataTransfer.setData('taskId', id)
  }

  return (
    <>
      <Separator beforeId={id} boardId={board} />
      <div
        className="w-full min-h-10 bg-amber-500 shadow rounded-b-md p-1 cursor-pointer active:cursor-grabbing"
        draggable
        onClick={() => editTask(task)}
        onDragStart={handleDragStart}
      >
        <p className="text-center">{text}</p>
      </div>
    </>
  )
}
