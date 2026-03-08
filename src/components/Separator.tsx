export function Separator({ beforeId, boardId }) {
  return (
    <div
      data-before={beforeId}
      data-board={boardId}
      className="w-full my-0.5 h-0.5 mx-auto bg-purple-600 rounded-xl opacity-0"
    ></div>
  )
}
