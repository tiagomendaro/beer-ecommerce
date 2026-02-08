# Frontend

React app built with Vite. Make sure the backend is running first (see backend/README).

## Setup

```
npm install
npm run dev
```

Opens on http://localhost:5173

## Routes

- `/products` — product listing page
- `/product/:id-:brand` — product detail page (polls stock/price every 5s)

The Vite dev server proxies `/api` requests to the backend on port 4000.
