# `server/` — Implementation Notes

- Layered architecture following domain-driven design principles.
- Decoupled pure Matching Engine with polymorphic Scoring Strategies.
- Repositories encapsulate all Prisma operations.
- Services handle business rules, transactions, and event creation.
- Sockets delegate entirely to the Service layer for state mutations.
