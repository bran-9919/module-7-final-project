import { Outlet } from "react-router-dom";
import { MoviesProvider } from "../context/MoviesContext.jsx";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";

// Shared frame for every page: Nav + page content + Footer.
// MoviesProvider wraps everything so the Nav search and the Home results
// share the same state, and it stays mounted while routes change.
export default function Layout() {
  return (
    <MoviesProvider>
      <div className="app">
        <Nav />
        <main className="main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </MoviesProvider>
  );
}
