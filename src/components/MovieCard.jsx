import { useState } from "react";
import { Link } from "react-router-dom";

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

export function MovieCardSkeleton() {
  return (
    <div className="movie-card movie-card--skeleton" aria-hidden="true">
      <div className="movie-card__img--skeleton"></div>
      <div className="movie-card__title--skeleton"></div>
      <div className="movie-card__year--skeleton"></div>
    </div>
  );
}

export default function MovieCard({ movie }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !posterFailed;

  return (
    <div className="movie-card">
      <Link
        to={`/movie/${movie.imdbID}`}
        className="movie-card__link"
        aria-label={`View details for ${movie.Title}`}
      >
        {hasPoster ? (
          <img
            className="movie-card__img"
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            loading="lazy"
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <div className="movie-card__poster-placeholder">
            Movie Poster
            <br />
            Not Available
          </div>
        )}
        <h2 className="movie-card__title">{movie.Title}</h2>
        <p className="movie-card__year">{movie.Year}</p>
        {movie.Type && (
          <p className="movie-card__year movie-card__type">
            {capitalize(movie.Type)}
          </p>
        )}
      </Link>
    </div>
  );
}
