# Advanced RTK Query Blog

A React blog application demonstrating state management and data fetching directly with Redux Toolkit (RTK Query).

## Tech Stack
- **React** + **Vite**
- **Redux Toolkit** & **RTK Query**
- **React Router DOM**
- **JSON Server** (Mock Backend)
- **date-fns**

## Key Techniques
- **Automated Caching & Invalidation**: Smart request deduplication and background data fetching utilizing `providesTags` and `invalidatesTags`.
- **Optimistic Updates**: Instant UI feedback without waiting for server responses (e.g., when sending post reactions) via the `onQueryStarted` lifecycle.
- **Normalized State Management**: Uses Redux `createEntityAdapter` to store relational data efficiently and prevent redundant rendering loops.
- **Response Transformation**: Intercepting and mutating API responses globally using `transformResponse` to format dates and append missing objects.
- **Custom Memoized Selectors**: Computing highly optimized derived values dynamically via `createSelector` logic.
- **Hybrid Redux Architecture**: Proves that traditional Redux setups (like `createAsyncThunk` slices) can seamlessly coexist alongside modern RTK Query.

## Folder Structure
Organized using a **feature-based** architecture:
```text
/
├── data/              # Mock JSON database (`db.json`)
└── src/
    ├── app/               # Global store (store.js)
    ├── components/        # Global components (Header, Layout)
    ├── features/          # Feature domains
    │   ├── api/           # Base API slice (`apiSlice.js`)
    │   ├── posts/         # Posts feature & RTK Query endpoints
    │   └── users/         # Users feature & Async Thunks
    ├── axios/             # Custom Axios config
    ├── App.jsx            # App routing
    └── main.jsx           # Entry point & Provider
```

## How to Run

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the App & Backend Database**
   ```bash
   npm run dev
   ```
   *This single command starts both the Vite frontend (`localhost:5173`) and the JSON Server backend (`localhost:3500`) concurrently.*
