import type { PostitType } from '../types'

type PropsTypes = {
  editPostit: (data: PostitType) => void
}

export function PostIt({
  id,
  text,
  column,
  description,
  editPostit,
}: PostitType & PropsTypes) {
  const myInfo: PostitType = { id, text, description, column }

  function handleDragStart(id: string) {
    localStorage.setItem('PostitId', id)
  }

  return (
    <div
      className="w-full min-h-10 bg-amber-500 shadow rounded-b-md p-1.5 cursor-pointer active:cursor-grabbing"
      draggable
      onClick={() => editPostit(myInfo)}
      onDragStart={() => handleDragStart(id)}
    >
      <p>{text}</p>
    </div>
  )
}
