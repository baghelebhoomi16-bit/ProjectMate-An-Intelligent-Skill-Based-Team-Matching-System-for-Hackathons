# ProjectMate — System Architecture

## 1. Architectural Style
A **layered, modular monolith** with a decoupled Single Page Application (SPA) client and backend Express + Socket.io service layer.
Business logic is partitioned into domain models and a pure, database-agnostic Matching Module.

```mermaid
flowchart LR
  subgraph Client["Browser — React SPA (Vite)"]
    UI[Pages & Components<br/>Tailwind + Lucide UI]
    RQ[TanStack Query<br/>server-state cache]
    ZS[Zustand<br/>auth + notifications]
    SC[socket.io-client]
    UI --> RQ
    UI --> ZS
    UI --> SC
  end

  subgraph Server["Node.js — Express + Socket.io"]
    MW[Middleware<br/>helmet · cors · rateLimit · authenticate · validate]
    RT[Routes → Controllers]
    SV[Services<br/>Auth · Profile · Project · Match · Request · Chat · Team · History]
    ME[[Matching Engine<br/>GapAnalyzer · Strategies · Eligibility]]
    RP[Repositories<br/>Prisma]
    WS[Socket Gateway<br/>socketAuth · chat · presence]
    MW --> RT --> SV
    SV --> ME
    SV --> RP
    WS --> SV
  end

  DB[(PostgreSQL 16)]
  RQ -- "REST /api/v1 (JSON, cookie+Bearer)" --> MW
  SC -- "WebSocket (JWT handshake)" --> WS
  RP -- "Prisma Client (SQL)" --> DB
```

## 2. Layer Responsibilities & Rules
| Layer | May call | Must not |
|---|---|---|
| **Routes** | Middleware, controllers | Contain business logic |
| **Controllers** | Services, validators' parsed output | Touch Prisma directly, contain business rules |
| **Services** | Repositories, matching module, other services | Know about `req`/`res` or sockets |
| **Matching module** | Only `domain/*` | Import Prisma, Express, or do I/O |
| **Repositories** | Prisma Client | Contain business rules; return clean DTOs |
| **Socket handlers** | Services | Bypass services to touch the DB |
| **Domain** | Nothing outward | Depend on frameworks |
