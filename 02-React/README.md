# React — Days 1–11 Solutions

This is a Vite + React learning app implementing the practical themes from the supplied Days 1–11 workbook. The main application keeps shared routing and layout, while each practical lesson also has its own standalone JSX module under `src/days/`.

## Run locally
```bash
cd 02-React
npm install
npm run dev
npm run build
npm run preview
```

## Day-by-day implementation map

| Day | Workbook topic | Where it is implemented |
|---|---|---|
| 1 | React fundamentals, JSX, components and props | `src/App.jsx`: `ProfileCard`, `Home`, JSX-based component composition |
| 2 | State, events and effects | `CounterLab`: functional state updates, controlled input, document title, interval cleanup |
| 3 | Conditional and list rendering | `RenderLab`: conditional visibility, filters, stable keys and empty state |
| 4 | Forms and validation | `ContactForm`: controlled fields, field errors, email validation and submit feedback |
| 5 | Lifting state and browser storage | `TaskManager`: immutable task updates and localStorage persistence |
| 6 | API fetching | `ApiLab` + `src/hooks.js`: loading/error/empty states, response.ok, abort cleanup and retry |
| 7 | React Router | `Layout`, `Catalogue`, `ItemDetails`, `NotFound`: nested layout, NavLink, params, URL search state and back navigation |
| 8 | TailwindCSS and responsive styling | Tailwind CSS 4 is configured in Vite; `src/styles.css` adds responsive design tokens and mobile breakpoints |
| 9 | Search, sort and pagination | `Catalogue`: query-string state, category filter, sorting, page bounds and empty results |
| 10 | Context and useReducer | `CartProvider` + `cartReducer`: shared cart, add/remove/quantity/clear and persistence |
| 11 | Custom hooks and performance | `usePrevious`, `useWindowWidth`, `useFetch`; memoized 500-row filtering with `memo`, `useMemo` and `useCallback` |

## Routes

| Route | Purpose |
|---|---|
| `/` | Learning overview |
| `/labs` | Days 1–6 and 11 interactive labs |
| `/api-lab` | GitHub API search |
| `/catalogue?search=&category=&sort=&page=` | Searchable, sortable, paginated catalogue |
| `/items/:id` | Product details |
| `/cart` | Context/reducer cart |
| `/contact` | Contact page |
| unknown route | 404 page |

## Notes and verification
- Internal navigation uses React Router links; the layout renders nested pages through `Outlet`.
- The catalogue uses query parameters so search/filter/sort/page state survives refresh and can be shared.
- Fetching checks `response.ok`, handles errors, and aborts stale requests on cleanup.
- localStorage is demo persistence only. A production application needs server-side validation and durable storage.
- Day 11's profiler task requires capturing before/after React DevTools Profiler traces on a real browser/device. The code includes a memoized list example, but no profiler measurements or screenshots are fabricated here.
- The API lab needs internet access and may be rate-limited by GitHub.
- Tailwind CSS 4 is available through the Vite plugin and stylesheet import; the responsive visual system also uses authored CSS so the examples remain readable and dependency-light.


## Separate day-wise files

Each React lesson has a dedicated file:

| Day | File |
|---|---|
| 1 | `src/days/Day01.jsx` |
| 2 | `src/days/Day02.jsx` |
| 3 | `src/days/Day03.jsx` |
| 4 | `src/days/Day04.jsx` |
| 5 | `src/days/Day05.jsx` |
| 6 | `src/days/Day06.jsx` |
| 7 | `src/days/Day07.jsx` |
| 8 | `src/days/Day08.jsx` |
| 9 | `src/days/Day09.jsx` |
| 10 | `src/days/Day10.jsx` |
| 11 | `src/days/Day11.jsx` |

Open the **Day-wise files** link in the app navigation (or visit `/day-wise`) to view the lessons together. `src/App.jsx` remains the shared application shell and route configuration.
