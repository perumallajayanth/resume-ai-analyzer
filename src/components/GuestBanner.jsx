import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function GuestBanner() {

  const { isGuest } = useAuth()

  if (!isGuest) return null

  return (

    <div className="border-b border-red-900/40 bg-red-950/80">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:px-6 lg:px-8">

        <p className="text-center text-sm text-red-300 sm:text-left">

          <span className="font-semibold">
            Guest mode
          </span>

          {' '}— analysis works, but history and premium features require an account.

        </p>

        <div className="flex shrink-0 gap-2">

          <Link
            to="/login"
            className="
              rounded-lg
              border
              border-red-800/40
              bg-red-900/40
              px-3
              py-1.5
              text-xs
              font-medium
              text-red-100
              transition
              hover:bg-red-800/50
            "
          >
            Login
          </Link>

        </div>

      </div>

    </div>
  )
}
