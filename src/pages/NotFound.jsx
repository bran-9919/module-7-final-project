import { Link } from "react-router-dom";
import { useMovies } from "../context/MoviesContext.jsx";

export default function NotFound() {
  const { query } = useMovies();
  const backTo = query ? `/?s=${encodeURIComponent(query)}` : "/";
  return (
    <div className="movie-details__container not-found">
      <h1>Page not found</h1>
      <p>Sorry, that page doesn't exist.</p>
      <Link to={backTo} className="movie-details__back-link">
        &larr; Back to movies
      </Link>
    </div>
  );
}
