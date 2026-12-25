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

## Deploy to GitHub Pages

GitHub Pages can't run a Vite dev server, and a Vite app has to be **built**
(`npm run build`) before a browser can run it. If Pages is set to "Deploy from a
branch", it publishes the raw source `index.html`, which loads `/src/main.jsx`;
that file 404s (and browsers can't run JSX anyway), so the site is a blank white
page. The included workflow `.github/workflows/deploy.yml` builds the app and
publishes the `dist/` output instead.

1. Push the project (including the hidden `.github` folder) to the `main` branch.
2. In the repo, open **Settings → Pages → Build and deployment → Source** and
   choose **GitHub Actions**.
3. Add your OMDb key: **Settings → Secrets and variables → Actions → New repository
   secret**, name `VITE_OMDB_API_KEY`, value = your OMDb API key. (`.env` is
   gitignored, so GitHub doesn't have the key unless you add this secret.)
4. Push to `main` (or open the **Actions** tab → **Deploy to GitHub Pages** →
   **Run workflow**). When it finishes, the site is at
   `https://<username>.github.io/<repo-name>/`.

How it works:
- `vite.config.js` sets the base path to `/<repo-name>/` automatically in GitHub
  Actions (from `GITHUB_REPOSITORY`, or `VITE_BASE_PATH` set by the workflow), so
  JS, CSS, the logo, background, and favicon load from the repo subfolder.
- `BrowserRouter` uses `basename={import.meta.env.BASE_URL}`, so routes like
  `/movie/:id` work under `/<repo-name>/`.
- The workflow copies `dist/index.html` to `dist/404.html`, so opening or
  refreshing a details link directly still loads the app.
- If the key secret is missing, the page still loads but shows a message saying
  the OMDb API key is missing.

## Deploy to Vercel

Import the project in Vercel (framework preset: Vite). Add an environment variable
`VITE_OMDB_API_KEY` with your OMDb key (Project → Settings → Environment Variables),
then deploy. No base path setup is needed: Vercel serves the site from `/`.
`vercel.json` sends every route to `index.html` so client-side routes like
`/movie/tt0848228` load correctly.

If you add or change the `VITE_OMDB_API_KEY` variable later, redeploy so the new
build picks it up.

## Project structure

```
.github/workflows/deploy.yml  builds and publishes dist/ to GitHub Pages
src/
  App.jsx                  BrowserRouter (basename) + route map (/, /movie/:id, fallback)
  main.jsx                 app entry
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
