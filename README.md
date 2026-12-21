# TaskFlow web app

The frontend for the TaskFlow todo app. Register or sign in, then add, edit, finish, search and filter your tasks. It works on phones, tablets and desktops.

It needs the API in [`../todo-be`](../todo-be/README.md) to be running.

## Built with

React 19, TypeScript, Vite 8, MUI 9 and Tailwind CSS 4, Redux Toolkit, React Router 7, React Hook Form with Zod, Axios and react-toastify.

## Requirements

Node.js 20.19+, 22.13+ or 24+.

## Setup

```sh
npm install
cp .env.example .env
```

Set the API address in `.env`:

```dotenv
VITE_API_URL=http://localhost:3000
```

Then start the app and open `http://localhost:5173`:

```sh
npm run dev
```

The API only accepts requests from addresses listed in its `FRONT_END_URL`, so that list must include `http://localhost:5173`, with no trailing slash. Otherwise the browser reports a CORS error.

Restart the dev server after editing `.env`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type-checks and builds into `dist/` |
| `npm run preview` | Serves the built app at `http://localhost:4173` (add this address to the API's `FRONT_END_URL`) |
| `npm run lint` | Runs ESLint |

## Testing on a phone

The dev server is visible to your local network. With the phone on the same network, and using your computer's IP address in place of `192.168.1.20`:

1. Set `VITE_API_URL=http://192.168.1.20:3000`.
2. Add `http://192.168.1.20:5173` to the API's `FRONT_END_URL`.
3. Restart both servers and open `http://192.168.1.20:5173` on the phone.

Because the dev server is visible to the network, run it only on networks you trust.

## Pages

| Path | Page | Who can open it |
| --- | --- | --- |
| `/login` | Sign in | Signed out |
| `/register` | Create an account | Signed out |
| `/todos` | Task list | Signed in |

Any other path leads to `/todos`, or to `/login` when signed out.

## How sign-in works

- Register and log in return a user and a token, which are kept in `localStorage`. Only `src/utils/authStorage.ts` reads or writes them, so a later move to cookies starts there.
- `src/utils/axiosInstance.ts` adds `Authorization: Bearer <token>` to each request.
- A `401` from any request outside `/auth/` removes the stored login and returns to `/login`.
- Reloading the page keeps you signed in.

## Forms and errors

- Form rules are Zod schemas in `src/utils/authValidation.ts` and `src/utils/todoValidation.ts`. Their messages appear under the field.
- Errors from the API appear as toast messages. `getApiErrorMessage` reads the `message` from the response.

## Project structure

```text
src/
├── components/   # Shared UI: form fields, sign-in layout, toasts, search, loading skeleton
├── context/      # AuthProvider: current user, login, logout
├── hooks/        # useAuth, useDebounce
├── layout/       # Header and page shell
├── pages/        # Login, Register, Todos
├── routes/       # Route list and signed-in / signed-out guards
├── services/     # Register and login requests
├── store/        # Redux store; the todo slice makes the todo requests
├── types/
├── utils/        # Axios setup, stored login, validation, route paths
├── index.css     # Tailwind theme and custom styles
├── theme.ts      # MUI theme
└── main.tsx      # Entry point
```

`@/` in an import means `src/`.

Colors and the font are set in two places, `src/index.css` for Tailwind and `src/theme.ts` for MUI. Change both together.

## Adding a page

1. Create the component in `src/pages/`.
2. Add its path to `ROUTES` in `src/utils/constants.ts`.
3. Add it to `src/routes/routeConfig.tsx`. Pages listed there require sign-in.

## Deploying

Run `npm run build` and serve `dist/`. `VITE_API_URL` is fixed at build time, so set it before building. Configure the host to return `index.html` for every path, or reloading `/todos` shows "not found".

## Not included yet

- **Dashboard.** It is switched off. Its files (`src/pages/Dashboard/`, `src/components/StatCard/`, `src/components/common/Charts/`) are still there, but need restyling before use: they rely on a `glass-card` class that no longer exists.
- **Automated tests.**
