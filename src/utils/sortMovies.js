// Sorting reorders the results already shown (no re-fetch).
function getYear(movie) {
  // OMDb years can be ranges like "2012-2019" or "N/A"; use the first year.
  const year = parseInt(movie.Year, 10);
  return Number.isNaN(year) ? 0 : year;
}

export function sortMovies(movies, sortBy) {
  const sorted = [...movies];
  switch (sortBy) {
    case "a-z":
      sorted.sort((a, b) => a.Title.localeCompare(b.Title));
      break;
    case "z-a":
      sorted.sort((a, b) => b.Title.localeCompare(a.Title));
      break;
    case "newest":
      sorted.sort((a, b) => getYear(b) - getYear(a));
      break;
    case "oldest":
      sorted.sort((a, b) => getYear(a) - getYear(b));
      break;
    default:
      // "default": keep the order OMDb returned.
      break;
  }
  return sorted;
}
