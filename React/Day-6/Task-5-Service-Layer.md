# Day 6 — Service layer refactor

The API service implementation for the User Directory task should be split into `services/apiClient.js` and `services/userService.js`. Keep `VITE_API_URL` in `.env` and pass the AbortSignal through the service call.

`services/apiClient.js`

```js
const BASE_URL = import.meta.env.VITE_API_URL;
export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
```

`services/userService.js`

```js
import { request } from "./apiClient";
export const getUsers = (limit = 10, signal) =>
  request(`/users?limit=${limit}`, { signal });
```

The UI component calls `getUsers()` and handles loading, empty and error states; it does not call `fetch()` directly.