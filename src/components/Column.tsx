import { useState } from 'react'
import type { ColumnType, PostitType } from '../types.tsx'
import { PostIt } from './Postit.tsx'

type PropsTypes = {
  Postits: PostitType[]
  editColumn: (columnId: string, changes: object) => void
  createNewPostit: (columnId: string) => void
  editPostit: (data: PostitType) => void
  movePostit: (PostitId: string, newColumn: string) => void
}

export function Column({
  id,
  title,
  color,
  Postits,
  editColumn,
  createNewPostit,
  editPostit,
  movePostit,
}: ColumnType & PropsTypes) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)

  function handleChange(e) {
    const newValue = { [e.target.name]: e.target.value }
    editColumn(id, newValue)
  }
  function handleDragOver(e) {
    e.preventDefault()
  }
  function handleDrop(e) {
    const PostitId = localStorage.getItem('PostitId')
    if (!PostitId) return
    // Create new post It
    if (PostitId === 'creating') {
      createNewPostit(id)
      return
    }
    // Change existing Postit position
    movePostit(PostitId, id)
    // Reset saved id
    localStorage.setItem('PostitId', '')
  }

  return (
    <section
      className="w-58 shrink-0 min-h-96 rounded-lg bg-gray-300 border overflow-hidden p-2"
      onDragOver={handleDragOver}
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
      <div className="flex flex-col gap-3 items-center">
        {Postits.map((Postit) => (
          <PostIt key={Postit.id} {...Postit} editPostit={editPostit}></PostIt>
        ))}
      </div>
    </section>
  )
}
