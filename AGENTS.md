# Project rules

- Stack: TanStack Start (file routes in `src/routes/`, root shell in `src/routes/__root.tsx`). Why: migrated from the Vite + React Router SPA so a mobile app can be added to this project.
- Page components stay in `src/pages/` and are mounted by thin route files; routing calls go through `src/lib/router-compat.tsx`. Why: keeps the migrated pages unchanged.
