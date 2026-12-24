# Simplified Flix — FES Module 7 Final Project (React)

A React + Vite rebuild of the Module 5 Chapter 4 "Simplified Flix" movie search
take-home project, extended with React Router and a movie details page.

## Features

- Standard layout: navigation bar (logo + search), main content, and footer
- Live OMDb search (`?s=`) from the search bar; the home page loads "Avengers" by default
- Movie cards link to a details page (`/movie/:id`) that loads full details from OMDb (`?i=`)
- **Back** button on the details page returns to the search results that were showing
  (results are kept in shared React context, and the search term is kept in the URL as `?s=`)
- Sorting: Default, Title A–Z, Title Z–A, Year newest first, Year oldest first
- Skeleton loading states on the home grid and on the details page
- Graceful handling of `Poster: "N/A"`, broken poster images, and `Response: "False"`
- Responsive layout for desktop, tablet, and mobile
- `vercel.json` SPA rewrite so refreshing `/movie/:id` works on Vercel

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your OMDb API key. This copy already includes a `.env` file with the key,
   so it should work right away. If it doesn't (or you're starting from
   `.env.example`), copy `.env.example` to `.env` and paste your key
   (free key from https://www.omdbapi.com/apikey — it must be activated from the email OMDb sends):

   ```bash
   cp .env.example .env
   ```

   `.env`:

   ```
   VITE_OMDB_API_KEY=your_omdb_api_key_here
   ```

   (`.env.local` works too and takes priority over `.env`.)
   Vite only reads env files when the server starts, so restart `npm run dev` after editing it.
   `.env` and `.env.local` are ignored by git, so don't commit your key to a public repo.

3. Run locally:

   ```bash
   npm run dev
   ```

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serves the production build
npm run lint
```

## Deploy to Vercel

Import the project in Vercel (framework preset: Vite). Add an environment variable
`VITE_OMDB_API_KEY` with your OMDb key, then deploy. `vercel.json` sends every route
to `index.html` so client-side routes like `/movie/tt0848228` load correctly.

## Project structure

```
src/
  App.jsx                  route map (/, /movie/:id, fallback)
  main.jsx                 app entry with BrowserRouter
  api/omdb.js              axios calls to OMDb (search s= and details i=)
  context/MoviesContext.jsx shared search results, query, loading, error, sort
  components/
    Layout.jsx             Nav + <Outlet /> + Footer, wraps MoviesProvider
    Nav.jsx                logo + search bar (runs the OMDb search)
    MovieCard.jsx          movie card linking to /movie/:id (+ skeleton card)
    Footer.jsx
    ScrollToTop.jsx
  pages/
    Home.jsx               sort controls + movie grid + skeleton/empty/error states
    MovieDetails.jsx       details page via useParams, skeleton, Back button
    NotFound.jsx           fallback route
  utils/sortMovies.js      sorting helpers
  index.css                FES Simplified Flix styles + details page styles
public/assets/             logo and background image
```
