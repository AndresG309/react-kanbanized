import { Link } from 'react-router'

export default function LoginPage() {
  function handleSubmit(event) {
    event.preventDefault()
  }
  return (
    <div className="flex flex-col mx-auto max-w-80 bg-amber-200 p-3.5 gap-2 justify-between">
      <h1 className="text-center">Welcome Back</h1>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <label htmlFor="email">Email:</label>
        <input id="email" type="email" placeholder="your@email.com" />
        <label htmlFor="password">Password:</label>
        <input id="password" type="password" placeholder="yourPassword" />
        <button type="submit" className="bg-fuchsia-300 rounded-lg p-1">
          Login
        </button>
      </form>
      <small>
        Don't have an account?
        <Link to={'/register'} className="ml-2">
          <u>Sign Up</u>
        </Link>
      </small>
    </div>
  )
}
