import type { TaskType } from '../helpers/types'
import { Separator } from './Separator'

type PropsTypes = {
  editTask: (data: TaskType) => void
}

export function PostIt({
  id,
  text,
  board,
  description,
  editTask,
}: TaskType & PropsTypes) {
  const myInfo: TaskType = { id, text, description, board }

  function handleDragStart(e: React.DragEvent) {
    e.dataTransfer.setData('taskId', id)
  }

  return (
    <>
      <Separator beforeId={id} boardId={board} />
      <div
        className="w-full min-h-10 bg-amber-500 shadow rounded-b-md p-1 cursor-pointer active:cursor-grabbing"
        draggable
        onClick={() => editTask(myInfo)}
        onDragStart={handleDragStart}
      >
        <p className="text-center">{text}</p>
      </div>
    </>
  )
}
