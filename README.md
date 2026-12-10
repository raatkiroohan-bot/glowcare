# GlowCare — Premium Skincare E-Commerce

A complete, production-shaped full-stack e-commerce website for a premium
skincare brand. React 18 + Vite + Tailwind CSS on the frontend, Node.js +
Express + MongoDB (Mongoose) on the backend. No authentication, no admin
dashboard — just a clean, working store: browse, search, filter, add to bag,
checkout (demo) and get a confirmed order.

> **Demo checkout:** no real payments are processed. The payment step is
> clearly labelled "Demo" in the UI.

## Features

- **Catalogue** — 12 real products across Cleanser, Moisturizer, Sunscreen,
  Serum and Toner, with images, ratings, MRP strike-through pricing, stock
  levels, ingredients and benefits.
- **Shop** — category filter chips, live search, price-range filter and
  sorting (price low→high / high→low, rating, newest), all wired to the API
  query parameters with a client-side fallback if the API is unreachable.
- **Product pages** — image gallery, rating, ingredients, benefits, skin
  type, stock, quantity selector, Add to Bag and Buy Now.
- **Cart** — persisted in `localStorage`, quantity controls, live totals,
  free-shipping progress (free over ₹999, otherwise ₹79).
- **Checkout** — validated delivery form (name, email, phone, address, city,
  state, pincode) with inline errors, demo payment method (COD / UPI / Card),
  server-verified order summary.
- **Order confirmation** — unique order ID (`GC-YYYYMMDD-XXXXXX`), items and
  totals fetched from the API.
- **Newsletter** — email validation + de-duplication on the server.
- **Graceful demo mode** — if MongoDB is not running, the backend serves the
  same 12 products and accepts orders from an in-memory store, so the whole
  site works with zero setup.

## Tech stack

| Layer    | Stack |
|----------|-------|
| Frontend | React 18, Vite, Tailwind CSS v3, React Router v6, lucide-react, Context API |
| Backend  | Node.js, Express, Mongoose, MongoDB, cors, dotenv, morgan |
| Styling  | Fraunces (display serif) + Inter (body), ivory / cream / sand / earthy palette |

## Project structure

```
glowcare/
├── README.md
├── .gitignore
├── backend/
│   ├── package.json            # scripts: start, dev, seed
│   ├── .env.example
│   ├── server.js               # Express entry point
│   ├── config/db.js            # Mongoose connect (returns false on failure)
│   ├── store.js                # In-memory fallback store (no MongoDB needed)
│   ├── data/products.js        # 12 seed products
│   ├── models/                 # Product, Order, Subscriber
│   ├── routes/                 # products, orders, newsletter
│   ├── services/orderService.js# Order creation + server-side pricing
│   ├── middleware/             # errorHandler, validate
│   └── seed/seed.js            # npm run seed
└── frontend/
    ├── package.json            # scripts: dev, build, preview
    ├── vite.config.js          # port 5173, /api proxy → :5000
    ├── tailwind.config.js      # ivory/cream/sand palette, Fraunces + Inter
    ├── postcss.config.js
    ├── index.html              # title + Google Fonts
    ├── .env.example
    └── src/
        ├── main.jsx, App.jsx   # Router: /, /shop, /product/:slug, /cart,
        │                       # /checkout, /order-success/:orderId
        ├── index.css           # Tailwind directives + small base styles
        ├── services/api.js     # fetch wrapper (products, orders, newsletter)
        ├── context/CartContext.jsx
        ├── data/fallbackProducts.js  # offline catalogue
        ├── components/         # Navbar, Footer, ProductCard, CategoryCard,
        │                       # TestimonialCard, Newsletter, Toast, SectionHeading
        └── pages/              # Home, Shop, ProductDetail, Cart,
                                # Checkout, OrderSuccess
```

## Setup

### Prerequisites

- Node.js 18+ and npm
- MongoDB (optional — the backend falls back to an in-memory store)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # edit MONGODB_URI if your MongoDB is elsewhere
npm run seed                # optional; only needed with a real MongoDB
npm run dev                 # or: npm start
```

The API runs on **http://localhost:5000**. Without MongoDB you will see
`MongoDB unavailable — running in in-memory demo mode.` — that is expected.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env        # optional; defaults to the /api proxy
npm run dev                 # http://localhost:5173
```

To build for production:

```bash
cd frontend
npm run build               # output in frontend/dist
npm run preview
```

## API documentation

Base URL: `http://localhost:5000/api`

### `GET /api/products`

List products with optional query parameters:

| Param       | Example            | Description |
|-------------|--------------------|-------------|
| `category`  | `?category=Serum` | Filter by category |
| `search`    | `?search=vitamin`  | Search name / description |
| `minPrice`  | `?minPrice=500`    | Minimum price (₹) |
| `maxPrice`  | `?maxPrice=900`    | Maximum price (₹) |
| `sort`      | `?sort=price-asc`  | `price-asc`, `price-desc`, `rating`, `newest` |
| `featured`  | `?featured=true`   | Featured products only |
| `bestSeller`| `?bestSeller=true` | Best sellers only |

Response: `{ "success": true, "count": 12, "products": [...] }`

### `GET /api/products/:slug`

Single product. Response: `{ "success": true, "product": {...} }`

### `POST /api/orders`

Create an order. **Prices are never trusted from the client** — the server
looks up each product's price from the database (or the in-memory store),
recalculates the subtotal, applies shipping (free over ₹999, else ₹79) and
returns the server-calculated totals.

```json
// Request — note: no total/price fields are accepted
{
  "customer": {
    "name": "Ananya Sharma",
    "email": "ananya@example.com",
    "phone": "9876543210",
    "address": "12 Rosewood Lane",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "items": [
    { "productId": "vitamin-c-radiance-serum", "quantity": 1 },
    { "productId": "hydra-barrier-moisturiser", "quantity": 2 }
  ]
}
```

```json
// Response (201)
{
  "success": true,
  "orderId": "GC-20261210-A1B2C3",
  "total": 2797,
  "subtotal": 2797,
  "shipping": 0,
  "currency": "INR",
  "items": [
    { "productId": "...", "name": "Vitamin C Radiance Serum", "price": 999, "quantity": 1 }
  ],
  "status": "confirmed",
  "createdAt": "2026-12-10T12:00:00.000Z"
}
```

### `GET /api/orders/:orderId`

Fetch a placed order. Response: `{ "success": true, "order": {...} }`

### `POST /api/newsletter`

Subscribe an email address (validated, de-duplicated).

```json
{ "email": "you@example.com" }
```

### `GET /api/health`

`{ "success": true, "status": "ok", "service": "glowcare-api" }`

## Seeding

With MongoDB running:

```bash
cd backend
npm run seed
```

This clears the `products` collection and inserts the 12 catalogue products.
Without MongoDB, the in-memory store already contains the same 12 products —
no seeding needed.

## Price integrity

`backend/services/orderService.js` is the single place orders are created.
It validates the customer and items, fetches each product's price from the
server's own catalogue, recomputes `subtotal`, `shipping` and `total`, and
ignores any `total` / `price` values sent by the client. To verify:

```bash
curl -X POST http://localhost:5000/api/orders \
  -H 'Content-Type: application/json' \
  -d '{"customer":{"name":"Test User","email":"test@example.com","phone":"9876543210","address":"1 Test St","city":"Mumbai","state":"Maharashtra","pincode":"400001"},"items":[{"productId":"vitamin-c-radiance-serum","quantity":1}],"total":1}'
```

The response total will be `1078` (₹999 + ₹79 shipping), **not** `1`.

## Marketing-integration note

This codebase contains **no tracking or analytics code** — no tag managers, analytics beacons, advertising trackers, or any
third-party tracking script.
That is deliberate: the store is clean and privacy-friendly by default.

When marketing tracking is wanted later, it can be added in one place
without touching order logic:

- **Order creation is isolated** in `backend/services/orderService.js`
  (called by `POST /api/orders`), and the order-success response already
  returns everything a purchase event needs: `orderId`, `total`,
  `currency: 'INR'`, and `items: [{ productId, name, price, quantity }]`,
  plus `status` and `createdAt`.
- The natural integration point is the frontend `OrderSuccess` page
  (`frontend/src/pages/OrderSuccess.jsx`): after the order is fetched,
  emit the purchase event there using the returned `order` object
  (`orderId`, `total`, `currency`, `items`).

Add the tracking snippet and event call at that point only — nothing in the
backend or cart needs to change.
