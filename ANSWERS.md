# ANSWERS

## 1.

For a production system, I would replace the in-memory array with a database such as PostgreSQL or MySQL. I would introduce a repository layer using an ORM like TypeORM or Prisma to separate business logic from data access. This would support thousands of orders, persistence, indexing, transactions, and concurrent users.

## 2.

Returning either an Order or an error object makes the API response inconsistent. In a real-world API, I would return proper HTTP status codes such as 404 Not Found and use NestJS exceptions like NotFoundException. This provides predictable API behavior and better client-side error handling.

## 3.

For a larger dashboard, I would move API calls into a dedicated service layer and use a state management solution such as React Query. Components would focus on presentation while data fetching, caching, pagination, and filtering would be handled separately for maintainability.

## 4.

The current model is missing fields such as order status, payment status, pickup date, delivery date, garment quantity, garment type, pricing, customer contact details, and special instructions. Real laundry operations also require tracking workflow history and audit information.

## 5.

AI-generated code may contain bugs, security issues, inefficient logic, and incorrect assumptions. Before production release, I would perform code reviews, testing, API validation, debugging, performance checks, and security reviews to ensure reliability.

## 6.

For near real-time updates, I would use WebSockets with NestJS Gateway support. When garment statuses change, the server would push updates to connected clients instantly. This reduces polling but introduces additional infrastructure and connection management complexity.

