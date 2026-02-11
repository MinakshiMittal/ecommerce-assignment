# E-Commerce Discount System API

A TypeScript/Express.js backend API for an e-commerce store with cart management, checkout, and automated discount/coupon system.

## Features

- **Shopping Cart**: Add items to cart, manage user carts
- **Checkout System**: Process orders with optional discount code validation
- **Discount Management**: Automatic coupon generation every Nth order (configurable)
- **Admin APIs**: Generate discount codes and view system metrics
- **Unit Tests**: Comprehensive test coverage for business logic
- **Type-Safe**: Built with TypeScript

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Storage**: In-memory (Maps/Arrays)
- **Testing**: Jest with Supertest
- **Development**: ts-node-dev (with hot reload)

## Quick Start

### Prerequisites

- Node.js v18+
- npm v9+

### Installation & Run

```bash
# Install dependencies
npm install

# Development mode (with hot reload)
npm run dev

# Run tests
npm test
```

Server runs on `http://localhost:3000`

## API Endpoints

### Products

- `GET /api/products` - Get all products

### Cart

- `POST /api/cart/add` - Add item to cart
  - Body: `{ userId, productId, quantity }`
- `GET /api/cart/:userId` - Get user's cart

### Checkout

- `POST /api/checkout` - Checkout and place order
  - Body: `{ userId, discountCode? }`

### Admin

- `POST /api/admin/generate-discount` - Generate discount coupon for eligible user
  - Body: `{ userId }`
- `GET /api/admin/metrics` - Get system metrics (orders, revenue, discounts)

## Testing

```bash
npm test
```

Tests cover:

- Cart operations
- Checkout with discount application
- Discount code generation logic

## Postman Collection

Import `ecommerce-api.postman_collection.json` in Postman to test all endpoints.

## Project Structure

```
src/
├── controllers/     # Route handlers
├── routes/          # API routes
├── services/        # Business logic
├── store/           # In-memory data stores
├── types/           # TypeScript types
└── tests/           # Unit tests
```

## Design Decisions

See [DECISIONS.md](DECISIONS.md) for design rationale on:

- Architecture choices
- Data storage strategy
- Discount system design
- Code organization

## Notes

- In-memory storage: Data persists only during server session
- No database required
