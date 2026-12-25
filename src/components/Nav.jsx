import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMovies } from "../context/MoviesContext.jsx";

export default function Nav() {
  const { query, search } = useMovies();
  const [input, setInput] = useState(query);
  const navigate = useNavigate();

  // Keep the input in sync with the current search (e.g. after a refresh).
  useEffect(() => {
    setInput(query);
  }, [query]);

  function handleSubmit(event) {
    event.preventDefault();
    search(input);
    // Searching from the details page takes the user back to the results.
    navigate(input.trim() ? `/?s=${encodeURIComponent(input.trim())}` : "/");
  }

  return (
    <nav className="nav">
      <Link to="/" className="logo" aria-label="Simplified Flix home">
        <img
          src={`${import.meta.env.BASE_URL}assets/fes-logo.png`}
          alt="Simplified Flix logo"
          className="logo__img"
        />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </Link>
      <form className="search-form" id="searchForm" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            aria-label="Search movies"
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <button className="search-form__button" type="submit" aria-label="Search">
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}
