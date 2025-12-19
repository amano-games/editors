import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

const RootLayout = () => (
  <>
    <header>
      <nav className="cluster">
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>
        <Link to="/editor" className="[&.active]:font-bold">
          Editor
        </Link>
      </nav>
    </header>
    <main>
      <Outlet />
    </main>
    <TanStackRouterDevtools />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
