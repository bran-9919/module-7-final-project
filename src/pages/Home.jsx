import { useMovies } from "../context/MoviesContext.jsx";
import MovieCard, { MovieCardSkeleton } from "../components/MovieCard.jsx";
import { sortMovies } from "../utils/sortMovies.js";

const SKELETON_COUNT = 10;

export default function Home() {
  const { query, movies, totalResults, loading, error, sortBy, setSortBy } =
    useMovies();

  const sortedMovies = sortMovies(movies, sortBy);

  let resultsInfo;
  if (loading) {
    resultsInfo = (
      <>
        <span>Searching: </span>
        {query}
      </>
    );
  } else if (movies.length) {
    resultsInfo = (
      <>
        <span>Showing: </span>
        {`${query} (${movies.length} of ${totalResults} result${
          totalResults === 1 ? "" : "s"
        })`}
      </>
    );
  } else if (query) {
    resultsInfo = (
      <>
        <span>Showing: </span>
        {query}
      </>
    );
  } else {
    resultsInfo = "Search for a movie to get started.";
  }

  return (
    <>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo" aria-live="polite">
          {resultsInfo}
        </p>
        <div className="sort__container">
          <label htmlFor="sortSelect">Sort:</label>
          <select
            id="sortSelect"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">Title (A&ndash;Z)</option>
            <option value="z-a">Title (Z&ndash;A)</option>
            <option value="newest">Year (Newest First)</option>
            <option value="oldest">Year (Oldest First)</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid" aria-busy={loading}>
        {loading ? (
          Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <MovieCardSkeleton key={index} />
          ))
        ) : error ? (
          <p className="movies-grid__message">{error}</p>
        ) : sortedMovies.length ? (
          sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        ) : (
          <p className="movies-grid__message">Search for a movie to get started.</p>
        )}
      </div>
    </>
  );
}
