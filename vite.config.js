import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Base path (the URL folder the built site is served from):
// - Local dev server (npm run dev): always "/"
// - Vercel / local build: "/" (nothing sets a base)
// - GitHub Actions: "/<repo-name>/" because GitHub sets GITHUB_REPOSITORY
//   ("owner/repo"), or whatever VITE_BASE_PATH is set to
//   (the deploy workflow passes VITE_BASE_PATH=/<repo-name>/).
// - npm run preview: same base the build used, so a GitHub Pages style
//   build can be previewed under /<repo-name>/ locally.
function normalizeBase(base) {
  let b = base.trim()
  if (!b.startsWith('/')) b = '/' + b
  if (!b.endsWith('/')) b = b + '/'
  return b
}

function resolveBuildBase(env) {
  if (env.VITE_BASE_PATH) return normalizeBase(env.VITE_BASE_PATH)
  if (env.GITHUB_REPOSITORY && env.GITHUB_REPOSITORY.includes('/')) {
    return normalizeBase('/' + env.GITHUB_REPOSITORY.split('/')[1] + '/')
  }
  return '/'
}

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => {
  const base = command === 'serve' && !isPreview ? '/' : resolveBuildBase(process.env)
  return {
    plugins: [react()],
    base,
  }
})
