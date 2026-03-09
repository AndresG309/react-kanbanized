import { Link } from 'react-router'

export default function HomePage() {
  return (
    <>
      <h1>HomePage</h1>
      <Link to={'/project/1'}>
        Go to project
      </Link>
    </>
  )
}
