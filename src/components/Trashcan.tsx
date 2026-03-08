import { useState } from 'react'

type PropTypes = {
  deleteTask: (id: string) => void
}

export function Trashcan({ deleteTask }: PropTypes) {
  const [active, setActive] = useState(false)
  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    setActive(true)
  }
  function handleDragLeave() {
    setActive(false)
  }
  function handleDrop(e: React.DragEvent) {
    setActive(false)
    const taskId = e.dataTransfer.getData('taskId')
    deleteTask(taskId)
  }

  return (
    <div
      className={`w-full ${active ? 'border-4' : 'border-0'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <img
        draggable={false}
        src="src\assets\Trash-Can-PNG-Image.png"
        alt="Trashcan Icon"
      />
    </div>
  )
}
