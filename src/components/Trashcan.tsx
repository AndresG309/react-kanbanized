import { useState } from 'react'
import trashcanImgURL from '../assets/Trash-Can-PNG-Image.png'

type PropTypes = {
  deleteTask: (id: string) => void
}

export function Trashcan({ deleteTask }: PropTypes) {
  const [active, setActive] = useState(false)
  function handleDragOver(e) {
    e.preventDefault()
    setActive(true)
  }
  function handleDragLeave() {
    setActive(false)
  }
  function handleDrop(e) {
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
      <img draggable={false} src={trashcanImgURL} alt="Trashcan Icon" />
    </div>
  )
}
