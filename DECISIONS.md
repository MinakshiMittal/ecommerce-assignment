# DECISIONS.md

This file contains the main design decisions I made while building this Ecommerce Discount System API.

---

## Decision: Use In-Memory Storage Instead of a Database

**Context:**  
The assignment clearly mentioned that a database is not required and an in-memory store is fine.

**Options Considered:**

- Use MongoDB / PostgreSQL
- Use in-memory storage (Maps/arrays)

**Choice:**  
In-memory storage using Maps and arrays.

**Why:**

- Keeps the setup very simple (no DB installation needed).
- Makes the project easier to run and review.
- Works perfectly for the scope of this assignment.
- Makes unit testing easier since data is reset easily.

---

## Decision: Use `Map` for Storing Products, Carts and Discount Codes

**Context:**  
I needed to store carts, products and discount codes by ID, and access them quickly.

**Options Considered:**

- Use arrays and search using `.find()`
- Use a `Map` with ID as the key

**Choice:**  
Use `Map<string, ...>`.

**Why:**

- Fast lookups (no need to loop through arrays).
- Cleaner and simpler code.
- Makes updates easier (like updating cart items or checking discount codes).

---

## Decision: Keep Controllers Thin and Move Logic into Services

**Context:**  
If controllers contain too much logic, the code becomes messy and difficult to test.

**Options Considered:**

- Write business logic directly inside controllers
- Create service files and keep controllers only for request/response handling

**Choice:**  
Use services like `cartService`, `checkoutService`, `discountService`, etc.

**Why:**

- Controllers stay clean and easy to read.
- Business logic stays in one place.
- Unit tests become easier because I can test services without calling API endpoints.

---

## Decision: Generate Reward Discount Code After Successful Checkout

**Context:**  
The assignment says every nth order should generate a coupon code for x% discount.

**Options Considered:**

- Generate discount code using a separate scheduled job
- Generate discount code immediately after checkout completes

**Choice:**  
Checkout triggers reward eligibility, but admin API can also generate code.

**Why:**

- Makes the reward instant and deterministic.
- Keeps logic simple.
- Avoids unnecessary complexity like background jobs.

---

## Decision: Store All Orders in Memory for Admin Stats

**Context:**  
Admin API needs data like revenue, total items purchased, total discount given, etc.

**Options Considered:**

- Store only the latest order
- Store full order history

**Choice:**  
Store all orders.

**Why:**

- Admin stats require access to all orders.
- Makes it easy to calculate revenue and total discount.
- Works well for an in-memory assignment project.

---

## Decision: Unit Test Services Instead of Route-Level Testing

**Context:**  
The assignment required unit tests for core business logic.

**Options Considered:**

- Test API routes using tools like Supertest
- Test services directly using Jest

**Choice:**  
Test service-level logic using Jest.

**Why:**

- Most important logic is in services (checkout, discount validation, cart totals).
- Service tests run faster and are more focused.
- Route testing would mostly test Express wiring instead of actual logic.

---
