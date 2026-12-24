import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DEFAULT_QUERY, searchMovies as fetchMoviesBySearch } from "../api/omdb.js";

const MoviesContext = createContext(null);

// Shared search state lives above the routes (in Layout), so it survives
// navigating to a movie's details page and back.
export function MoviesProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = (searchParams.get("s") || "").trim();

  const [query, setQuery] = useState(urlQuery || DEFAULT_QUERY);
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Lets an older, slower request be ignored if a newer search has started.
  const requestId = useRef(0);

  async function runSearch(term) {
    const thisRequest = ++requestId.current;
    setQuery(term);
    setMovies([]);
    setTotalResults(0);
    setError("");
    setSortBy("default");
    setLoading(true);

    try {
      const data = await fetchMoviesBySearch(term);
      if (thisRequest !== requestId.current) return;

      if (data.Response === "False") {
        setError(
          data.Error === "Movie not found!"
            ? `No movies found for "${term}". Try a different title.`
            : data.Error || "Something went wrong. Please try again."
        );
        return;
      }

      const results = data.Search || [];
      setMovies(results);
      setTotalResults(Number(data.totalResults) || results.length);
    } catch (err) {
      if (thisRequest !== requestId.current) return;
      console.error(err);
      setError(
        err.userMessage ||
          "Couldn't load movies. Please check your connection and try again."
      );
    } finally {
      if (thisRequest === requestId.current) setLoading(false);
    }
  }

  // Called by the search bar in the Nav.
  function search(term) {
    const clean = term.trim();
    if (!clean) {
      requestId.current++;
      setQuery("");
      setMovies([]);
      setTotalResults(0);
      setLoading(false);
      setError("Please enter a movie title to search.");
      setSearchParams({});
      return;
    }
    // Keep the search term in the URL (?s=...) so a refresh or shared link
    // shows the same results.
    setSearchParams({ s: clean });
    runSearch(clean);
  }

  // Initial load: the ?s= term from the URL, or the default "Avengers" search.
  useEffect(() => {
    runSearch(urlQuery || DEFAULT_QUERY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    query,
    movies,
    totalResults,
    loading,
    error,
    sortBy,
    setSortBy,
    search,
  };

  return (
    <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>
  );
}

export function useMovies() {
  const context = useContext(MoviesContext);
  if (!context) {
    throw new Error("useMovies must be used inside <MoviesProvider>");
  }
  return context;
}
