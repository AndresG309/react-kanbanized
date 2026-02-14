import { useState } from 'react'

type PropTypes = {
  deletePostit: (id: string) => void
}

export function Trashcan({ deletePostit }: PropTypes) {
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
    const PostitId = localStorage.getItem('PostitId')
    if (!PostitId || PostitId === 'creating') return
    deletePostit(PostitId)
  }

  return (
    <div
      className={`w-full ${active ? 'border-4' : 'border-0'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <img
        src="https://clipart-library.com/image_gallery2/Trash-Can-PNG-Image.png"
        alt="Trashcan Icon"
      />
    </div>
  )
}
