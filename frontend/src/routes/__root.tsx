import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import "../globals.css"

const RootLayout = () => (
  <>
    <div className="p-2 flex justify-center items-center gap-2">
      <p>
        Router example
      </p>
      <Link to="/" className="[&.active]:font-bold text-indigo-500">
        Home
      </Link>{' '}
      <Link to="/about" className="[&.active]:font-bold text-indigo-500">
        About
      </Link>
    </div>
    <Outlet />
    <TanStackRouterDevtools />
  </>
)

export const Route = createRootRoute({ component: RootLayout })