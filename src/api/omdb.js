import axios from "axios";

// The OMDb key comes from the VITE_OMDB_API_KEY environment variable.
// Locally it lives in .env.local (see .env.example and README.md).
// On Vercel, add VITE_OMDB_API_KEY under Project Settings -> Environment Variables.
const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const OMDB_URL = "https://www.omdbapi.com/";

export const DEFAULT_QUERY = "Avengers";

export function hasApiKey() {
  return Boolean(OMDB_API_KEY);
}

// OMDb answers a missing/invalid/unactivated key with HTTP 401 and a JSON body
// ({ Response: "False", Error: "Invalid API key!" }), so read the body either way.
async function omdbGet(params) {
  if (!OMDB_API_KEY) {
    const error = new Error("Missing OMDb API key");
    error.userMessage =
      "OMDb API key is missing. Add VITE_OMDB_API_KEY to a .env.local file and restart the dev server (see README.md).";
    throw error;
  }
  try {
    const response = await axios.get(OMDB_URL, {
      params: { apikey: OMDB_API_KEY, ...params },
    });
    return response.data;
  } catch (err) {
    const data = err.response && err.response.data;
    if (data && data.Response === "False") return data;
    const error = new Error("OMDb request failed");
    error.userMessage =
      "Couldn't load movies. Please check your connection and try again.";
    throw error;
  }
}

// Search mode: https://www.omdbapi.com/?apikey=KEY&s=SEARCH_TERM
export function searchMovies(query) {
  return omdbGet({ s: query });
}

// Lookup mode: https://www.omdbapi.com/?apikey=KEY&i=IMDB_ID&plot=full
export function getMovieById(id) {
  return omdbGet({ i: id, plot: "full" });
}
