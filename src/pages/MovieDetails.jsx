import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieById } from "../api/omdb.js";
import { useMovies } from "../context/MoviesContext.jsx";

function BackButton() {
  const { query } = useMovies();
  // Go back to the results that were showing. The results themselves are kept
  // in MoviesContext (Layout stays mounted), and the ?s= keeps the URL in sync.
  const backTo = query ? `/?s=${encodeURIComponent(query)}` : "/";
  return (
    <div className="movie-details__back">
      <Link to={backTo} className="movie-details__back-link">
        &larr; Back
      </Link>
    </div>
  );
}

function MovieDetailsSkeleton() {
  return (
    <div className="movie-details__container" aria-busy="true">
      <BackButton />
      <div className="movie-details__content">
        <div className="movie-details__poster--wrapper">
          <div className="movie-details__poster--skeleton"></div>
          <div className="movie-details__info--skeleton">
            <div className="movie-details__title--skeleton"></div>
            <div className="movie-details__info-line--skeleton"></div>
            <div className="movie-details__info-line--skeleton"></div>
            <div className="movie-details__info-line--skeleton"></div>
          </div>
        </div>
        <div className="movie-details__text--wrapper">
          {[1, 2, 2, 3, 1, 2].map((lines, index) => (
            <div className="movie-details__detail--skeleton" key={index}>
              <div className="movie-details__detail-title--skeleton"></div>
              {Array.from({ length: lines }, (_, line) => (
                <div className="movie-details__detail-text--skeleton" key={line}></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Detail({ title, value }) {
  return (
    <div className="movie-details__detail">
      <h3>{title}</h3>
      <p>{value && value !== "N/A" ? value : "N/A"}</p>
    </div>
  );
}

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setMovie(null);
    setPosterFailed(false);

    getMovieById(id)
      .then((data) => {
        if (cancelled) return;
        if (!data || data.Response === "False") {
          setError(
            data && /not found|incorrect imdb id|error getting data/i.test(data.Error || "")
              ? "Movie not found."
              : (data && data.Error) || "Movie not found."
          );
          return;
        }
        setMovie(data);
        document.title = `${data.Title} | Simplified Flix`;
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setError(
          err.userMessage ||
            "Couldn't load this movie. Please check your connection and try again."
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      document.title = "Simplified Flix";
    };
  }, [id]);

  if (loading) return <MovieDetailsSkeleton />;

  if (error || !movie) {
    return (
      <div className="movie-details__container">
        <BackButton />
        <p className="movie-details__message">{error || "Movie not found."}</p>
      </div>
    );
  }

  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !posterFailed;

  return (
    <div className="movie-details__container">
      <BackButton />
      <div className="movie-details__content">
        <div className="movie-details__poster--wrapper">
          {hasPoster ? (
            <img
              src={movie.Poster}
              alt={`${movie.Title} poster`}
              className="movie-details__poster"
              onError={() => setPosterFailed(true)}
            />
          ) : (
            <div className="movie-details__poster-placeholder">
              Movie Poster
              <br />
              Not Available
            </div>
          )}
          <div className="movie-details__info">
            <h1 className="movie-details__title">{movie.Title}</h1>
            <p className="movie-details__year">
              <strong>Year:</strong> {movie.Year}
            </p>
            <p className="movie-details__rating">
              <strong>Rating:</strong>{" "}
              {movie.imdbRating && movie.imdbRating !== "N/A"
                ? `${movie.imdbRating}/10`
                : "N/A"}
              {movie.Rated && movie.Rated !== "N/A" ? ` (${movie.Rated})` : ""}
            </p>
            <p className="movie-details__released">
              <strong>Released:</strong> {movie.Released}
            </p>
            <p className="movie-details__released">
              <strong>Runtime:</strong> {movie.Runtime}
            </p>
          </div>
        </div>
        <div className="movie-details__text--wrapper">
          <Detail title="Genre" value={movie.Genre} />
          <Detail title="Director" value={movie.Director} />
          <Detail title="Writer" value={movie.Writer} />
          <Detail title="Actors" value={movie.Actors} />
          <Detail title="Plot" value={movie.Plot} />
          <Detail title="Language" value={movie.Language} />
          <Detail title="Awards" value={movie.Awards} />
        </div>
      </div>
    </div>
  );
}
