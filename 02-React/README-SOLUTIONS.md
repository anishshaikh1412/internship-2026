# Workbook checklist — React Days 1–11

- [x] Day 1: JSX, component composition, props via ProfileCard.
- [x] Day 2: counter, non-negative decrement, step control, controlled name input, character count, toggle, document title effect, interval cleanup.
- [x] Day 3: conditional rendering, list mapping with stable keys, filter and empty state.
- [x] Day 4: controlled contact form, validation errors, valid-submit feedback, accessible labels.
- [x] Day 5: task manager, immutable add/toggle/delete, localStorage restore/save.
- [x] Day 6: API search after submit, loading/error/empty/success states, response validation, abort cleanup and retry.
- [x] Day 7: nested layout with Outlet, NavLink active state, product route params, 404, navigate(-1).
- [x] Day 8: Tailwind CSS 4 build integration plus responsive mobile-first styling.
- [x] Day 9: URL-backed search/category filter/sort/pagination with empty state.
- [x] Day 10: Context + useReducer cart with immutable actions and persisted state.
- [x] Day 11: usePrevious, useWindowWidth, useFetch with skip/transform/refetch, memoized rows and stable callbacks.

Manual-only evidence: run the app and capture the Day 11 React DevTools Profiler comparison locally. Performance timings depend on browser, hardware and production/dev mode; they are deliberately not claimed in this repository.


## Separate source files

The day-wise React modules are in `src/days/Day01.jsx` through `src/days/Day11.jsx`. The app exposes them at `/day-wise`; shared routing and app layout remain in `src/App.jsx`.
