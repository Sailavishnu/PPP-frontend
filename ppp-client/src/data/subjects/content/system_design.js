export const SYSTEM_DESIGN_CONTENT = {

  // ============================================================
  // 1. FUNDAMENTALS
  // ============================================================
  sd_fundamentals: {
    title: 'System Design Fundamentals',
    why: 'Every system design interview begins with clarifying requirements and understanding constraints. These fundamentals — scalability, availability, reliability, latency — are the vocabulary of the interview. You must define and contrast each clearly.',
    concepts: [
      {
        name: 'What is System Design?',
        body: `System design is the process of defining the architecture, components, modules, interfaces, and data flow of a system to satisfy specified requirements.

In an interview context, you're asked: "Design YouTube" or "Design WhatsApp" — meaning:
  How would you architect this at scale?
  What databases, caches, queues, services would you use?
  How would it handle millions of users?

System design sits at the intersection of:
  Software architecture (how components are organized)
  Distributed systems (how multiple machines coordinate)
  Database design (how data is stored and accessed)
  Networking (how data moves)
  Operations (how systems are monitored and maintained)

A good system design:
  Meets functional requirements (does what it's supposed to do)
  Meets non-functional requirements (fast, available, scalable, secure)
  Is maintainable and can evolve as requirements change
  Uses well-understood patterns that a team can reason about

The System Design Interview process:
  Step 1: Clarify requirements — ask questions, define scope.
  Step 2: Estimate scale — how many users, requests/sec, data size?
  Step 3: Define APIs — what does the system expose?
  Step 4: Design data model — what entities, what storage?
  Step 5: High-level design — draw boxes and arrows.
  Step 6: Deep dive — pick 2-3 components to explain in detail.
  Step 7: Identify and address bottlenecks.`,
        ascii: `System Design Interview Framework:

  [Clarify Requirements]
          ↓
  [Estimate Scale: 1M users? 100M? Read-heavy? Write-heavy?]
          ↓
  [Define API: GET /api/posts, POST /api/messages...]
          ↓
  [Data Model: User table, Post table, Media blob...]
          ↓
  [High-Level Architecture:
   Client → API Gateway → Service → DB]
          ↓
  [Deep Dive: Caching strategy? DB sharding? CDN?]
          ↓
  [Bottlenecks & Trade-offs]`,
      },
      {
        name: 'Functional vs Non-Functional Requirements',
        body: `Before designing anything, you must understand WHAT to build and HOW WELL it must work.

FUNCTIONAL REQUIREMENTS — what the system does:
  These describe features, behaviors, and capabilities.
  Examples for a URL shortener:
    User can submit a long URL and receive a short URL.
    User can click a short URL and be redirected to the original.
    User can optionally set a custom alias.
    Short URLs expire after 30 days (configurable).
    User can view click analytics for their URLs.

NON-FUNCTIONAL REQUIREMENTS — how well the system does it:
  These describe quality attributes and constraints.
  
  Scalability:   Handle 100M users, 10,000 redirects/second.
  Availability:  99.99% uptime (< 1 hour downtime/year).
  Reliability:   No short URL should fail to redirect once created.
  Performance:   Redirect latency < 50ms at p99.
  Durability:    Once a URL is created, it must never be lost.
  Consistency:   All users see the same destination for a short URL.
  Security:      Prevent abuse (rate limiting, malware URL detection).

Back-of-envelope estimation (critical in interviews):
  Daily Active Users (DAU): how many users use the system daily?
  Requests per second (RPS) = DAU × requests_per_user / 86,400 seconds.
  Storage: data_per_record × records/day × retention_days.
  Bandwidth: avg_request_size × RPS.
  
  Example for URL shortener (100M DAU, 10 reads per URL per day):
    Writes: 100M × 0.01 write/user = 1M writes/day ≈ 12 writes/second.
    Reads:  1M × 10 = 10M reads/day ≈ 116 reads/second.
    Storage: 500 bytes/URL × 1M/day × 365 = ~180 GB/year.`,
        ascii: `Non-Functional Requirements cheat sheet:

  Availability    = uptime / (uptime + downtime)
  99%   = 3.65 days  downtime/year
  99.9% = 8.77 hours downtime/year
  99.99%  = 52.6 min  downtime/year  ← "four nines"
  99.999% = 5.26 min  downtime/year  ← "five nines"

  Latency vs Throughput:
  Latency   = time for ONE request from start to finish
  Throughput = requests processed PER SECOND

  SLA (Service Level Agreement): contract with users about uptime.
  SLO (Service Level Objective): internal target (often stricter than SLA).
  SLI (Service Level Indicator): actual measured metric.`,
      },
      {
        name: 'Scalability',
        body: `Scalability is the system's ability to handle GROWING AMOUNTS OF WORK by adding resources.

TWO TYPES OF SCALING:

Vertical Scaling (Scale Up):
  Add more power to an EXISTING machine.
  Bigger CPU, more RAM, faster SSD.
  
  Simple: no application changes needed.
  Has a hard limit: the biggest server money can buy.
  Single point of failure: one machine goes down = entire system down.
  Expensive: premium hardware costs disproportionately more.
  
  Example: upgrading your database server from 16GB to 512GB RAM.
  Use when: quick fix, small scale, stateful applications hard to distribute.

Horizontal Scaling (Scale Out):
  Add MORE machines to distribute the load.
  10 small servers instead of 1 huge server.
  
  No theoretical limit: add as many servers as needed.
  No single point of failure: one machine fails, others continue.
  More complex: need load balancers, distributed coordination.
  
  Example: adding 50 more API servers behind a load balancer.
  Use when: large scale, stateless applications, microservices.

Stateless vs Stateful scaling:
  Stateless services (no session data on server) scale easily horizontally.
  Stateful services (session/state on server) are hard to scale — need sticky sessions or centralized state.
  Design services to be STATELESS whenever possible.

Read vs Write scaling:
  Most systems are read-heavy (10:1 or 100:1 read-to-write ratio).
  Scale reads: add read replicas, add caching.
  Scale writes: more complex — sharding, CQRS, eventual consistency.`,
        ascii: `Vertical vs Horizontal Scaling:

  VERTICAL (Scale Up):          HORIZONTAL (Scale Out):
  ┌──────────────────┐          ┌──────┐ ┌──────┐ ┌──────┐
  │   BIG Server     │          │ App  │ │ App  │ │ App  │
  │   32 cores       │          │  1   │ │  2   │ │  3   │
  │   512 GB RAM     │          └──┬───┘ └──┬───┘ └──┬───┘
  │   10 TB SSD      │             │         │         │
  └──────────────────┘          ┌──▼─────────▼─────────▼──┐
  ↑                             │      Load Balancer       │
  Still one failure point!      └──────────────────────────┘
                                ← If one app fails, 2 still work`,
      },
      {
        name: 'Availability, Reliability & Fault Tolerance',
        body: `AVAILABILITY:
  The fraction of time a system is OPERATIONAL and accessible to users.
  Availability = Uptime / (Uptime + Downtime) × 100%
  
  Measured in "nines":
    99.9% (three nines) = 8.77 hours downtime/year
    99.99% (four nines) = 52 minutes downtime/year
    99.999% (five nines) = 5 minutes downtime/year
  
  How to improve availability:
    Eliminate single points of failure (redundancy).
    Graceful degradation: system still works (partially) when components fail.
    Fast recovery: minimize Mean Time To Recovery (MTTR).

RELIABILITY:
  The probability that a system performs its intended function for a specified period WITHOUT failure.
  Reliability ≠ Availability. A system can be available but unreliable (frequent short outages).
  
  Measured by:
    MTBF (Mean Time Between Failures): average time between failures.
    MTTR (Mean Time To Recovery): average time to fix a failure.
  
  Higher MTBF = more reliable. Lower MTTR = faster recovery.

FAULT TOLERANCE:
  The system's ability to CONTINUE OPERATING CORRECTLY even when one or more components fail.
  Not just "stay up" but "stay correct."
  
  Techniques:
    Redundancy: multiple copies of critical components.
    Replication: data replicated across multiple servers.
    Failover: automatic switch to backup when primary fails.
    Circuit breaker: stop calling a failing service to prevent cascade.

SINGLE POINT OF FAILURE (SPOF):
  Any component whose failure brings down the entire system.
  
  Examples of SPOFs:
    Single database server → if it fails, all data is inaccessible.
    Single load balancer → if it fails, nothing can reach servers.
    Single DNS server → if it fails, domain can't resolve.
  
  Eliminate SPOFs by:
    Database: primary + replicas, automatic failover.
    Load balancer: active-passive or active-active load balancer pairs.
    Services: multiple instances behind a load balancer.`,
        ascii: `Fault Tolerance Architecture:

  WITHOUT fault tolerance:            WITH fault tolerance:
  Client → LB → App → DB              Client
  (If DB fails → total outage)                │
                                     ┌────────▼────────┐
                                     │  Load Balancer  │ ← LB redundancy (active-passive)
                                     │  (primary+backup)│
                                     └──┬──────────┬───┘
                                        │          │
                                   ┌────▼───┐  ┌───▼────┐
                                   │ App 1  │  │ App 2  │ ← multiple app instances
                                   └────┬───┘  └───┬────┘
                                        │          │
                                   ┌────▼──────────▼────┐
                                   │  DB Primary        │──► DB Replica(s)
                                   └────────────────────┘    (automatic failover)`,
      },
      {
        name: 'Latency & Throughput',
        body: `LATENCY:
  The TIME it takes for ONE request to travel from the client to the server and back.
  Measured in milliseconds (ms) or microseconds (μs).
  
  Components of latency:
    Network latency: time for data to travel over the wire (speed of light limit!).
    Processing latency: time the server spends computing the response.
    Queue latency: time waiting in a queue before being processed.
    Storage latency: time reading from disk or database.
  
  Latency targets (rough guidelines):
    < 10ms:   Excellent (in-memory cache, same data center)
    < 100ms:  Good (cross-region API call)
    < 500ms:  Acceptable (search, complex queries)
    > 1000ms: Poor (users notice this as "slow")
  
  How to reduce latency:
    Caching: serve from memory instead of disk.
    CDN: serve static content from geographically close servers.
    Database indexing: avoid full table scans.
    Connection pooling: reuse DB connections instead of creating new ones.
    Asynchronous processing: don't wait for non-critical work.

THROUGHPUT:
  The NUMBER OF REQUESTS a system can handle per unit time.
  Measured in requests per second (RPS), transactions per second (TPS), or MB/s.
  
  Throughput ≠ Latency. You can have high throughput with high latency (batch processing).
  
  How to increase throughput:
    Horizontal scaling: add more servers.
    Efficient algorithms: O(1) vs O(n) operations.
    Batching: process multiple requests together.
    Caching: avoid repeated expensive computations.
    Async I/O: non-blocking I/O handles more concurrent requests.

Relationship between Latency and Throughput:
  At low load: adding more requests doesn't increase latency much.
  At capacity: queue builds up, latency skyrockets.
  Little's Law: L = λW (L = number in system, λ = arrival rate, W = average time in system).`,
        ascii: `Latency vs Load curve:

  Latency
     │                              ╱← queue builds up
     │                         ╱───
     │                    ╱────
     │               ╱────
     │ ─────────────
     └────────────────────────────────── Load (RPS)
     0    10%  30%  60%  80% 100%+

  At 80% capacity: latency starts rising sharply.
  At 100% capacity: latency goes to infinity (requests queue forever).
  Design for 60-70% peak utilization — leave headroom.`,
      },
    ],
    formulas: [
      { label: 'Availability', formula: 'Uptime / (Uptime + Downtime) × 100%' },
      { label: '99.99% downtime/year', formula: '≈ 52.6 minutes' },
      { label: 'RPS estimation', formula: 'DAU × requests_per_user_per_day / 86,400' },
      { label: 'Storage estimation', formula: 'records_per_day × record_size_bytes × retention_days' },
      { label: 'Little\'s Law', formula: 'L = λW  (L=items in system, λ=arrival rate, W=time in system)' },
    ],
    freqTypes: [
      {
        type: 'Estimate the scale for a Twitter-like system with 100M DAU',
        approach: 'Break down into writes (tweets), reads (timeline), and storage.',
        example: {
          q: '100M DAU, each user reads 100 tweets/day, writes 1 tweet/day. Estimate RPS and storage.',
          steps: [
            'Write RPS: 100M × 1 / 86,400 ≈ 1,160 tweets/second.',
            'Read RPS: 100M × 100 / 86,400 ≈ 116,000 reads/second. (100× more reads than writes!)',
            'Tweet size: text(280 chars) + metadata ≈ 1KB per tweet.',
            'Storage/day: 1,160 × 86,400 × 1KB ≈ 100 GB/day.',
            'Storage/year: 100 GB × 365 ≈ 36 TB/year.',
            'This is read-heavy → need aggressive caching and read replicas.',
          ],
          answer: '1,160 writes/sec, 116,000 reads/sec, 36 TB/year storage. Optimize for reads.',
        },
      },
    ],
  },


  // ============================================================
  // 2. ARCHITECTURE BASICS
  // ============================================================
  sd_architecture: {
    title: 'Architecture Basics',
    why: 'Architecture defines how components are organized and how they communicate. Every system design interview requires you to draw and justify an architecture. Monolith vs Microservices is the most common architecture question.',
    concepts: [
      {
        name: 'Client-Server Architecture',
        body: `The most fundamental architectural pattern. Everything on the internet uses it.

CLIENT: initiates requests. Doesn't have to be a browser — could be a mobile app, CLI tool, another service.
SERVER: listens for requests, processes them, sends responses.

The client-server model separates:
  Presentation (client): what the user sees.
  Processing (server): business logic.
  Data (server/database): persistent storage.

In its simplest form:
  User opens browser → browser (client) sends HTTP GET → Web Server (server) responds with HTML.

Two-Tier Architecture:
  Client ↔ Server (with database embedded or tightly coupled).
  Client application talks directly to the database.
  Simple: quick to build, easy to understand.
  Problems: business logic scattered everywhere (in the client, in SQL), hard to scale, security risk (DB credentials in client app).
  Use: small internal tools, desktop applications.

Three-Tier Architecture:
  Presentation tier (client/browser): user interface only.
  Application tier (server): all business logic.
  Data tier (database): persistence.
  
  Each tier is independent — you can scale each one separately.
  Presentation can't talk directly to Data — must go through Application.
  This is the foundation of web application architecture.
  Use: web apps (React frontend → Node.js API → PostgreSQL).`,
        ascii: `2-Tier Architecture:
  ┌─────────────┐         ┌──────────────────────┐
  │   Client    │◄────────┤  Database Server     │
  │  (desktop   │  SQL    │  (business logic in  │
  │   app)      │         │   stored procedures) │
  └─────────────┘         └──────────────────────┘
  
3-Tier Architecture:
  ┌─────────────┐    HTTP   ┌──────────────┐    SQL    ┌──────────────┐
  │ Presentation│◄─────────►│  Application │◄─────────►│  Data Tier   │
  │  (React UI) │           │  (Node.js)   │           │  (PostgreSQL)│
  └─────────────┘           └──────────────┘           └──────────────┘
  
  Each tier can be scaled independently.
  Add 10 more app servers without touching the DB or client.`,
      },
      {
        name: 'Monolithic Architecture',
        body: `A monolith is a single deployable unit containing ALL of the application's functionality.

All modules — authentication, user management, product catalog, payment, notifications — are compiled together and deployed as ONE application on ONE server (or cluster).

Structure of a monolith:
  Usually organized into layers internally: Controllers, Services, Repositories, Models.
  Communication between modules is direct function calls (in-process, very fast).
  Deployed together: one server, one process, one database.

Advantages:
  Simple to develop: everything in one codebase, one IDE, straightforward debugging.
  Simple to deploy: deploy one artifact (a WAR file, a binary).
  Performance: in-process communication, no network overhead between modules.
  Easy transactions: since everything shares one database, ACID transactions are easy.
  Simple testing: integration tests can cover the whole flow without network calls.

Disadvantages:
  Scaling: must scale the ENTIRE application even if only one module needs more resources.
  Deployment: any change requires redeploying the entire application (even a 1-line fix).
  Technology lock-in: entire application must use the same language, framework.
  Team scalability: large teams trip over each other in one codebase.
  Reliability: a bug in one module (e.g., payment) can crash the entire application.
  Long build/test times: the entire application must be compiled and tested on every change.

When to use monolith:
  Early-stage startup: speed of development matters more than scale.
  Small team (< 15 engineers).
  Low/moderate traffic.
  System boundaries not yet clear.
  "Start with a monolith, extract services when you feel the pain."`,
        ascii: `Monolithic Architecture:

  ┌─────────────────────────────────────────────────────────┐
  │           Monolith Application (one process)            │
  │                                                         │
  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
  │  │  User        │  │  Product     │  │  Order       │  │
  │  │  Module      │  │  Module      │  │  Module      │  │
  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
  │         │                 │                  │           │
  │  ┌──────┴─────────────────┴──────────────────┴───────┐  │
  │  │                  Shared Database                   │  │
  │  └────────────────────────────────────────────────────┘  │
  └─────────────────────────────────────────────────────────┘
  
  All modules compiled into one artifact.
  Deploy once → whole thing goes live or comes down together.`,
      },
      {
        name: 'Microservices Architecture',
        body: `Microservices is an architectural style where the application is built as a COLLECTION OF SMALL, INDEPENDENTLY DEPLOYABLE SERVICES.

Each service:
  Owns one specific business capability (user service, payment service, notification service).
  Owns its own database (database per service pattern).
  Communicates via well-defined APIs (HTTP/REST or message queues).
  Can be deployed independently without affecting other services.
  Can be written in a different language or use a different database type.

Key principles:
  Single Responsibility: each service does ONE thing well.
  Loose coupling: services know as little about each other as possible.
  High cohesion: related functionality is together in one service.
  Independent deployment: change service A without touching service B.
  Decentralized data: each service owns its data — no shared database.

Advantages:
  Independent scaling: scale only the overloaded service.
  Independent deployment: deploy payment service without touching user service.
  Technology diversity: payment in Java, recommendation in Python, all fine.
  Fault isolation: payment service crash doesn't bring down user service.
  Team autonomy: each team owns their service end-to-end.

Disadvantages:
  Distributed system complexity: network failures, latency, partial failures.
  Data consistency: no single database = no easy ACID transactions.
  Operational overhead: 50 services = 50 deployments, 50 monitoring dashboards.
  Network latency: in-process function calls become HTTP calls (100x slower).
  Service discovery: services need to find each other.
  Testing complexity: integration tests need multiple services running.

When to use microservices:
  Large organization (> 50 engineers).
  High traffic requiring independent scaling.
  Teams need autonomy.
  Different services have very different performance characteristics.`,
        ascii: `Microservices Architecture:

  ┌──────────────────────────────────────────────────────┐
  │                    API Gateway                        │
  └──┬───────────────────┬───────────────────┬───────────┘
     │                   │                   │
  ┌──▼──────────┐  ┌──────▼──────────┐  ┌───▼──────────┐
  │User Service │  │Product Service  │  │Order Service │
  │  ┌────────┐ │  │  ┌──────────┐   │  │  ┌─────────┐ │
  │  │Users DB│ │  │  │Products  │   │  │  │Orders DB│ │
  │  │(MySQL) │ │  │  │DB (Mongo)│   │  │  │(Postgres│ │
  │  └────────┘ │  │  └──────────┘   │  │  └─────────┘ │
  └─────────────┘  └─────────────────┘  └──────────────┘
     │                   │                   │
  ┌──▼──────────┐  ┌──────▼──────────┐
  │Payment Svc  │  │Notification Svc │
  │  ┌────────┐ │  │  ┌─────────┐    │
  │  │Pay DB  │ │  │  │Event Log│    │
  │  └────────┘ │  │  └─────────┘    │
  └─────────────┘  └─────────────────┘
  
  Each service: own code, own DB, own deployment.`,
      },
      {
        name: 'Monolith vs Microservices — When to Choose',
        body: `The choice is NOT "microservices are always better." It depends on your context.

DIMENSION           │ MONOLITH               │ MICROSERVICES
────────────────────│────────────────────────│──────────────────────────────
Team size           │ Small (< 15)           │ Large (50+, multiple teams)
Operational maturity│ Low (early stage)      │ High (CI/CD, Kubernetes, etc.)
Domain clarity      │ Unclear boundaries     │ Clear domain boundaries
Traffic             │ Low-moderate           │ High, uneven across services
Deploy frequency    │ Weekly/monthly         │ Multiple times per day per svc
Development speed   │ Faster initially       │ Faster at scale
Data consistency    │ Easy (one DB)          │ Complex (distributed)
Infrastructure cost │ Lower                  │ Higher (many services to run)
Debugging           │ Easier (one process)   │ Harder (distributed tracing needed)

The STRANGLER FIG pattern for migration:
  Don't rewrite everything at once.
  Build new features as microservices. Gradually migrate old features.
  Strangle the monolith: over time, services replace monolith functionality.
  At some point, the monolith has nothing left → safely remove it.`,
      },
      {
        name: 'Service-Oriented Architecture (SOA) and Event-Driven Architecture',
        body: `SOA (Service-Oriented Architecture):
  Predecessor to microservices. Services expose functionality via a central Enterprise Service Bus (ESB).
  Services are larger grained than microservices.
  Communication through the ESB — which does transformation, routing, protocol mediation.
  
  SOA vs Microservices:
    SOA: centralized ESB, larger services, designed for enterprise integration.
    Microservices: no ESB, services communicate directly, smaller, independently deployable.

EVENT-DRIVEN ARCHITECTURE (EDA):
  Components communicate by EMITTING EVENTS (facts that something happened).
  Other components REACT to events asynchronously.
  
  Core components:
    Event producer: publishes an event ("OrderPlaced", "UserSignedUp").
    Event broker/bus: receives events and routes them (Kafka, RabbitMQ, SQS).
    Event consumer: subscribes to event types and processes them.
  
  Key benefits:
    Loose coupling: producers don't know about consumers (publish and forget).
    Scalability: consumers can be scaled independently.
    Resilience: if a consumer is down, events wait in the queue.
    Audit trail: events as a log of everything that happened.
  
  Use cases: real-time analytics, notifications, order processing pipelines, microservice coordination.

  Example flow — e-commerce order:
    OrderService publishes OrderPlaced event.
    InventoryService consumes it → decrements stock.
    NotificationService consumes it → sends confirmation email.
    PaymentService consumes it → initiates payment.
    All happen in parallel! Not sequentially.`,
        ascii: `Event-Driven Architecture:

  ┌─────────────────┐
  │  Order Service  │ ── publishes ──► OrderPlaced event
  └─────────────────┘                      │
                                           ▼
                                  ┌────────────────┐
                                  │  Event Broker  │
                                  │    (Kafka)     │
                                  └───┬────┬───┬───┘
                                      │    │   │
              ┌───────────────────────┘    │   └──────────────────┐
              ▼                            ▼                       ▼
  ┌─────────────────────┐   ┌─────────────────────┐   ┌──────────────────────┐
  │  Inventory Service  │   │ Notification Service│   │   Payment Service    │
  │  (decrement stock)  │   │  (send email/SMS)   │   │  (charge credit card)│
  └─────────────────────┘   └─────────────────────┘   └──────────────────────┘
  
  All three consumers run IN PARALLEL when OrderPlaced is published.`,
      },
    ],
    formulas: [
      { label: 'Monolith best for', formula: 'Small team + early stage + unclear domain boundaries' },
      { label: 'Microservices best for', formula: 'Large team + high traffic + clear domains + operational maturity' },
    ],
    freqTypes: [
      {
        type: 'When would you choose microservices over a monolith?',
        approach: 'Evaluate team size, traffic, domain clarity, operational readiness.',
        example: {
          q: 'A 5-person startup is building a food delivery app. Should they use microservices?',
          steps: [
            'Team is tiny — 5 people can\'t maintain 10+ services.',
            'Early stage — domain boundaries not yet clear, will change frequently.',
            'Traffic is low initially — no need for independent scaling yet.',
            'Recommendation: start with a monolith structured in clear modules.',
            'When pain is felt (deploy issues, scaling, team growth) → extract services one at a time.',
          ],
          answer: 'Monolith first. Premature microservices = complexity without benefit. Extract services when you feel real pain.',
        },
      },
    ],
  },


  // ============================================================
  // 3. TRAFFIC MANAGEMENT
  // ============================================================
  sd_traffic: {
    title: 'Traffic Management',
    why: 'Managing traffic is the first scaling challenge. Load balancers, API gateways, rate limiting, and service discovery are core system design components asked in every interview. You must explain how they work, not just that they exist.',
    concepts: [
      {
        name: 'Load Balancer',
        body: `A load balancer distributes incoming traffic across multiple servers to prevent any single server from being overwhelmed.

Without a load balancer:
  One server receives all traffic. When it maxes out → requests fail or queue.
  One server fails → everything fails.

With a load balancer:
  Traffic spread across 10 servers. Each handles 1/10th of the load.
  One server fails → load balancer removes it, remaining 9 servers continue.

Load Balancing Algorithms:

Round Robin:
  Send request 1 to Server 1, request 2 to Server 2, request 3 to Server 3, then back to Server 1.
  Equal distribution regardless of server load.
  Weighted round robin: Server 1 (weight 3) gets 3 requests for every 1 to Server 2 (weight 1).
  Use when: servers are identical in capacity.

Least Connections:
  Send new request to the server with the FEWEST active connections.
  Adapts to unequal request durations (some requests take longer).
  Use when: requests have variable processing time.

IP Hash:
  Hash the client's IP address → always route that client to the same server.
  Ensures session affinity (sticky sessions) — same user hits same server.
  Problem: if server goes down, all its "sticky" clients must re-establish sessions.

Resource-Based / Least Response Time:
  Route to server with lowest current CPU/memory usage.
  Most intelligent, requires monitoring each server's health metrics.

Layer 4 vs Layer 7 Load Balancing:
  Layer 4 (Transport layer): routes based on IP address and TCP port.
    Fast (doesn't read request content). Can't route based on URL path.
    Example: AWS NLB (Network Load Balancer).
  
  Layer 7 (Application layer): reads the HTTP request.
    Can route based on URL path, headers, cookies, request content.
    /api → API servers. /images → image servers.
    Supports SSL termination.
    Example: AWS ALB (Application Load Balancer), Nginx, HAProxy.

Health Checks:
  Load balancer periodically pings each server (GET /health).
  If a server doesn't respond → marked unhealthy → traffic removed from it.
  When it recovers → added back automatically.`,
        ascii: `Load Balancer traffic distribution:

  Clients ──► ┌─────────────────────┐
              │    Load Balancer     │
              │                     │
              │  Algorithm:         │
              │  Round Robin        │
              └──┬────┬────┬────────┘
                 │    │    │
              ┌──▼┐ ┌─▼─┐ ┌▼──┐
              │S1 │ │S2 │ │S3 │   ← if S2 fails, LB removes it
              └───┘ └───┘ └───┘      S1 and S3 handle traffic
              
  Request flow:
  Req 1 → S1  ┐
  Req 2 → S2  ├ Round Robin
  Req 3 → S3  ┘
  Req 4 → S1  ← wraps around`,
      },
      {
        name: 'Reverse Proxy',
        body: `A reverse proxy sits in front of one or more servers and forwards client requests to them.
From the client's perspective, it's talking to the server directly — the client doesn't see the actual backend servers.

Reverse proxy vs load balancer:
  Load balancer: primary purpose is distributing traffic across multiple servers.
  Reverse proxy: primarily acts as an intermediary — can also load balance, but does more.
  In practice: most load balancers (Nginx, HAProxy) are also reverse proxies.

What a reverse proxy provides:
  SSL/TLS termination: handles HTTPS decryption, backend servers receive plain HTTP.
    Backend servers don't need SSL certificates — simplifies configuration.
  Compression: compresses responses before sending to clients (Gzip).
  Caching: cache static responses — serve from memory without hitting backend.
  Request buffering: buffer slow client uploads so fast backend is free immediately.
  Security: hides backend server IPs, provides a layer of defense.
  Centralized logging: all requests pass through one point.

Forward proxy vs Reverse proxy:
  Forward proxy: represents CLIENTS (like a VPN — hides your IP from servers).
  Reverse proxy: represents SERVERS (hides server IPs from clients).

Popular reverse proxies: Nginx, HAProxy, Caddy, AWS CloudFront.`,
        ascii: `Reverse Proxy:

  Clients                Reverse Proxy              Backend Servers
  ┌──────┐   HTTPS       ┌────────────────┐  HTTP   ┌─────────────┐
  │Client│──────────────►│  Nginx Reverse │────────►│ App Server 1│
  └──────┘               │  Proxy         │  HTTP   ├─────────────┤
                         │                │────────►│ App Server 2│
  Client sees:           │  Functions:    │         └─────────────┘
  - Only proxy IP        │  SSL terminate │
  - Doesn't know how     │  Compress      │
    many backend servers │  Cache         │
    exist                │  Log           │
                         └────────────────┘`,
      },
      {
        name: 'API Gateway',
        body: `An API Gateway is a single entry point for ALL client requests to a microservices backend.

Without API Gateway:
  Clients would need to know the address of every microservice.
  If User Service is at userservice.internal:3001 and Order Service at orderservice.internal:3002...
  Client must track dozens of URLs. Exposing internal services is a security risk.

With API Gateway:
  Single public endpoint: api.yourapp.com.
  Gateway routes each request to the appropriate microservice.
  Client knows nothing about internal service structure.

API Gateway functions:
  Request routing: POST /orders → Order Service. GET /users/123 → User Service.
  Authentication & Authorization: validate JWT tokens before routing to services. Services don't need their own auth.
  Rate limiting: limit each client to N requests per second.
  SSL termination: decrypt HTTPS at the gateway.
  Request/Response transformation: convert REST to gRPC, add/remove headers.
  Load balancing: distribute to service instances.
  Caching: cache frequent responses.
  Logging & Monitoring: centralized access logs.
  Circuit breaking: stop routing to unhealthy services.

Popular API Gateways: AWS API Gateway, Kong, Nginx, Traefik, Envoy.

API Gateway vs Reverse Proxy:
  Reverse proxy: general purpose, any TCP traffic.
  API Gateway: application-layer, specifically for APIs and microservices. More features.`,
        ascii: `API Gateway in microservices:

  Mobile App  ─┐                   ┌─► User Service  (auth, profiles)
  Web Browser  ─┤──► API Gateway  ──┼─► Order Service (shopping, checkout)
  CLI client   ─┘                   ├─► Payment Service (transactions)
                                    └─► Notification Svc (email, SMS)
  
  API Gateway does:
  1. Authenticate request (check JWT)
  2. Route to correct service based on URL
  3. Rate limit (100 req/min per user)
  4. Log the request
  5. Forward to service
  6. Return response to client`,
      },
      {
        name: 'Service Discovery',
        body: `In a microservices environment, services need to FIND each other.

The problem:
  Services scale up and down — new instances start, old ones stop.
  Instances have dynamically assigned IPs in cloud environments.
  You can't hard-code IP addresses in a cloud-native system.

Service Discovery solves this by maintaining a REGISTRY of running service instances.

Client-Side Discovery:
  Each service queries the registry to find available instances.
  Client is responsible for load balancing (choosing which instance).
  
  Flow: 
    Order Service wants to call User Service.
    Order Service queries Service Registry → gets list of User Service instances.
    Order Service chooses one (using client-side load balancing) → makes request.

Server-Side Discovery:
  Client sends request to a router/load balancer.
  The router queries the registry and forwards to an available instance.
  Client is unaware of discovery mechanism.
  
  Flow:
    Client → Load Balancer → Load Balancer queries registry → forwards to User Service instance.

Service Registry: the database of registered service instances.
  Eureka: Netflix's service registry (Spring Cloud).
  Consul: HashiCorp's service registry.
  Etcd: distributed key-value store used for discovery.
  Kubernetes: built-in service discovery via DNS (service names resolve to IPs automatically).

Health checking: registry periodically checks each instance → removes unhealthy ones.`,
        ascii: `Server-Side Service Discovery:

  ┌─────────────┐    1. Request     ┌─────────────────┐
  │ Order Svc   │──────────────────►│   Load Balancer  │
  └─────────────┘                   └──┬───────────────┘
                                       │ 2. Query registry
                                  ┌────▼───────────┐
                                  │ Service Registry│
                                  │ user-svc: [     │
                                  │   10.0.1.5:3001 │
                                  │   10.0.1.6:3001 │
                                  │   10.0.1.7:3001 │
                                  │ ]               │
                                  └────────┬────────┘
                                           │ 3. Forward to instance
                                  ┌────────▼────────┐
                                  │ User Svc        │
                                  │ (10.0.1.6:3001) │
                                  └─────────────────┘`,
      },
      {
        name: 'Rate Limiting',
        body: `Rate limiting restricts how many requests a client (user, IP, API key) can make within a given time window.

Why rate limiting?
  Prevents abuse: one bad actor can't exhaust all server resources.
  Prevents DDoS: brute force attacks send millions of requests — rate limiting stops them.
  Ensures fair usage: all clients get a fair share (premium vs free tier).
  Cost control: limits API calls to expensive downstream services.
  Forces good API design: clients cache responses instead of re-fetching.

Rate Limiting Algorithms:

Token Bucket:
  Each user gets a "bucket" that fills with tokens at a fixed rate (e.g., 10 tokens/second).
  Each request consumes 1 token.
  If bucket is empty → reject request (or queue it).
  Allows BURSTS: if unused tokens accumulate, user can burst up to bucket capacity.
  Most common in practice. AWS, Stripe use this.

Leaky Bucket:
  Requests enter a fixed-size queue (bucket).
  Queue processes at a fixed rate (like water leaking out).
  If queue is full → reject new requests.
  Smooths out traffic: even if 100 requests arrive simultaneously, they're processed one at a time at fixed rate.
  No bursting allowed.

Fixed Window Counter:
  Count requests in fixed time windows (0-60 seconds, 60-120 seconds...).
  If count > limit in current window → reject.
  Simple to implement. Problem: boundary attacks — burst at end of window + start of next.

Sliding Window Log:
  Track timestamps of all requests. Count requests in the last N seconds.
  Accurate, no boundary problem. Uses more memory.

Sliding Window Counter:
  Hybrid: use fixed window counts + weighted overlap of previous window.
  Approximates sliding window with less memory.

Implementation considerations:
  Where to store counters? In-memory (Redis) for distributed systems.
  Per IP? Per user? Per API key? Per endpoint?
  What to do when limited? Return 429 Too Many Requests with Retry-After header.
  Hard limit vs soft limit (queue excess requests?).`,
        ascii: `Token Bucket algorithm:

  Rate: 10 tokens/second. Bucket capacity: 100.
  
  Time 0s:   Bucket = 100 tokens (full)
  Request:   Consume 1 → Bucket = 99 tokens ✓
  Request:   Consume 1 → Bucket = 98 tokens ✓
  ...
  Time 5s:   (100 requests burst) → Bucket = 0 tokens
  Next req:  Bucket empty → REJECT (429)
  
  Time 6s:   10 new tokens added → Bucket = 10 tokens
  10 requests: Bucket = 0 again
  
  Burst: can consume up to bucket_size tokens instantly.
  Sustained: limited to fill_rate tokens per second.`,
      },
    ],
    formulas: [
      { label: 'Load balancer health check', formula: 'Poll /health every N seconds; N failed checks → remove from pool' },
      { label: 'Token bucket sustained rate', formula: 'tokens_per_second (can burst up to bucket_capacity)' },
      { label: 'Rate limit response', formula: 'HTTP 429 Too Many Requests + Retry-After header' },
    ],
    freqTypes: [
      {
        type: 'Design the rate limiting component for an API',
        approach: 'Choose algorithm, storage (Redis), what to limit on, and rejection behavior.',
        example: {
          q: 'Design rate limiting for a public API: 100 req/min per API key, distributed across 20 API servers.',
          steps: [
            'Algorithm: Token bucket (allows bursts, natural for APIs).',
            'Storage: Redis with INCR command. Counter key: "rate:{api_key}:{minute_bucket}".',
            'TTL: set 60 second TTL on each key — auto-expires at window end.',
            'Each API server checks Redis before processing — single source of truth.',
            'Counter > 100 → return 429 with Retry-After: {seconds_until_next_minute}.',
            'Consider: sliding window for accuracy. Lua script in Redis for atomicity.',
          ],
          answer: 'Redis-backed token bucket. Atomic increment in Redis. 429 with Retry-After on limit breach.',
        },
      },
    ],
  },


  // ============================================================
  // 4. DATABASES
  // ============================================================
  sd_databases: {
    title: 'Databases',
    why: 'Database selection, sharding, replication, CAP theorem, and ACID vs BASE are the most heavily tested system design topics. Every design involves a database decision. You must justify your choice with trade-offs.',
    concepts: [
      {
        name: 'SQL vs NoSQL — When to Use Which',
        body: `SQL (Relational) Databases:
  Store data in tables with rows and columns.
  Enforce schema (structure defined upfront).
  Support complex joins across tables.
  ACID transactions: all-or-nothing, consistent, isolated, durable.
  Use when: complex relationships, financial data, need for strong consistency.
  Examples: PostgreSQL, MySQL, Oracle, SQL Server.

NoSQL Databases — 4 types:

Document Stores:
  Store JSON-like documents. No fixed schema. Documents can vary in structure.
  Great for hierarchical data (a user with a varying list of addresses).
  Examples: MongoDB, CouchDB, Firestore.
  Use when: flexible schemas, document-centric data (user profiles, blog posts, catalogs).

Key-Value Stores:
  Simplest NoSQL. Map keys to values.
  Extremely fast (in-memory). Limited querying (only by key).
  Examples: Redis, DynamoDB, Memcached.
  Use when: caching, sessions, real-time leaderboards, simple lookups.

Column-Family Stores (Wide-Column):
  Data organized by columns rather than rows. Excellent for write-heavy, time-series, analytics.
  Examples: Cassandra, HBase, Google Bigtable.
  Use when: IoT data, metrics, logs, recommendation engines. Massive scale.

Graph Databases:
  Nodes (entities) and edges (relationships). Optimized for graph traversals.
  Examples: Neo4j, Amazon Neptune.
  Use when: social networks (friends of friends), fraud detection, recommendation engines.

Choosing:
  Need ACID / complex joins / financial transactions? → SQL (PostgreSQL).
  Need flexible schemas / document model? → MongoDB.
  Need sub-millisecond reads / caching? → Redis.
  Need massive write throughput / time-series? → Cassandra.
  Need relationship graph queries? → Neo4j.`,
        ascii: `SQL vs NoSQL trade-offs:

  SQL (PostgreSQL):              NoSQL (MongoDB):
  ✓ ACID transactions           ✓ Flexible schema
  ✓ Complex JOINs               ✓ Horizontal scaling easier
  ✓ Strong consistency          ✓ Document hierarchy (no JOINs needed)
  ✗ Rigid schema changes        ✗ Weak/eventual consistency
  ✗ Harder horizontal scaling   ✗ No complex JOINs
  ✗ Not good for unstructured   ✗ Data duplication common

  For a banking app: PostgreSQL (ACID, no money lost)
  For an e-commerce catalog: MongoDB (flexible product attributes)
  For real-time chat: Cassandra (massive writes, time-ordered)
  For sessions: Redis (fast in-memory key-value)`,
      },
      {
        name: 'Database Indexing',
        body: `An index is a separate data structure that speeds up data retrieval by allowing the database to find rows without scanning the entire table.

Without index: full table scan — read every row to find matching ones. O(n).
With index: lookup in index tree → get row location → fetch row. O(log n).

How B-Tree indexes work:
  The index stores key values in a sorted B+ tree.
  Internal nodes route searches. Leaf nodes hold actual keys + row pointers.
  Range queries walk leaf nodes (linked list) — very efficient.

Types of indexes:
  Primary index: on the primary key. Automatically created. Rows physically sorted by PK in clustered tables.
  Secondary/Non-clustered: on non-PK columns. Points to row locations.
  Unique index: enforces uniqueness. Automatically created for UNIQUE constraints.
  Composite index: multiple columns (name, email). Order matters! Best for queries that filter on leftmost columns.
  Full-text index: for text search (LIKE '%word%' uses full-text index, not B-tree).
  Hash index: for equality checks only (=). Faster than B-tree for exact match. No range queries.

When to add indexes:
  Columns in WHERE clauses.
  JOIN columns (foreign keys).
  ORDER BY or GROUP BY columns.
  High cardinality columns (many distinct values).

When NOT to add indexes:
  Tables with heavy write load — every write must update all indexes.
  Low cardinality columns (gender: M/F — 50% rows match, full scan faster).
  Small tables — full scan is fine.
  Never-queried columns.

Explain / Query Plan:
  EXPLAIN SELECT ... → shows how DB will execute the query.
  Check if index is being used. If not → index is wrong or optimizer skips it.`,
      },
      {
        name: 'Replication',
        body: `Replication copies data from one database server (primary) to one or more other servers (replicas/secondaries).

Why replicate?
  High availability: if primary fails, a replica takes over (failover).
  Read scaling: direct read queries to replicas, freeing the primary for writes.
  Geographic distribution: replicas in different regions for lower latency.
  Backup: replicas serve as live backups.

Primary-Replica (Master-Slave) Replication:
  ONE primary accepts all writes.
  Multiple replicas receive copies of all changes asynchronously (or synchronously).
  Reads can go to any replica or primary.
  
  Write flow: Client writes to primary → primary replicates to replicas.
  Read flow: Client reads from any available replica.
  
  Replication lag: with async replication, replicas may be slightly behind the primary.
  If you read immediately after writing, you might get stale data.

Synchronous vs Asynchronous Replication:
  Synchronous: primary waits for at least one replica to confirm before acknowledging the write.
    Pros: no data loss on primary failure (replica has it).
    Cons: higher write latency (waiting for replica acknowledgment across network).
  
  Asynchronous: primary acknowledges the write immediately; replication happens in background.
    Pros: low write latency.
    Cons: brief window where a primary crash loses the most recent writes.

Multi-Primary (Multi-Master) Replication:
  Multiple primaries can accept writes simultaneously.
  Handles write conflicts — two primaries can receive conflicting writes.
  Much more complex. Conflict resolution required.
  Use: geographically distributed systems where writes must be local.`,
        ascii: `Primary-Replica Replication:

  ┌──────────────────────┐
  │      Primary DB       │ ← all writes go here
  │  (Read + Write)       │
  └──────────┬───────────┘
             │ async replication
    ┌─────────┼─────────┐
    ▼         ▼         ▼
  ┌────┐   ┌────┐   ┌────┐
  │ R1 │   │ R2 │   │ R3 │  ← Replicas (Read Only)
  └────┘   └────┘   └────┘
  
  Load balancer sends:
  - Writes → Primary
  - Reads  → Round-robin across replicas
  
  If Primary fails: R1 promoted to new Primary (failover)`,
      },
      {
        name: 'Sharding / Database Partitioning',
        body: `Sharding (horizontal partitioning) splits the data across multiple database instances.
Each instance (shard) holds a SUBSET of the data. Together, all shards hold all the data.

Why shard?
  When a single database server can't handle the data volume or traffic.
  A single server has limits: disk space, memory, write throughput.
  Sharding distributes both storage and query load across multiple servers.

Sharding strategies:

Range-Based Sharding:
  Split data based on value ranges.
  Shard 1: user_id 1–1,000,000. Shard 2: 1,000,001–2,000,000.
  Simple to understand. Easy range queries stay on one shard.
  Problem: hotspots — if most users are in a certain range, one shard gets most traffic.

Hash-Based Sharding:
  shard_number = hash(shard_key) % number_of_shards.
  Evenly distributes data across shards.
  No hotspots.
  Problem: range queries span all shards (can't efficiently find users 1M–2M).
  Problem: adding/removing shards = re-hashing almost all data.

Directory-Based Sharding:
  A separate lookup table maps each key to its shard.
  Maximum flexibility — can move data between shards easily.
  The directory becomes a bottleneck and single point of failure.

Consistent Hashing (best for dynamic environments):
  See dedicated section. Minimizes re-mapping when adding/removing shards.

Shard Key Selection (critical decision):
  Must distribute writes evenly (avoid hotspots).
  Must align with most common query patterns.
  Should not change once data is inserted.
  
  Bad shard key: timestamp — all current writes go to the newest shard.
  Good shard key: user_id (hash) — distributes users evenly.

Challenges of sharding:
  Cross-shard queries: joining data from multiple shards is complex and slow.
  Rebalancing: adding a new shard requires moving data.
  No cross-shard transactions: ACID across shards is very expensive.`,
        ascii: `Hash-Based Sharding (4 shards):

  User write:  user_id = 12345
  shard_num = hash(12345) % 4 = 1
  Write goes to Shard 1.

  All Shards:
  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
  │ Shard 0  │ │ Shard 1  │ │ Shard 2  │ │ Shard 3  │
  │users 0,4 │ │users 1,5 │ │users 2,6 │ │users 3,7 │
  │ 8, 12..  │ │ 9, 13..  │ │ 10,14..  │ │ 11,15..  │
  └──────────┘ └──────────┘ └──────────┘ └──────────┘
  
  Each shard ~25% of all data.
  Queries by user_id hit exactly ONE shard.
  "Find all users in age range 20-25" → must query ALL shards (expensive).`,
      },
      {
        name: 'CAP Theorem',
        body: `CAP Theorem (Brewer's Theorem, 2000):
  In a DISTRIBUTED data system (multiple nodes over a network), you can guarantee at most TWO of these three properties:

C — Consistency:
  Every read receives the most recent write or an error.
  All nodes see the same data at the same time.
  "There is only one version of truth."

A — Availability:
  Every request receives a response (not an error), even if some nodes are down.
  The system keeps responding, even if data might not be the latest.

P — Partition Tolerance:
  The system continues to operate even when network partitions occur.
  A network partition = some nodes can't communicate with others.

The catch: P is NOT optional. In any real distributed system, network partitions WILL happen.
So the real choice is: when a partition occurs, do you sacrifice C or A?

CP Systems (Consistency + Partition Tolerance):
  When a network partition occurs, the system stops accepting writes until consistency is restored.
  Strong consistency, but may be unavailable during partitions.
  Examples: HBase, Zookeeper, MongoDB (with strong consistency config), Redis (with single primary).
  Use for: banking, inventory (can't show wrong stock), anything requiring strict consistency.

AP Systems (Availability + Partition Tolerance):
  When a partition occurs, the system continues serving requests with potentially stale data.
  Always available, but data might be inconsistent across nodes temporarily.
  Examples: Cassandra, CouchDB, DynamoDB, DNS.
  Use for: social media feeds, shopping carts, notifications (eventual consistency is fine).

CA Systems (Consistency + Availability — no partition tolerance):
  Only possible in a single-node system or systems that can guarantee no partitions.
  Real distributed systems can't be CA.
  Examples: Traditional single-server SQL databases.

PACELC extension:
  Adds even-case (no partition) trade-off: latency vs consistency.
  "Even when there's no partition, you trade Latency for Consistency."`,
        ascii: `CAP Theorem Triangle:

         Consistency
             /\\
            /  \\
           / CP \\
          /      \\
         /────────\\
        /    CA    \\
       /            \\
      ──────AP──────
  Availability  Partition Tolerance

  REAL distributed systems: choose CP or AP.
  CA is theoretical (single node only).

  Examples:
  CP: HBase, Zookeeper, MongoDB(strong)
  AP: Cassandra, CouchDB, DynamoDB
  CA: PostgreSQL (single node)`,
      },
      {
        name: 'ACID vs BASE',
        body: `ACID (traditional relational databases):
  Atomicity:   Transaction succeeds completely or fails completely. No partial updates.
  Consistency: Database moves from one valid state to another. Constraints always satisfied.
  Isolation:   Concurrent transactions don't interfere with each other.
  Durability:  Committed transactions survive crashes. Written to persistent storage.

BASE (NoSQL/distributed systems):
  Basically Available:  The system responds even if it means returning stale data.
  Soft State:           The system state may change over time without new input (due to propagating updates).
  Eventual Consistency: The system will EVENTUALLY become consistent, given no new updates.

Key difference in practice:
  ACID: when you transfer ₹1000 from Account A to Account B, BOTH the debit and credit happen atomically. No inconsistent state.
  BASE: when you post a tweet, not all followers see it instantly. Some see it in 100ms, others in 2 seconds. Eventually all see it.

When to use ACID:
  Money transfers, inventory management, booking systems, anything where inconsistency = real loss.

When to use BASE:
  Social media feeds, recommendation systems, analytics, notifications, shopping carts.
  "It's fine if my follower count shows 1000 vs 1001 for a few seconds."`,
      },
    ],
    formulas: [
      { label: 'Sharding formula (hash-based)', formula: 'shard = hash(partition_key) % num_shards' },
      { label: 'CAP real choice', formula: 'P is mandatory → choose CP (consistency) or AP (availability)' },
      { label: 'Replication lag', formula: 'Time between primary write and replica receiving it (async replication)' },
    ],
    freqTypes: [
      {
        type: 'Choose between SQL and NoSQL for different scenarios',
        approach: 'Consider consistency requirements, query patterns, and scale.',
        example: {
          q: 'You are building: (a) a banking app, (b) a product catalog, (c) a real-time chat with 1B messages/day.',
          steps: [
            '(a) Banking: strong ACID guarantees, complex relationships (accounts, transactions, ledgers) → PostgreSQL.',
            '(b) Product catalog: flexible product attributes (shoes have size/color, laptops have RAM/CPU), no complex joins → MongoDB.',
            '(c) Real-time chat (1B messages/day): massive write throughput, time-ordered messages, partition by chat_id → Cassandra.',
          ],
          answer: 'Banking=PostgreSQL (ACID). Catalog=MongoDB (flexible). Chat=Cassandra (write throughput).',
        },
      },
    ],
  },


  // ============================================================
  // 5. CACHING & PERFORMANCE
  // ============================================================
  sd_caching: {
    title: 'Caching & Performance',
    why: 'Caching is the single most impactful performance optimization. Cache-aside, write-through, eviction policies, CDN, and cache invalidation appear in every system design. "There are only two hard problems in CS: cache invalidation and naming things."',
    concepts: [
      {
        name: 'Caching Basics',
        body: `Caching stores frequently accessed data in a faster storage layer (memory) so future requests can be served faster without going to the slower original source (database, external API).

Why cache?
  Database queries can take 10–100ms. Cache (Redis) takes < 1ms.
  100× speedup for read-heavy workloads.
  Reduces database load: with 90% cache hit rate, your DB sees only 10% of traffic.
  Reduces costs: fewer database queries = less compute/storage needed.

What to cache:
  Frequently read, rarely changing data: user profiles, product catalogs, configuration.
  Expensive computations: aggregations, recommendations, search results.
  Database query results for common queries.
  Session data.

What NOT to cache:
  Highly personalized data (every user has unique data — no cache benefit).
  Data that must always be fresh (stock prices, seat availability).
  Write-heavy data (cache constantly invalidated, no benefit).

Cache layers in a system:
  Browser cache: stores HTML, CSS, JS, images locally.
  CDN cache: stores static assets at edge servers near users.
  Application cache: in-memory within the application process (Caffeine, Guava cache).
  Distributed cache: shared across all application servers (Redis, Memcached).
  Database query cache: DB caches query results internally.

Cache Hit Rate:
  Hit rate = cache hits / (cache hits + cache misses) × 100%.
  Good systems aim for 80–95%+ hit rate.
  With 90% hit rate, only 10% of requests go to database.

Cache miss penalties:
  Cold start: when system first starts, cache is empty → all requests go to DB.
  Thundering herd: cache expires, many requests simultaneously go to DB.
  Solution: cache warming, probabilistic early expiration, request coalescing.`,
        ascii: `Cache in system architecture:

  Client Request
        │
        ▼
  ┌────────────────┐   Cache HIT   ┌──────────────┐
  │  Application   │◄─────────────►│ Redis Cache  │
  │  Server        │               │ (in-memory)  │
  └────────┬───────┘               └──────────────┘
           │ Cache MISS (only ~10% of requests)
           ▼
  ┌────────────────┐
  │   Database     │  ← 10% of requests instead of 100%
  │   (disk)       │     90% served from cache (< 1ms)
  └────────────────┘`,
      },
      {
        name: 'Cache Patterns',
        body: `CACHE-ASIDE (Lazy Loading) — most common:
  Application is responsible for loading data into cache.
  
  Read flow:
    1. App checks cache for data.
    2. Cache HIT → return data from cache. Done.
    3. Cache MISS → query database. Store result in cache. Return data.
  
  Write flow:
    1. Write to database.
    2. Invalidate (delete) the cache entry OR update cache with new value.
  
  Pros: only caches data that's actually requested (no wasted space).
        Cache failures are non-fatal (fallback to DB).
  Cons: cache miss penalty (DB query required). Possible stale data.
  
  Code pattern:
    data = cache.get(key)
    if data is None:
        data = db.query(key)
        cache.set(key, data, ttl=300)
    return data

WRITE-THROUGH:
  On every write, data is written to BOTH cache AND database simultaneously.
  
  Write flow:
    1. Write to cache.
    2. Write to database.
    3. Both succeed → acknowledge to client.
  
  Read flow:
    1. Check cache → HIT (data always fresh in cache since every write updates it).
  
  Pros: cache is always fresh. No stale reads.
  Cons: write latency increases (must write to two places). Cache filled with data that may never be read.

WRITE-BACK (Write-Behind):
  Write only to the cache first. Asynchronously write to database later.
  
  Write flow:
    1. Write to cache → immediately acknowledge to client.
    2. Background job writes from cache to database (batch or async).
  
  Read flow: same as cache-aside.
  
  Pros: very fast writes (no DB latency).
  Cons: data loss risk (cache fails before writing to DB). Complexity.
  Use: write-heavy workloads where some data loss is acceptable (analytics, telemetry).

REFRESH-AHEAD:
  Cache automatically refreshes data before it expires, based on predicted future access.
  Reduces cache miss latency for frequently accessed items.
  Complex to implement correctly.`,
        ascii: `Cache-Aside Pattern:

  Read:                           Write:
  App → cache.get(k)              App writes to DB
    HIT  → return value           App → cache.delete(k)  ← invalidate
    MISS → DB query               OR
         → cache.set(k, v, ttl)   App → cache.set(k, new_v, ttl)  ← update
         → return v               
  
  Write-Through:
  App writes → cache.set(k, v) AND db.write(k, v) simultaneously
  Both must succeed for write to be considered complete.`,
      },
      {
        name: 'Cache Eviction Policies',
        body: `When the cache is full and a new entry must be added, an EVICTION POLICY decides which existing entry to remove.

LRU (Least Recently Used) — most common:
  Evict the entry that was accessed LEAST RECENTLY.
  Based on temporal locality: recently used data is likely to be used again.
  Implementation: doubly-linked list + hash map. O(1) get and put.
  Redis uses an approximation of LRU (samples N random keys, evicts least recent).
  Best for: general-purpose caches where access patterns show recency.

LFU (Least Frequently Used):
  Evict the entry accessed the FEWEST TIMES overall.
  Good for: when some items are always popular (home page, trending content).
  Problem: frequency counter never decreases → recently added items get evicted even if actively used.
  Redis supports LFU eviction mode.

FIFO (First In First Out):
  Evict the oldest entry (first added to cache).
  Simple. Doesn't consider access frequency or recency.
  Poor cache efficiency in most cases.

MRU (Most Recently Used):
  Evict the MOST RECENTLY accessed entry.
  Counterintuitive, but useful for specific access patterns (streaming — once you watch a movie, unlikely to watch it again immediately).

Random Replacement:
  Randomly evict any entry.
  Simple. Surprisingly competitive with LRU for some workloads.
  Redis supports this.

Practical Redis eviction policies:
  noeviction:    Return error when cache is full (don't evict).
  allkeys-lru:   LRU across all keys.
  volatile-lru:  LRU only among keys with a TTL set.
  allkeys-lfu:   LFU across all keys.
  allkeys-random: Random across all keys.`,
      },
      {
        name: 'CDN — Content Delivery Network',
        body: `A CDN is a geographically distributed network of servers that cache and serve content from locations close to users.

The speed-of-light problem:
  Your server is in Mumbai. A user in New York requests your website.
  Data travels ~14,000 km → ~70ms network latency one way → 140ms round trip.
  With a CDN edge server in New York: same request takes ~5ms round trip.

How CDN works:
  You configure your CDN (Cloudflare, AWS CloudFront, Akamai) with your origin server.
  CDN has hundreds of Points of Presence (PoPs) worldwide.
  User's DNS request returns the IP of the nearest CDN edge server.
  First request: CDN fetches from your origin, caches at the edge.
  Subsequent requests: served from edge cache — your origin never involved.

What CDN caches:
  Static assets: images, CSS, JavaScript, fonts, PDFs.
  Video content: Netflix's movies served via CDN.
  API responses: if they don't change per user.
  Entire HTML pages: if content is same for all users.

CDN benefits:
  Lower latency: content served from nearby edge node.
  Reduced origin server load: 90%+ of static requests never reach your server.
  DDoS protection: CDN absorbs traffic spikes and attacks.
  High availability: even if your origin is down, cached content is still served.

Cache-Control headers control CDN behavior:
  Cache-Control: max-age=86400 → cache for 24 hours.
  Cache-Control: no-cache → must revalidate with origin before serving.
  Cache-Control: private → don't cache (user-specific data).
  ETag: version tag for cache validation (If-None-Match).`,
        ascii: `CDN Architecture:

  User in New York                   Your Origin Server (Mumbai)
        │                                        │
        │  1. DNS: "where is app.com?"           │
        ▼                                        │
  CDN DNS: "Use edge at 34.x.x.x (NYC)"         │
        │                                        │
        │  2. GET /styles.css                    │
        ▼                                        │
  ┌─────────────────┐  3. If not cached:         │
  │ CDN Edge (NYC)  │──────────────────────────►│
  │ (cached content)│  fetch from origin         │
  └─────────────────┘◄──────────────────────────│
        │  4. Serve from cache                   │
        ▼
  User gets response in ~5ms instead of ~140ms
  
  Next user in NYC gets /styles.css:
  CDN edge already has it → <1ms, origin not contacted.`,
      },
      {
        name: 'Compression',
        body: `Compression reduces data size before transmission, reducing bandwidth usage and latency.

Why compress?
  A 100KB uncompressed JSON response → 15KB gzipped.
  85% bandwidth saving. Faster transmission.
  Especially important on mobile (limited bandwidth) and intercontinental requests.

Common compression algorithms:
  Gzip: most widely supported. ~70% size reduction for text. Standard for HTTP.
  Brotli: newer, better compression than Gzip for text. Supported by all modern browsers.
  LZ4: extremely fast, moderate compression. Used for in-memory and streaming (Kafka, databases).
  Snappy: Google's algorithm. Fast, moderate compression. Used internally in many systems.
  Zstandard (zstd): excellent ratio, very fast. Increasingly adopted.

HTTP compression:
  Browser sends: Accept-Encoding: gzip, br (tells server what it supports).
  Server compresses response and sends: Content-Encoding: gzip.
  Browser decompresses transparently.

What to compress:
  ✓ HTML, CSS, JavaScript, JSON, XML (text compresses very well — 60-80% reduction).
  ✗ Already-compressed files: JPEG, PNG, MP4 (compression makes them larger or no benefit).
  ✗ Very small responses: < 1KB (compression overhead outweighs benefit).

Database compression:
  Store compressed data in columns (PostgreSQL TOAST, MySQL InnoDB page compression).
  Reduces I/O and storage at the cost of CPU for compress/decompress.`,
      },
    ],
    formulas: [
      { label: 'Cache hit rate', formula: 'hits / (hits + misses) × 100%' },
      { label: 'Effective DB load with cache', formula: 'DB load = total_requests × (1 − hit_rate)' },
      { label: 'TTL (Time to Live)', formula: 'How long before cache entry expires and must be re-fetched' },
    ],
    freqTypes: [
      {
        type: 'Design caching strategy for a user profile system',
        approach: 'Choose pattern, TTL, eviction, and invalidation strategy.',
        example: {
          q: '100M users. Profile pages read 1000× more than written. How to cache user profiles?',
          steps: [
            'Pattern: Cache-aside (only cache profiles that are actually requested).',
            'Cache key: "user:{user_id}". Value: serialized user profile JSON.',
            'TTL: 1 hour (profiles don\'t change often; 1h stale is acceptable).',
            'On profile update: invalidate cache entry immediately (cache.delete("user:{id}")).',
            'Eviction: LRU (active users stay cached, inactive ones get evicted naturally).',
            'Estimated cache size: if 10M active users × 2KB profile = 20GB. Redis cluster can handle this.',
          ],
          answer: 'Cache-aside with 1h TTL, LRU eviction, immediate invalidation on writes. Redis cluster for 20GB dataset.',
        },
      },
    ],
  },


  // ============================================================
  // 6. DISTRIBUTED SYSTEMS
  // ============================================================
  sd_distributed: {
    title: 'Distributed Systems',
    why: 'Consistent hashing, distributed locking, leader election, and consensus are advanced topics that separate senior engineers from juniors. These mechanisms appear in every large-scale system design.',
    concepts: [
      {
        name: 'Consistent Hashing',
        body: `Consistent hashing solves the problem of adding or removing servers from a distributed system WITHOUT reshuffling all data.

The traditional problem:
  You have 3 cache servers. key maps to server via: server = hash(key) % 3.
  If you add a 4th server: server = hash(key) % 4.
  Almost ALL keys now map to different servers → massive cache invalidation!
  In a distributed cache: this means your origin suddenly gets hit with all requests.

Consistent hashing solution:
  Imagine a ring (circle) with positions 0 to 2^32 - 1.
  Hash each SERVER to a position on the ring.
  Hash each KEY to a position on the ring.
  A key is assigned to the FIRST SERVER clockwise from its position.

Adding a server:
  Only the keys between the new server and its predecessor move.
  Other keys remain with their servers.
  Typically only k/n keys move (k = total keys, n = number of servers).

Removing a server:
  Only keys on that server move to the next server clockwise.
  All other keys stay.

Virtual nodes:
  Problem: with few servers, ring distribution may be uneven (server A gets 70% of keys).
  Solution: each physical server has multiple virtual nodes on the ring (e.g., 150 virtual nodes each).
  This gives much more even distribution.

Real uses: Amazon DynamoDB, Apache Cassandra, Redis Cluster, Memcached clients.`,
        ascii: `Consistent Hashing Ring:

         0
    S3 ●───────────● S1
      /               \\
     /    K2●   K1●   \\
    /                   \\
   K3●         ●K4       \\
    \\         S2●       /
     \\                 /
      \\───────────────/
    2^32-1

  K1 → next server clockwise = S1
  K2 → next server clockwise = S1
  K3 → next server clockwise = S3
  K4 → next server clockwise = S2

  Add Server S4 between S3 and S1:
  Only K3 moves from S3 to S4.
  K1, K2, K4 stay on their servers. ✓`,
      },
      {
        name: 'Distributed Locking',
        body: `A distributed lock ensures that only ONE instance of a distributed system performs a critical operation at a time.

Why do you need distributed locks?
  In a single-server system, a mutex or synchronized block prevents concurrent access.
  In a distributed system (10 app servers), multiple instances might concurrently try to:
    Send a scheduled email exactly once.
    Process a payment exactly once.
    Refresh a cache exactly once (prevent thundering herd).

Redis-based distributed lock (Redlock):
  1. Try to acquire lock: SET lock_key unique_id NX EX 30 (Set if Not Exists, Expires in 30s).
  2. If SET returns OK → lock acquired. Proceed with critical section.
  3. After work: release lock: DEL lock_key (only if unique_id matches — don't delete someone else's lock).
  4. If SET returns nil → lock held by another process. Retry or fail.

The unique_id is critical for correct release:
  Without it: Process A acquires lock. Lock expires (slow processing). Process B acquires lock.
  Process A finishes, deletes the lock → just deleted B's lock!
  Solution: only delete if the value equals your unique_id (use Redis Lua script for atomicity).

Lock expiry (TTL):
  Always set a TTL! Without it, if the process crashes, the lock is held forever.
  TTL = max expected critical section duration + safety margin.

Redlock algorithm (for stronger guarantees with multiple Redis nodes):
  Use N Redis masters (typically 5) independently.
  Acquire lock on majority (3 of 5). If you have majority, you hold the lock.
  Resistant to single Redis node failure.`,
        ascii: `Distributed Lock Flow:

  App Instance 1:               Redis:
  SET lock:payment NX EX 30    SET returns OK → lock acquired
  Process payment ──────────────────────────────────────►
  DEL lock:payment ────────────────────────────────────►
                  
  App Instance 2 (trying simultaneously):
  SET lock:payment NX EX 30    SET returns nil → ALREADY LOCKED
  Wait and retry... ─────────────────────────────────────►
  (after App1 deletes lock)
  SET lock:payment NX EX 30    OK → now acquired ────────►`,
      },
      {
        name: 'Leader Election',
        body: `In a distributed system with multiple identical nodes, one node often needs to be the LEADER to coordinate activities:
  Only the leader sends scheduled emails.
  Only the leader runs the database compaction job.
  Only the leader writes to the primary database.

Without leader election: multiple nodes might all try to do the same thing → duplicates, conflicts.

Why not manually designate a leader?
  The designated leader might crash → the system stops.
  Need automatic re-election when the leader fails.

Leader Election algorithms:

Bully Algorithm:
  When a node detects the leader is down, it starts an election.
  Sends ELECTION message to all higher-ID nodes.
  If no higher node responds → this node becomes leader, announces COORDINATOR.
  If a higher node responds → it takes over the election.
  Simple but creates lots of messages. "Bully" = highest ID always wins.

Raft (most practical modern algorithm):
  Used by etcd, CockroachDB, TiKV.
  Three server states: Follower, Candidate, Leader.
  Heartbeats: Leader periodically sends heartbeats to all followers.
  Election timeout: If follower doesn't hear heartbeat in a random timeout period, it becomes Candidate.
  Candidate requests votes from all other nodes. If majority votes → becomes Leader.
  Only nodes with up-to-date log can win (prevents losing committed data).

ZooKeeper / etcd:
  Distributed coordination services. Use internally Paxos or Raft.
  Services register as candidates → ZooKeeper elects the leader → notifies all.
  Used by Kafka (for controller election), HBase, many others.`,
        ascii: `Raft Leader Election:

  Normal operation:
  [Leader] ──heartbeat──► [Follower1]
           ──heartbeat──► [Follower2]
           ──heartbeat──► [Follower3]

  Leader crashes:
  [DEAD]   ✗             [Follower1] (election timeout fires!)
                         [Follower2]
                         [Follower3]

  Follower1 starts election (becomes Candidate):
  [Candidate1] ──RequestVote──► [Follower2] → votes for 1
               ──RequestVote──► [Follower3] → votes for 1

  Candidate1 has majority (3 votes including self) → New Leader!
  [Leader (was F1)] ──heartbeat──► [Follower2]
                    ──heartbeat──► [Follower3]`,
      },
      {
        name: 'Heartbeats & Health Monitoring',
        body: `Heartbeats are periodic signals sent to indicate that a node is alive and functioning.

The concept:
  Just like a heartbeat in medicine, a missing heartbeat = something is wrong.
  Node A sends a "I'm alive" message to Node B every N seconds.
  If Node B doesn't hear from A for M×N seconds → B considers A dead.

Uses of heartbeats:
  Leader election: followers detect when leader stopped sending heartbeats.
  Load balancer: server sends heartbeat to load balancer. Stop → removed from pool.
  Service discovery: instances send heartbeats to registry. Stop → deregistered.
  Peer-to-peer clusters: nodes gossip heartbeats to detect cluster membership.

Gossip Protocol:
  Each node periodically sends its health information to a RANDOM subset of other nodes.
  Nodes propagate the information further (like gossip spreading).
  Eventual consistency of health information — no central coordinator needed.
  Highly resilient: no single point of failure for health tracking.
  Used by: Cassandra, Amazon DynamoDB, Redis Cluster.

Phi Accrual Failure Detector (used by Akka, Cassandra):
  Instead of binary alive/dead, calculates a φ (phi) value based on heartbeat inter-arrival times.
  Higher φ = more suspicion that node is dead.
  Application sets a threshold (e.g., φ > 8 → treat as dead).
  Adapts to network variance — doesn't falsely declare nodes dead during slow periods.`,
      },
      {
        name: 'Distributed Transactions',
        body: `A distributed transaction spans multiple databases or services and must ensure ACID properties across all of them.

Why is this hard?
  In a single database: ACID is guaranteed by the database.
  Across multiple services/databases: there's no central coordinator — partial failures possible.
  
  Example: user buys a product.
    Service A: deduct from user's balance.
    Service B: decrease inventory.
    Service C: create an order.
  
  What if A and B succeed but C crashes? User paid, inventory decreased, but no order.

Two-Phase Commit (2PC):
  Phase 1 (Prepare):
    Coordinator asks all participants: "Can you commit?"
    Each participant executes the transaction locally (but doesn't commit yet).
    Each responds: YES (prepared) or NO (abort).
  
  Phase 2 (Commit or Abort):
    If ALL said YES: Coordinator sends COMMIT to all → all commit.
    If ANY said NO: Coordinator sends ABORT to all → all roll back.
  
  Guarantees atomicity across distributed services.
  Problems:
    Coordinator failure → participants blocked in prepared state indefinitely.
    Slow: two round trips + blocking behavior.
  
  Use: database federations, XA transactions. Rarely in microservices.

SAGA Pattern (preferred for microservices):
  Break the distributed transaction into a sequence of LOCAL transactions.
  Each local transaction publishes an event triggering the next step.
  If a step fails: run COMPENSATING transactions to undo previous steps.
  
  Example:
    1. OrderService creates order → publishes OrderCreated.
    2. PaymentService charges card → publishes PaymentSucceeded.
    3. InventoryService decrements stock → publishes InventoryReserved.
    
  If step 3 fails (out of stock):
    InventoryService publishes InventoryFailed.
    PaymentService compensates: refunds the charge.
    OrderService compensates: cancels the order.`,
        ascii: `Two-Phase Commit:

  Coordinator          Service A    Service B    Service C
      │──── Prepare ───────►│           │           │
      │──── Prepare ────────────────────►│           │
      │──── Prepare ─────────────────────────────────►│
      │◄─── YES ────────────│           │           │
      │◄─── YES ─────────────────────────│           │
      │◄─── YES ──────────────────────────────────────│
      │──── COMMIT ─────────►│           │           │
      │──── COMMIT ─────────────────────►│           │
      │──── COMMIT ──────────────────────────────────►│

  All commit atomically OR all roll back.`,
      },
    ],
    formulas: [
      { label: 'Consistent hashing key movement when adding node', formula: 'Only k/n keys move (k=total keys, n=servers)' },
      { label: 'Redis distributed lock', formula: 'SET key value NX EX seconds' },
      { label: 'Raft majority', formula: 'Need (n/2)+1 votes for leader election (majority of n nodes)' },
    ],
    freqTypes: [
      {
        type: 'Why consistent hashing instead of simple modulo hashing?',
        approach: 'Show the key redistribution problem and how consistent hashing solves it.',
        example: {
          q: 'You have 3 cache servers. You add a 4th. With modulo (key%n), how many keys move? With consistent hashing?',
          steps: [
            'Modulo hash(key)%3: adding server 4 → hash(key)%4. Every key that satisfies hash%3≠hash%4 moves.',
            'On average, 75% of all keys map to different servers → massive cache miss storm.',
            'Consistent hashing: only the keys between the new server and its predecessor on the ring move.',
            'With 3→4 servers: approximately 1/4 (25%) of keys move. All others stay.',
            'With virtual nodes: distribution is even and only ~25% of keys move on average.',
          ],
          answer: 'Modulo: ~75% of keys move (catastrophic). Consistent hashing: ~1/n keys move (minimal disruption).',
        },
      },
    ],
  },


  // ============================================================
  // 7. MESSAGING SYSTEMS
  // ============================================================
  sd_messaging: {
    title: 'Messaging Systems',
    why: 'Message queues and event streaming decouple services, enabling async processing, retry logic, and resilience. Kafka, RabbitMQ, dead letter queues, and retry mechanisms are core to every large-scale system design.',
    concepts: [
      {
        name: 'Message Queues',
        body: `A message queue is a form of asynchronous communication where messages are sent to a queue and processed by consumers independently.

Without message queue — SYNCHRONOUS:
  User uploads a photo → your server resizes it (10 seconds) → returns response.
  User waits 10 seconds. Server is blocked. If resize fails, upload fails.

With message queue — ASYNCHRONOUS:
  User uploads photo → server saves raw file → puts "resize this" message in queue → immediately returns "upload successful."
  Background worker picks up message from queue → resizes photo.
  User didn't wait. Server wasn't blocked. If resize fails, retry without losing the upload.

Key components:
  Producer: puts messages into the queue.
  Queue: a persistent, ordered buffer of messages.
  Consumer: reads and processes messages from the queue.
  Message: a unit of data (JSON, binary).
  Acknowledgment: consumer signals successful processing → message deleted from queue.

Key properties:
  Persistence: messages survive crashes (stored on disk).
  Durability: once message is acknowledged, it's not lost.
  Ordering: FIFO within a queue (usually).
  At-least-once delivery: message may be delivered more than once (consumer must be idempotent).
  At-most-once delivery: message delivered once but might be lost if consumer crashes.
  Exactly-once delivery: hardest to achieve — requires transactional semantics.

Use cases:
  Background job processing (image resizing, email sending, report generation).
  Decoupling services (producer doesn't know about consumers).
  Rate smoothing (absorb traffic spikes — workers process at their own pace).
  Task queues (work distribution across multiple workers).

Popular queues: RabbitMQ, Amazon SQS, ActiveMQ, Redis (as simple queue).`,
        ascii: `Message Queue Pattern:

  Producer:                Queue:              Consumers:
  ┌───────────┐           ┌────────────────┐  ┌───────────┐
  │ Upload    │─ send ───►│ [Msg1][Msg2]   │─►│ Worker 1  │
  │ Service   │           │ [Msg3][Msg4]   │  │ (resize)  │
  └───────────┘           │ [Msg5]...      │  └───────────┘
                          └────────────────┘  ┌───────────┐
  Producer returns                        ───►│ Worker 2  │
  immediately after                           │ (resize)  │
  enqueuing.                                  └───────────┘
  
  Workers process at their own pace.
  If Worker 1 crashes, message stays in queue → Worker 2 picks it up.`,
      },
      {
        name: 'Publish-Subscribe (Pub/Sub)',
        body: `Pub/Sub is a messaging pattern where publishers send messages to TOPICS (not directly to consumers), and multiple subscribers receive copies independently.

Queue vs Pub/Sub:
  Queue: one message → one consumer (competing consumers).
  Pub/Sub: one message → ALL subscribers (fan-out).

How it works:
  Publisher publishes "OrderPlaced" event to the "orders" topic.
  InventoryService is subscribed to "orders" → receives OrderPlaced.
  NotificationService is subscribed to "orders" → also receives OrderPlaced.
  AnalyticsService is subscribed to "orders" → also receives OrderPlaced.
  All three get independent copies of the SAME event.

Benefits:
  Publishers don't know who the subscribers are — true decoupling.
  Add a new subscriber without changing the publisher.
  Fan-out: one event triggers many downstream actions simultaneously.

Apache Kafka (the dominant pub/sub platform):
  Topic: named channel where messages are published.
  Partition: a topic is divided into partitions for parallelism. Each partition is an ordered log.
  Broker: a Kafka server storing topics.
  Producer: writes messages to topics.
  Consumer Group: a group of consumers. Each partition is assigned to ONE consumer in the group.
    Enables parallel processing: 4 partitions × 4 consumers = 4× throughput.
    Messages within a partition are processed in order.
  Offset: position in the partition. Consumers track their offset.
  Retention: Kafka retains messages for a configured time (7 days). Consumers can replay history!
  
  Kafka is NOT just a queue — it's a distributed, persistent, replayable event log.`,
        ascii: `Pub/Sub vs Queue:

  QUEUE (one consumer gets message):
  Publisher ──► [Queue] ──► Consumer A  (Consumer B doesn't get it)

  PUB/SUB (all subscribers get message):
  Publisher ──► [Topic] ──► Consumer A (Inventory Svc)
                        ──► Consumer B (Notification Svc)
                        ──► Consumer C (Analytics Svc)

  Kafka Topic with 3 partitions, 2 consumer groups:
  
  Topic "orders":
  Partition 0: [M1][M4][M7]...
  Partition 1: [M2][M5][M8]...
  Partition 2: [M3][M6][M9]...
  
  Group "inventory":     Group "analytics":
  Consumer A → P0        Consumer X → P0
  Consumer B → P1        Consumer Y → P1
  Consumer C → P2        Consumer Z → P2
  
  Each group gets ALL messages independently.`,
      },
      {
        name: 'Retry Mechanisms & Dead Letter Queue',
        body: `Consumer failures happen. The message system must handle them gracefully.

What happens when a consumer fails to process a message?
  Consumer processes message → throws exception → doesn't send acknowledgment.
  Queue sees no ACK → message becomes visible again → another consumer picks it up → retries.

Retry strategies:

Immediate retry:
  Retry as soon as the message fails.
  Bad for transient failures (like a DB that's briefly overloaded) — retrying immediately just makes it worse.

Retry with exponential backoff:
  Wait before retrying. Double the wait time with each failure.
  Attempt 1: process → fail. Retry in 1 second.
  Attempt 2: fail. Retry in 2 seconds.
  Attempt 3: fail. Retry in 4 seconds.
  Attempt 4: fail. Retry in 8 seconds.
  Gives the downstream service time to recover. Much gentler.

Maximum retry limit:
  After N retries, the message is moved to the DEAD LETTER QUEUE (DLQ).
  Prevents a poison pill message from looping forever and blocking the queue.

Dead Letter Queue (DLQ):
  A separate queue where messages go after exceeding maximum retries.
  The messages there need manual intervention (bug fix, data correction).
  Engineers monitor the DLQ as part of operations.
  Once the root cause is fixed, messages can be reprocessed (re-queued).
  
  Example: a malformed order message crashes the payment processor every time.
  After 5 retries → message goes to payments-DLQ.
  Engineer investigates → finds bug in order data format → fixes consumer.
  Re-queues message from DLQ → successfully processes.

Idempotent consumers:
  Since messages can be retried (at-least-once delivery), consumers MUST be idempotent.
  Idempotent: processing the same message twice produces the same result as processing it once.
  Example: "deduct ₹100 from wallet for order #123" must check if it already processed order #123.`,
        ascii: `Retry flow with DLQ:

  Message arrives at Consumer
         │
    Process message
         │
    Success? ──YES──► ACK → Message deleted ✓
         │
         NO (exception)
         │
    Retry count < max?
         │
    YES ──► Wait (exponential backoff) ──► Retry
         │
         NO (max retries exceeded)
         │
    ──────────────────────────────────► Dead Letter Queue
                                        (human review needed)`,
      },
      {
        name: 'Event Streaming',
        body: `Event streaming is a paradigm where events are continuously produced, stored durably, and consumed in real-time or replayed later.

Traditional messaging vs Event Streaming:
  Traditional queue: messages deleted after consumption. Can't replay.
  Event streaming (Kafka): events stored durably. Multiple consumers. Can replay from beginning.

Key concept — the event log:
  An append-only, ordered, immutable sequence of events.
  Every change to state is recorded as an event.
  The current state = result of replaying all events from the beginning.
  This is the foundation of Event Sourcing.

Use cases:
  Real-time analytics: stream events to ClickHouse/BigQuery for instant analysis.
  Event sourcing: derive application state from event history.
  Change Data Capture (CDC): database changes streamed to consumers (Debezium + Kafka).
  Log aggregation: all application logs streamed to Kafka → ingested by Elasticsearch.
  Stream processing: Kafka Streams, Apache Flink process events in real-time.
    "For each order event in the last 5 minutes, compute total revenue" — real-time window computation.

Kafka Streams / Flink operations:
  Filter: only pass events matching a condition.
  Map: transform event (parse, enrich, convert format).
  Aggregate: windowed counts, sums, averages over time windows.
  Join: join two event streams (e.g., enrich order events with user data).`,
      },
    ],
    formulas: [
      { label: 'Kafka partitions = max consumers', formula: 'Number of consumers in a group ≤ number of partitions' },
      { label: 'Exponential backoff', formula: 'wait_time = base_delay × 2^attempt + random_jitter' },
      { label: 'Idempotency key', formula: 'Unique ID per operation; consumer checks if already processed before acting' },
    ],
    freqTypes: [
      {
        type: 'Why use a message queue instead of direct HTTP calls between services?',
        approach: 'Decoupling, resilience, rate smoothing, retry handling.',
        example: {
          q: 'Order service directly calls Payment service and Email service via HTTP. What problems? How to fix?',
          steps: [
            'Problem 1: If Payment service is slow, Order service request times out → order appears failed to user.',
            'Problem 2: If Email service is down, entire order process fails just because email couldn\'t send.',
            'Problem 3: Tight coupling — Order service must know URLs and interfaces of downstream services.',
            'Fix: Order service publishes OrderPlaced to message queue, returns success to user immediately.',
            'Payment and Email services consume from queue independently with their own retry logic.',
            'Email service down? Messages queue up, processed when it recovers. Order is not affected.',
          ],
          answer: 'Queue decouples services, provides resilience, enables async processing, handles retries automatically.',
        },
      },
    ],
  },


  // ============================================================
  // 8. RELIABILITY & MONITORING
  // ============================================================
  sd_reliability: {
    title: 'Reliability & Monitoring',
    why: 'A system is only as good as your ability to detect and respond to problems. Circuit breakers, monitoring, logging, and alerting are what separate production-grade systems from prototypes. Every senior engineering interview tests operational knowledge.',
    concepts: [
      {
        name: 'Logging',
        body: `Logging is recording events that happen in a system for troubleshooting, auditing, and analysis.

Log levels (from least to most severe):
  DEBUG: detailed diagnostic info. Only enabled during development/debugging.
  INFO:  normal operational events. "User logged in", "Order processed".
  WARN:  something unexpected but system is still functioning. "Retry 2 of 3".
  ERROR: a failure occurred but the system can recover. "Payment failed, user will retry".
  FATAL: a critical failure. "Database connection lost, service shutting down".

What to log:
  Every request: timestamp, method, path, user ID, response code, latency.
  Business events: order placed, payment succeeded, user registered.
  Errors: full stack trace, request context, environment state.
  Security events: login attempts, permission denials, suspicious patterns.

What NOT to log:
  Passwords, credit card numbers, PII (personally identifiable information).
  Debug logs in production (too verbose, performance impact).

Structured logging:
  Log in JSON format instead of plain text.
  {timestamp: "2024-01-01", level: "ERROR", userId: "u123", orderId: "o456", message: "Payment failed", errorCode: 402}
  Machine-readable → easily searchable and filterable by log management systems.

Centralized logging (ELK Stack / EFK):
  Application servers send logs to a central aggregation system.
  Elasticsearch: stores and indexes logs.
  Logstash / Fluentd: log collection and transformation.
  Kibana: visualization and search interface.
  
  AWS alternatives: CloudWatch Logs, Splunk, Datadog Logs.`,
        ascii: `Centralized Logging:

  App Server 1 ─┐
  App Server 2 ─┤──► Fluentd/Logstash ──► Elasticsearch ──► Kibana
  App Server 3 ─┘    (collect & parse)     (index & store)   (search & visualize)

  Engineer searches:
  "All ERROR logs for user u123 in the last 24 hours"
  → Kibana queries Elasticsearch → shows relevant log entries instantly`,
      },
      {
        name: 'Monitoring & Metrics',
        body: `Monitoring means CONTINUOUSLY MEASURING system behavior so you can detect and respond to problems.

Types of metrics:

System metrics (infrastructure):
  CPU utilization, memory usage, disk I/O, network bandwidth.
  "My app server's CPU is at 98%" → scale up or find the cause.

Application metrics (business KPIs):
  Request rate (RPS), error rate, latency percentiles (p50, p95, p99).
  "Error rate jumped from 0.1% to 5%" → something is wrong.

Business metrics:
  Orders per minute, active users, conversion rate, revenue.
  "Orders dropped 30% in the last hour" → investigate.

The Four Golden Signals (Google SRE):
  Latency: how long requests take (track p50, p95, p99 — NOT just average).
  Traffic: requests per second (how much demand is the system receiving).
  Errors: rate of requests that fail (HTTP 5xx, timeouts, exceptions).
  Saturation: how "full" your service is (CPU %, queue depth, memory %).

Percentiles vs averages:
  Average hides outliers. p99 latency = 99% of requests faster than this value.
  If average latency = 100ms but p99 = 5000ms → 1% of users wait 5 seconds.
  That 1% could be 10,000 users. You'd never see this from the average.

Monitoring tools:
  Prometheus: time-series metrics collection and alerting. Pull-based (scrapes endpoints).
  Grafana: visualization dashboards for metrics from Prometheus, InfluxDB, etc.
  Datadog: full-stack monitoring as a service.
  AWS CloudWatch: AWS-native monitoring.`,
        ascii: `Metrics Pipeline:

  App Servers ─► Prometheus ─► Grafana (dashboards)
  (expose /metrics)  (collect)       │
                         │           └──► Alerts
                    InfluxDB         (PagerDuty, Slack)
                 (time-series DB)

  Key dashboard: 
  [RPS chart] [Error Rate %] [p50/p95/p99 Latency] [CPU %] [DB connections]
  
  Alert rules:
  IF error_rate > 1% for 5 minutes → page on-call engineer
  IF p99_latency > 2000ms → alert Slack
  IF CPU > 85% for 10 minutes → auto-scale or alert`,
      },
      {
        name: 'Alerting & Health Checks',
        body: `Alerting notifies the right people when something goes wrong, before users notice.

Good alert design:
  Alert on SYMPTOMS (user-visible problems), not causes.
  "Error rate > 1%" is better than "Redis memory > 80%" (alert on what users feel).
  Alert when action is required. Silence noisy, un-actionable alerts.
  
  Alert fatigue: too many alerts → engineers ignore them → real problem missed.
  Fix: ruthlessly prune alerts. Only page when someone MUST wake up.

SLO-based alerting:
  Define SLOs (e.g., 99.9% of requests succeed, 95% within 200ms).
  Alert when you're burning through your error budget too fast.
  "At current error rate, you'll exhaust your monthly error budget in 2 hours" → wake up now.

Health Checks:
  Every service exposes a /health endpoint.
  Returns: HTTP 200 (healthy) or HTTP 500/503 (unhealthy).
  Can include details: {"status": "healthy", "db": "connected", "redis": "connected", "version": "1.2.3"}.
  
  Liveness probe: "Is this service alive?" If no → restart the container.
  Readiness probe: "Is this service ready to receive traffic?" If no → remove from load balancer pool.
  
  Kubernetes uses these:
    livenessProbe: HTTP GET /health every 10s. If fails 3 times → kill and restart pod.
    readinessProbe: HTTP GET /ready every 5s. If fails → remove from service endpoints.`,
      },
      {
        name: 'Circuit Breaker Pattern',
        body: `The Circuit Breaker prevents cascading failures in distributed systems by stopping calls to a failing service.

The problem — cascading failure:
  Order Service calls Payment Service.
  Payment Service is slow/failing.
  Order Service threads pile up waiting for Payment Service.
  Order Service becomes unresponsive.
  API Gateway waits for Order Service → also piles up.
  Now the entire system is down, starting from one failing service!

Circuit Breaker solution:
  Monitor calls to a downstream service.
  When failure rate exceeds threshold → "trip" the circuit (OPEN state).
  While circuit is OPEN → immediately fail calls (no waiting) with a fallback.
  After a timeout → try a few calls again (HALF-OPEN state).
  If successful → close circuit. If still failing → open again.

Three states:
  CLOSED (normal): requests flow through. Track success/failure rate.
    If failure rate > threshold (e.g., 50% failures) → trip to OPEN.
  
  OPEN (failing): all calls immediately fail-fast with an error.
    No requests go to the failing service.
    Wait for recovery timeout (e.g., 30 seconds).
    After timeout → move to HALF-OPEN.
  
  HALF-OPEN (testing recovery): allow a limited number of requests through.
    If requests succeed → close circuit (service recovered).
    If requests fail → open circuit again (still broken).

Fallback behavior when circuit is OPEN:
  Return cached data (stale but better than nothing).
  Return a default response.
  Queue the request for later retry.
  Show a graceful error message ("Payment is temporarily unavailable, please try again").

Implementations: Hystrix (Netflix, now legacy), Resilience4j (Java), Polly (.NET).`,
        ascii: `Circuit Breaker States:

  CLOSED ──(failure_rate > 50%)──► OPEN
     ↑                               │
     │                         30s timeout
     │                               │
  (success)                          ↓
     │                           HALF-OPEN
     └──────────────────────────────/│
                    (limited requests)│
                                      │
                    still failing? ──► OPEN
  
  CLOSED State: [Order Svc] ──► [Payment Svc]  (normal)
  OPEN State:   [Order Svc] ──X [Payment Svc]  (fail fast!)
                             ↓
                    Return cached/default response immediately`,
      },
    ],
    formulas: [
      { label: 'Error budget', formula: '1 − SLO. For 99.9% SLO: error budget = 0.1% of requests (8.7 hours/year)' },
      { label: 'Circuit breaker failure threshold', formula: 'Trip when failure_rate > N% in last M requests/seconds' },
    ],
    freqTypes: [
      {
        type: 'Why track p99 latency instead of average?',
        approach: 'Show how average hides tail latency that affects real users.',
        example: {
          q: '10 requests: 9 take 10ms, 1 takes 5000ms. Average = 50×10+5000/10=509ms. p99=5000ms. Which tells the truth?',
          steps: [
            'Average: (9×10 + 5000) / 10 = 5090/10 = 509ms.',
            'Average suggests "the system is slow" but 90% of users had 10ms experience.',
            'p99 = 5000ms: "1% of users wait 5 seconds." — identifies the real outlier.',
            'At 100K requests/min: 1% = 1000 users/min waiting 5 seconds.',
            'Average would suggest optimizing for 509ms (misleading). p99 correctly targets the 5-second outlier.',
          ],
          answer: 'Average hides tail latency. p99 reveals that 1% of users have terrible experience. Always track percentiles for user-facing latency.',
        },
      },
    ],
  },

  // ============================================================
  // 9. SECURITY BASICS
  // ============================================================
  sd_security: {
    title: 'Security Basics',
    why: 'Security is not optional. Authentication, authorization, JWT, HTTPS, and encryption basics appear in every system design interview. You must explain how to secure a system without deep crypto knowledge.',
    concepts: [
      {
        name: 'Authentication',
        body: `Authentication answers: "Who are you?" — verifying the identity of a user or system.

NOT the same as Authorization ("What are you allowed to do?").

Authentication methods:

1. Password-based (most common):
   User provides username + password.
   Server hashes the password (bcrypt, Argon2) and compares to stored hash.
   NEVER store plain-text passwords. NEVER use MD5 or SHA1 for passwords.
   bcrypt intentionally slow → makes brute-force attacks expensive.

2. Multi-Factor Authentication (MFA):
   Something you know (password) + something you have (phone) + something you are (fingerprint).
   TOTP (Time-based One-Time Password): Google Authenticator.
   SMS OTP: send code to phone (weaker — SIM swapping attacks).
   Hardware keys: YubiKey, FIDO2 (strongest).

3. OAuth 2.0 / Social Login:
   "Login with Google/GitHub/Facebook."
   User authenticates with the identity provider (Google).
   Your app receives an access token, not the password.
   You verify the token with Google to get user info.
   You don't handle passwords at all.

4. API Key Authentication:
   A long random string given to developers.
   Sent in request headers: Authorization: ApiKey sk-1234567890abcdef.
   Easy to implement. Rotate/revoke keys per client.
   No user identity — identifies the application, not the user.

5. Certificate-based (mTLS):
   Both client and server present certificates (mutual TLS).
   Used for service-to-service authentication in microservices.`,
        ascii: `Authentication flow — Password + JWT:

  User ──── POST /login {email, password} ────► Auth Service
  Auth Service:
    1. Find user by email in DB
    2. bcrypt.verify(password, stored_hash)
    3. If match: generate JWT token
    4. Return JWT
  
  User ──── GET /profile {Authorization: Bearer JWT} ──► API
  API:
    1. Verify JWT signature
    2. Check expiry
    3. Extract userId from JWT claims
    4. Return user's profile`,
      },
      {
        name: 'JWT — JSON Web Tokens',
        body: `JWT (JSON Web Token) is a compact, self-contained token for securely transmitting information between parties.

Structure: Header.Payload.Signature (three parts separated by dots).

Header: {"alg": "HS256", "typ": "JWT"} → base64 encoded.
Payload (claims): {"sub": "user123", "name": "Alice", "role": "admin", "exp": 1735689600} → base64 encoded.
Signature: HMACSHA256(base64(header) + "." + base64(payload), secret_key).

How JWT works:
  Server creates JWT on login, signs it with a secret key.
  Server sends JWT to client. Client stores it (cookie or localStorage).
  Client sends JWT with every request (Authorization: Bearer <token>).
  Server VERIFIES signature (using secret key) → if valid, trust the claims.
  Server does NOT need to look up the database for every request!

JWT advantages:
  Stateless: server doesn't store sessions → horizontal scaling is easy.
  Self-contained: user info is IN the token (no DB lookup per request).
  Portable: works across services and domains.

JWT disadvantages:
  Cannot be revoked before expiry (without a blacklist).
  If secret key is stolen → all tokens can be forged.
  Tokens get stale (user deactivated, role changed, but old token still valid until expiry).

Best practices:
  Short expiry for access tokens (15 minutes).
  Use refresh tokens (long-lived, stored securely server-side) to get new access tokens.
  Sign with RS256 (asymmetric) for multi-service architectures.
  Store in httpOnly cookies (not localStorage) to prevent XSS theft.`,
        ascii: `JWT Structure:

  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
                    .
  eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkFsaWNlIiwicm9sZSI6ImFkbWluIiwiZXhwIjoxNzM1Njg5NjAwfQ
                    .
  SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

  Decode header:   {"alg": "HS256", "typ": "JWT"}
  Decode payload:  {"sub": "user123", "name": "Alice", "role": "admin", "exp": 1735689600}
  Signature:       prevents tampering (can't change "role":"user" to "admin" without the key)`,
      },
      {
        name: 'Authorization',
        body: `Authorization answers: "What are you allowed to do?" — controlling access to resources.

RBAC — Role-Based Access Control:
  Users are assigned ROLES. Roles have PERMISSIONS. Users inherit permissions through roles.
  
  Example: 
    Roles: Admin, Editor, Viewer.
    Admin: read, write, delete, manage users.
    Editor: read, write.
    Viewer: read only.
    
    User Alice has role Editor → can read and write, not delete.
    User Bob has role Admin → can do everything.
  
  Simple, widely understood. Works for most applications.

ABAC — Attribute-Based Access Control:
  Access decisions based on ATTRIBUTES of the user, resource, and environment.
  More flexible than RBAC but more complex.
  
  Example: "Doctors can view patient records if they are the treating physician OR are in the same department."
  "Users can edit posts if they are the author AND the post is not locked AND they created it within 24 hours."

ACL — Access Control List:
  For each resource, explicitly list who can do what.
  user123: read, write.
  user456: read.
  
  Fine-grained. Used in file systems, S3 bucket policies.

Common authorization patterns:
  Check permission early (at API gateway or service entry point).
  Return 403 Forbidden (not 401) when authenticated but not authorized.
  Never expose sensitive data even in error responses.`,
      },
      {
        name: 'Session Management & HTTPS',
        body: `SESSION MANAGEMENT:
  HTTP is stateless — each request is independent.
  Sessions allow stateful interactions (user stays "logged in" across requests).

  Server-Side Sessions:
    Session data stored on the server (memory or Redis).
    Client receives a session ID (opaque random string) in a cookie.
    Each request: server looks up session by session ID → gets user context.
    
    Pros: can revoke sessions instantly (delete from server store).
    Cons: server must store all sessions → scaling requires distributed session store (Redis).

  Client-Side Sessions (JWT):
    Session data stored in the token on the client.
    Pros: stateless, scalable.
    Cons: can't revoke until expiry.

  Cookie security attributes:
    HttpOnly: JavaScript cannot access this cookie (prevents XSS session theft).
    Secure: cookie only sent over HTTPS.
    SameSite=Strict/Lax: prevents cross-site request forgery (CSRF).

HTTPS (HTTP + TLS):
  All traffic is encrypted between client and server.
  Prevents:
    Eavesdropping: ISP, network operator can't read your requests.
    Man-in-the-middle: can't inject content or steal credentials.
  
  TLS certificates: issued by Certificate Authorities (CAs).
  Let's Encrypt: free automated TLS certificates (widely used for websites).
  
  Certificate Pinning: app trusts only specific certificates. Prevents MITM even with forged CA certs.
  HSTS (HTTP Strict Transport Security): header telling browsers to ALWAYS use HTTPS.`,
      },
      {
        name: 'Encryption Basics',
        body: `Encryption transforms readable data (plaintext) into unreadable data (ciphertext) that can only be read with the right key.

ENCRYPTION AT REST:
  Encrypts data stored on disk.
  If someone steals your hard drive, they can't read the data without the key.
  
  Full-disk encryption: OS encrypts everything (BitLocker, FileVault).
  Database encryption: PostgreSQL TDE, MySQL Enterprise Transparent Data Encryption.
  Application-level: encrypt specific sensitive fields before storing (credit cards).
  Cloud: AWS S3 encryption, RDS encryption.

ENCRYPTION IN TRANSIT:
  Encrypts data while it's moving over the network.
  TLS (HTTPS) is encryption in transit for web.
  VPN encrypts all network traffic.
  mTLS for service-to-service.

HASHING (one-way):
  SHA-256 for data integrity verification (checksums).
  bcrypt/Argon2 for passwords (intentionally slow to prevent brute force).
  Never use MD5 or SHA1 for security (cryptographically broken).

Key Management:
  Encryption is only as secure as your key storage.
  Don't hard-code keys in source code.
  Use environment variables, secrets managers (AWS Secrets Manager, HashiCorp Vault).
  Rotate keys periodically.

Common vulnerabilities to prevent:
  SQL Injection → use parameterized queries (never string concatenation for SQL).
  XSS (Cross-Site Scripting) → sanitize/escape user input in HTML.
  CSRF → use CSRF tokens or SameSite cookies.
  Broken Authentication → use MFA, rate limit login attempts.`,
      },
    ],
    formulas: [
      { label: 'JWT expiry', formula: 'Access token: 15min-1hr. Refresh token: 7-30 days.' },
      { label: 'Password hashing', formula: 'bcrypt cost factor 12 = ~300ms per hash (intentionally slow for security)' },
    ],
    freqTypes: [
      {
        type: 'Design authentication for a web application',
        approach: 'Cover: login flow, token storage, refresh tokens, logout.',
        example: {
          q: 'Design secure authentication for a web app with millions of users.',
          steps: [
            'Login: POST /auth/login → verify password with bcrypt → issue short-lived JWT (15min) + long-lived refresh token (7 days).',
            'JWT stored in httpOnly cookie (not localStorage — prevents XSS theft).',
            'Refresh token stored server-side (Redis) with user_id mapping.',
            'Every request: API validates JWT signature + expiry. No DB lookup needed.',
            'When JWT expires: client automatically calls /auth/refresh with refresh token → new JWT issued.',
            'Logout: delete refresh token from Redis → old JWTs expire naturally in 15 minutes.',
          ],
          answer: 'Short-lived JWT (15min) + server-stored refresh tokens (7d). httpOnly cookie for storage. Logout invalidates refresh token.',
        },
      },
    ],
  },


  // ============================================================
  // 10. DESIGN PATTERNS
  // ============================================================
  sd_patterns: {
    title: 'System Design Patterns',
    why: 'CQRS, Saga, Event Sourcing, and Strangler Pattern are architectural patterns for building scalable distributed systems. These appear in senior-level interviews and are the backbone of modern cloud-native architecture.',
    concepts: [
      {
        name: 'CQRS — Command Query Responsibility Segregation',
        body: `CQRS separates READ operations (queries) from WRITE operations (commands) into separate models.

Traditional CRUD: one model handles both reads and writes.
  Problem: reads and writes often have very different patterns:
    Reads: need denormalized, joined, pre-computed views. Optimized for SELECT.
    Writes: need normalized, consistent data. Optimized for INSERT/UPDATE.
  Using one model for both means compromising both.

CQRS solution:
  COMMAND side (writes): receive commands (PlaceOrder, UpdateProfile, SendMessage).
    Validates business rules. Writes to a normalized write model. Publishes events.
  QUERY side (reads): separate read models optimized for specific views.
    Denormalized, pre-joined data. Rebuilt from events.
    Can use different databases! Write: PostgreSQL. Read: Redis, Elasticsearch.

Benefits:
  Each side is optimized independently.
  Read models can be scaled independently (reads usually 10-100× more than writes).
  Multiple specialized read models for different views (mobile vs desktop vs admin).
  
Complexity:
  Two models to maintain. Eventual consistency between write and read.
  "Query model will be consistent in a few milliseconds."

CQRS is often combined with Event Sourcing:
  Commands produce events.
  Events update the write model.
  Events are projected into multiple read models.`,
        ascii: `CQRS Architecture:

  Client
    │
    ├──── Command (PlaceOrder) ──────────► Command Model (PostgreSQL)
    │                                              │
    │                                              │ publishes OrderPlaced event
    │                                              ▼
    │                                       Event Bus (Kafka)
    │                                              │
    │                                    ┌─────────┴─────────────┐
    │                                    ▼                        ▼
    │                            Read Model 1             Read Model 2
    │                         (Orders by user)         (Order details)
    │                           (Redis cache)            (Elasticsearch)
    │
    └──── Query (GetMyOrders) ──────────► Read Model 1 (Redis)`,
      },
      {
        name: 'Saga Pattern',
        body: `Saga manages distributed transactions across multiple services without 2PC.

Problem: An order involves Inventory, Payment, and Notification services. If Payment fails after Inventory reserved, how do you undo the reservation?

Saga = sequence of local transactions, each publishing an event. If a step fails, compensating transactions undo previous steps.

Two Saga approaches:

CHOREOGRAPHY (event-driven):
  No central coordinator. Each service publishes events and reacts to others.
  
  OrderService: OrderCreated event → 
  PaymentService: listens → PaymentProcessed event → 
  InventoryService: listens → StockReserved event → 
  DeliveryService: listens → DeliveryScheduled event → 
  
  If PaymentFailed event:
  OrderService: listens → cancels order.
  
  Pros: loose coupling, no single point of failure.
  Cons: hard to track the overall flow. Business logic scattered across services.

ORCHESTRATION (central coordinator):
  A Saga Orchestrator directs each step explicitly.
  
  Orchestrator: "InventoryService, reserve stock."
  InventoryService: "Done." 
  Orchestrator: "PaymentService, charge card."
  PaymentService: "Declined."
  Orchestrator: "InventoryService, release stock." (compensating transaction)
  Orchestrator: "OrderService, cancel order."
  
  Pros: clear flow, easy to see the state, centralized error handling.
  Cons: orchestrator is more complex, potential SPOF.`,
        ascii: `Saga Choreography for Order:

  Step 1: OrderService ─► OrderCreated event
  Step 2: PaymentService ─► PaymentProcessed event
  Step 3: InventoryService ─► StockReserved event
  Step 4: DeliveryService ─► DeliveryScheduled event ✓

  Failure at Step 2 (Payment declined):
  PaymentService ─► PaymentFailed event
  OrderService (listens) ─► cancels order
  (No inventory was reserved, no delivery needed)

  Failure at Step 3 (Out of stock):
  InventoryService ─► StockReservationFailed event
  PaymentService (listens) ─► refund payment
  OrderService (listens) ─► cancel order`,
      },
      {
        name: 'Event Sourcing',
        body: `Event Sourcing stores the STATE of the system as a sequence of EVENTS rather than current state.

Traditional approach: store current state.
  User "Alice" with balance 1000 → after transfer: balance becomes 700.
  Previous balance is gone.

Event Sourcing approach: store events.
  Event 1: AccountOpened {userId: "alice", initialBalance: 0}
  Event 2: MoneyDeposited {userId: "alice", amount: 1000}
  Event 3: MoneyTransferred {userId: "alice", amount: 300, to: "bob"}
  
  Current balance = replay all events: 0 + 1000 - 300 = 700. Same result!
  But now you have the COMPLETE HISTORY.

Benefits:
  Complete audit log: know every change, when it happened, why.
  Temporal queries: "What was Alice's balance on January 15?"  Just replay events up to that date.
  Debugging: reproduce bugs by replaying events.
  Event replay: rebuild new read models by replaying all events.
  Natural fit for CQRS: events update command model, project into read models.

Challenges:
  Eventually consistent read models (projections take time to update).
  Event schema evolution: old events must still be processable by new code.
  Snapshots needed for long event histories: store periodic snapshots to avoid replaying 1M events.

Use cases: banking, insurance, medical records, e-commerce (full order history).`,
        ascii: `Event Sourcing for Bank Account:

  Event Store (append-only):
  ┌─────────────────────────────────────────────────┐
  │ 1. AccountOpened {balance: 1000}                │
  │ 2. MoneyDeposited {amount: 500}                 │
  │ 3. MoneyWithdrawn {amount: 200}                 │
  │ 4. MoneyTransferred {amount: 300, to: bob}      │
  └─────────────────────────────────────────────────┘
  
  Current balance = replay: 1000 + 500 - 200 - 300 = 1000
  Balance on event 2 = 1000 + 500 = 1500
  
  Snapshot (optimization):
  After 1000 events, take a snapshot {balance: 950}.
  New events: apply only events 1001 onward to snapshot.`,
      },
      {
        name: 'Database Per Service & Strangler Pattern',
        body: `DATABASE PER SERVICE PATTERN:
  Each microservice has its OWN private database. No service can directly query another's database.
  
  Why:
    Tight data coupling causes the same problems as code coupling.
    If ServiceA's schema changes, ServiceB breaks.
    Can't independently choose the right database for each service.
  
  Implementation:
    Services communicate only through APIs (REST/gRPC) or events.
    If ServiceB needs data from ServiceA: it calls ServiceA's API.
    Data duplication is acceptable (ServiceB may cache a copy of what it needs).
  
  Challenges:
    Joins across services require API calls or event-driven data synchronization.
    Data consistency is eventual (not ACID across services).

STRANGLER FIG PATTERN:
  Migrate a monolith to microservices INCREMENTALLY by extracting functionality piece by piece.
  
  Named after the strangler fig tree that grows around a host tree and eventually replaces it.
  
  Process:
    1. Put a FACADE (proxy) in front of the monolith.
    2. Extract one feature as a new microservice (e.g., payment processing).
    3. Configure the facade to route payment requests to the new service.
    4. The monolith still handles everything else.
    5. Gradually extract more features (user service, notification service).
    6. Eventually, monolith is replaced entirely — safely removed.
  
  Benefits:
    No big-bang rewrite (very risky).
    System stays operational throughout the migration.
    Rollback is easy (repoint facade back to monolith).`,
        ascii: `Strangler Pattern migration:

  Phase 1:               Phase 2:               Phase 3:
  All traffic            New payment svc         More services extracted
  → Monolith             extracted
  
  Clients                Clients                Clients
     │                      │                      │
  Monolith               Facade/Proxy          Facade/Proxy
  (everything)           /         \\           /   |   \\
                        ↓           ↓          ↓   ↓   ↓
                     Payment     Monolith    Pay User Order
                      Svc       (rest of   Svc  Svc  Svc
                     (new)       it)
                                          [Monolith has nothing left → DELETE]`,
      },
    ],
    formulas: [
      { label: 'Saga compensating transaction', formula: 'For each successful step, have a compensating transaction that undoes it if later step fails' },
      { label: 'Event sourcing current state', formula: 'Current state = replay all events from snapshot_n to latest' },
    ],
    freqTypes: [
      {
        type: 'When would you use Event Sourcing?',
        approach: 'Consider audit requirements, temporal queries, and event replay needs.',
        example: {
          q: 'Banking app requirement: every balance change must be auditable, support "what was the balance on date X?", and replay transactions for dispute resolution.',
          steps: [
            'Audit trail: event store provides complete history of all transactions.',
            'Temporal queries: replay events up to date X → get exact balance at that point.',
            'Dispute resolution: replay specific transaction sequence → reconstruct state at any point.',
            'Regulatory compliance: financial regulations often require immutable transaction logs.',
            'Natural fit: banking operations are inherently events (deposit, withdraw, transfer).',
          ],
          answer: 'Event Sourcing is the right choice. Complete audit trail, temporal queries, and dispute resolution are exactly what event sourcing excels at.',
        },
      },
    ],
  },


  // ============================================================
  // 11. CASE STUDIES
  // ============================================================
  sd_case_studies: {
    title: 'Case Studies',
    why: 'Case studies are how system design knowledge translates into real interview answers. URL shortener, chat application, notification system, and others are the most commonly asked system design problems. Each case study is a complete walkthrough.',
    concepts: [
      {
        name: 'URL Shortener (like bit.ly)',
        body: `Design a system that converts long URLs to short URLs and redirects users.

REQUIREMENTS:
  Functional: given a long URL, return a unique short URL. Clicking short URL redirects to long URL.
  Optional: custom aliases, expiry dates, click analytics.
  Non-Functional: 100M daily redirects, < 50ms redirect latency, 99.99% availability.

ESTIMATIONS:
  100M redirects/day = 100M / 86,400 ≈ 1,160 redirects/sec.
  New URLs created: 1M/day ≈ 12 writes/sec.
  Read:write ratio = 100:1 → heavily read-optimized.
  URL storage: 500 bytes × 1M/day × 365 = 180 GB/year.

SHORT URL GENERATION:
  6-character alphanumeric = 62^6 = 56 billion unique IDs → plenty.
  
  Option A — Hash-based:
    MD5(longURL) → take first 6 characters.
    Risk: collisions. Two different URLs hash to same 6 chars.
    Handle collision: append a counter and re-hash, or try next 6 chars.
  
  Option B — Auto-increment ID + Base62 encode:
    Auto-increment integer ID in DB.
    Encode to base62: 1 → "a", 62 → "z0", 3844 → "aa0", etc.
    ID 3,521 = "aaA" (6 chars = up to 56B URLs).
    Deterministic, no collision. Easy to reverse (decode to ID → look up DB).
  
  Option C — Pre-generate:
    Generate millions of random 6-char codes ahead of time. Store in DB.
    On request: pick an unused code, mark as used.
    Fastest at request time. Needs background key generation service.

DATA MODEL:
  URLs table: { id, short_code, long_url, created_at, expires_at, user_id }
  Clicks table (optional): { id, short_code, ip, referrer, timestamp }

ARCHITECTURE:
  Client → CDN (cache redirects) → API Server → Redis Cache → PostgreSQL
  
  On redirect: check Redis first (cache short_code → long_url).
  Cache miss → query DB → store in Redis with 1-hour TTL → redirect.
  With Redis: < 1ms for 90% of redirects.

ANALYTICS:
  On each redirect, asynchronously publish a click event to Kafka.
  Analytics service consumes from Kafka → writes to ClickHouse (analytics DB).
  Don't slow down the redirect path.`,
        ascii: `URL Shortener Architecture:

  User ──► DNS ──► CDN ──► Load Balancer ──► API Server
                                              │       │
                                          Redis   PostgreSQL
                                          Cache   (source of truth)
                                              
  Redirect flow:
  GET /abc123
    1. Check Redis: abc123 → long_url?
       HIT → 302 Redirect to long_url (< 1ms)
       MISS → Query PostgreSQL → cache in Redis → 302 Redirect
  
  Async analytics:
  API Server ──► Kafka ──► Analytics Service ──► ClickHouse`,
      },
      {
        name: 'Chat Application (like WhatsApp/Slack)',
        body: `Design a real-time messaging system supporting 1:1 and group chats.

REQUIREMENTS:
  Functional: send/receive messages, 1:1 and group chat, online status, message delivery receipts.
  Non-Functional: 500M DAU, 100B messages/day, < 100ms message delivery latency, 5 years message history.

ESTIMATIONS:
  100B messages/day / 86,400 = 1.16M messages/second!
  Message size: 100 bytes average.
  Storage: 100B × 100 bytes = 10 TB/day = 3.65 PB/year.
  Needs massive, write-optimized storage.

REAL-TIME MESSAGING — WebSocket:
  HTTP request-response is one direction (client asks, server answers).
  Chat needs server to PUSH messages to client without client asking.
  WebSocket: persistent bidirectional connection between client and server.
  Client opens one WebSocket connection → server pushes messages in real time.
  
  Connection management: millions of concurrent WebSocket connections across many Chat Service instances.
  Service discovery: need to know which server each user is connected to.

MESSAGE FLOW:
  User A sends message to User B:
  1. A sends message via WebSocket to their connected Chat Server.
  2. Chat Server stores message in Cassandra (high write throughput).
  3. Chat Server publishes MessageSent event to Kafka.
  4. Kafka routes to the Chat Server where User B is connected.
  5. That server pushes message to User B's WebSocket.
  
  If User B is OFFLINE:
  Message stored in DB. When B comes online, server fetches unread messages.

DATABASE CHOICE — Cassandra:
  Massive write throughput (1M+ writes/sec).
  Partition by (conversation_id) → all messages in a conversation on same partition → fast reads.
  Sort by timestamp within partition.
  Easily scalable horizontally.

ONLINE STATUS:
  User connects → publish UserOnline event.
  User disconnects (or no heartbeat for 30s) → publish UserOffline event.
  Store online status in Redis (key: user:{id}:online, value: true/false, TTL: 60s).

DELIVERY RECEIPTS:
  Sent: message written to DB (✓).
  Delivered: recipient's client received it (✓✓).
  Read: recipient opened the conversation (✓✓ blue).`,
        ascii: `Chat Architecture:

  Client A             WebSocket          Chat Service A
  ┌──────────┐    persistent connection   ┌──────────────┐
  │ User A   │◄─────────────────────────►│  Chat Svc 1  │
  └──────────┘                           └──────┬───────┘
                                                │
                                         ┌──────▼───────┐   ┌────────────┐
                                         │   Kafka      │   │ Cassandra  │
                                         │ (routing)    │   │ (messages) │
                                         └──────┬───────┘   └────────────┘
                                                │
                                         ┌──────▼───────┐
                                         │  Chat Svc 2  │
                                         └──────┬───────┘
  ┌──────────┐    WebSocket                     │
  │ User B   │◄─────────────────────────────────┘
  └──────────┘`,
      },
      {
        name: 'Notification System',
        body: `Design a system that sends push notifications, emails, and SMS to millions of users.

REQUIREMENTS:
  Send notifications via: push (iOS/Android), email, SMS.
  Trigger types: real-time (message received), scheduled (daily digest), bulk (marketing campaign).
  Reliability: notification must be delivered at least once.
  Scale: 10M notifications/day.

HIGH-LEVEL DESIGN:
  Notification triggers arrive from various sources (services, scheduled jobs, admin panel).
  Notification Service determines: which users, which channel, what content.
  Channel-specific workers handle delivery via third-party APIs.

COMPONENTS:

Notification Trigger Service:
  Receives notification requests via API or consumes events from Kafka.
  Validates: does the user exist? Is notification enabled for this user?
  Enriches: fetches user preferences (preferred channels, quiet hours).
  Publishes to appropriate channel queues.

Push Notification Service:
  Integrates with APNs (Apple Push Notification service) for iOS.
  Integrates with FCM (Firebase Cloud Messaging) for Android.
  Each device has a unique push token registered when app installs.

Email Service:
  Integrates with SendGrid, AWS SES.
  Templates stored in database/S3.
  Handles bounces and unsubscribes.

SMS Service:
  Integrates with Twilio, AWS SNS.
  Highest cost — only send for critical notifications.

User Preferences:
  Table: { user_id, channel, enabled, quiet_hours_start, quiet_hours_end }
  Cached in Redis for fast lookup.

Retry & Reliability:
  Each notification has at least 3 retry attempts with exponential backoff.
  DLQ for permanently failed notifications.
  De-duplication: don't send the same notification twice (idempotency key).`,
        ascii: `Notification System:

  Triggers ──► Notification Service ──► User Preference Check (Redis)
                     │
         ┌───────────┼───────────┐
         ▼           ▼           ▼
   Push Queue    Email Queue   SMS Queue
         │           │           │
         ▼           ▼           ▼
    APNs/FCM    SendGrid/SES  Twilio
    (iOS/Android)  (email)     (SMS)
    
  Each queue:
  - Persistent (Kafka/SQS)
  - Retries with backoff
  - DLQ for failures`,
      },
      {
        name: 'File Storage System (like Google Drive)',
        body: `Design a system for storing and sharing files (documents, images, videos).

REQUIREMENTS:
  Upload, download, share files. Sync across devices. Version history. 1B users, 10PB total storage.

KEY CHALLENGES:
  Large file uploads (multi-GB video files).
  Fast downloads from anywhere in the world.
  Syncing across multiple devices.

CHUNKED UPLOADS:
  Don't upload 1GB as a single HTTP request.
  Split file into 5MB chunks on the client.
  Upload each chunk independently. Retry failed chunks only.
  Server assembles chunks after all are uploaded.
  Benefits: resume interrupted uploads. Parallelize chunks. Smaller retry scope.

STORAGE:
  Metadata (file names, paths, permissions, chunk locations): PostgreSQL.
  File chunks: Object storage (AWS S3, Google Cloud Storage).
    Content-addressable: SHA-256 hash of chunk content = storage key.
    Identical chunks stored only once (deduplication).
    A 10GB file that's 90% identical to another → most chunks shared = huge savings.

SYNCING:
  Client calculates checksum of each file and folder.
  On connection: compare checksums with server.
  Only transfer files where checksums differ.
  Delta sync: for large files, only transfer changed portions (block-level diff).

CDN FOR DOWNLOADS:
  Popular files (shared to many users) cached at CDN edges.
  Private files: generate time-limited signed URLs for downloads.

DEDUPLICATION:
  Each chunk identified by its SHA-256 hash.
  If another file has the same chunk → just add a reference, don't store again.
  "Copy" a file → just copy metadata, not actual data.`,
        ascii: `File Upload Flow:

  Client:
  1. Split file into 5MB chunks
  2. Calculate SHA-256 of each chunk
  3. Ask server: which chunks do you already have?
  4. Upload only MISSING chunks
  5. Commit: "assemble file from these chunk hashes"

  Server:
  API Server ──► S3 (store chunks by hash)
             ──► PostgreSQL (file metadata + chunk list)
  
  Download:
  GET /files/abc123 → metadata from PostgreSQL
  → generate signed S3 URL → client downloads from S3/CDN`,
      },
      {
        name: 'Social Media Feed (like Twitter/Instagram)',
        body: `Design a system for generating and serving a personalized social media feed.

REQUIREMENTS:
  Users follow other users. Feed shows recent posts from followed users.
  100M DAU. 500M posts/day. Feed loads in < 200ms.

THE CORE CHALLENGE — Feed Generation:
  User A follows 500 users. Each posts 1-5 times per day.
  A's feed = recent 100 posts from those 500 users, ranked by recency or engagement.

TWO APPROACHES:

Push on Write (Fan-out on Write):
  When User B posts: immediately write B's post to the feed of ALL B's followers.
  
  Post → Kafka → Fan-out Service → for each follower of B: insert into their feed cache (Redis).
  
  Feed read: just read pre-computed feed from Redis (super fast!).
  Write is expensive: B has 10M followers → 10M Redis writes per post.
  Celebrity problem: Justin Bieber posts → 100M Redis operations per second.
  Not feasible for accounts with massive follower counts.

Pull on Read (Fan-out on Read):
  Don't pre-compute feeds. Compute on demand when user opens app.
  
  GET /feed → fetch post IDs from all followed users → merge-sort by time → return top 100.
  
  Read is slow: must query many users' timelines and merge.
  Works for small follow counts but terrible for users following 10,000 accounts.

HYBRID APPROACH (Twitter/Instagram actually use this):
  Regular users (< 10K followers): push on write. Pre-compute feed. Cheap.
  Celebrity users (> 10K followers): pull on read. Merge at read time.
  
  When reading feed: pre-computed feed (from Redis) + real-time inject from celebrities (pulled just-in-time).

DATA STORAGE:
  Posts: Cassandra (high write throughput, time-ordered by user).
  Feed cache: Redis Sorted Set. score=timestamp, member=post_id. O(log n) insert/query.
  Social graph (who follows whom): graph database or Cassandra.`,
        ascii: `Feed Architecture (Hybrid):

  User B (1M followers) posts:
  ──► PUSH feed to regular followers' Redis cache (1M-celebrity=small)
  ──► Store post in Cassandra with B's timeline

  User A reads feed:
  ──► Read pre-built feed from Redis (regular followings)
  ──► Pull recent posts from celebrities A follows (just-in-time query)
  ──► Merge + rank → return top 100 posts

  Redis Sorted Set for each user's feed:
  ZADD feed:userA 1735689600 "post:12345" (timestamp as score)
  ZADD feed:userA 1735689650 "post:12399"
  ZREVRANGE feed:userA 0 99 → last 100 post IDs (by recency)`,
      },
      {
        name: 'Ride Sharing System (like Uber)',
        body: `Design a ride-sharing system matching drivers with riders.

REQUIREMENTS:
  Rider requests a ride (location, destination). System matches nearby driver. Real-time location tracking. Pricing.

CORE CHALLENGES:
  Real-time location updates from millions of drivers.
  Efficient geospatial matching: find drivers within 5km of rider.
  Trip lifecycle management.

LOCATION TRACKING:
  Drivers send GPS coordinates every 5 seconds.
  10M active drivers × 1 update/5s = 2M location updates/second!
  
  Storage: DON'T store every GPS point in PostgreSQL (too slow for 2M writes/sec).
  Use Redis: key = driver_id, value = {lat, lng, timestamp}. O(1) update.
  Redis Geo: GEOADD drivers_active {lat} {lng} driver_id. Enables radius queries.

DRIVER MATCHING:
  Rider at (lat, lng) requests a ride.
  GEORADIUSBYMEMBER or GEOSEARCH: find all drivers within 5km.
  Filter: only available (not on a trip) drivers.
  Rank: by distance, driver rating, estimated arrival time.
  Send request to top 5 candidates. First to accept gets the trip.

MATCHING ALGORITHM DETAIL:
  Geohashing: divide Earth into grid cells. Each cell has a 12-char hash.
  Nearby cells have similar hash prefixes.
  To find nearby drivers: look up cells within target radius.
  Precision 6 = ~1.2km × 0.6km cells. Look in 9 surrounding cells for matches.

TRIP MANAGEMENT:
  States: REQUESTED → DRIVER_ACCEPTED → DRIVER_ARRIVING → IN_PROGRESS → COMPLETED.
  Store trip in PostgreSQL.
  Publish events to Kafka for:
    Billing (calculate fare based on distance/time).
    Rating (prompt driver and rider to rate each other).
    Analytics.

SURGE PRICING:
  More requests than available drivers → surge multiplier.
  Surge calculation: real-time ratio of demand to supply in each zone.
  Published to users before they confirm the ride.`,
        ascii: `Uber Architecture:

  Driver App ──GPS update──► Location Service ──► Redis Geo
  (every 5s)                  (2M writes/sec)

  Rider App ──► Ride Request Service
                     │
                     │ GEORADIUSBYMEMBER in Redis
                     ▼
               Nearby Drivers (within 5km)
                     │
                     │ Send request to top 5
                     ▼
               Driver accepts → Trip Created in PostgreSQL
                     │
               ┌─────┼─────┐
               ▼     ▼     ▼
           Billing Analytics Notification
           Service  Service   Service`,
      },
    ],
    formulas: [
      { label: 'Geohash precision', formula: 'Precision 4=~40km, 5=~5km, 6=~1.2km, 7=~150m' },
      { label: 'Fan-out writes', formula: 'followers × posts_per_day = Redis writes needed per day' },
      { label: 'URL shortener IDs', formula: '62^6 = 56 billion unique 6-character alphanumeric codes' },
    ],
    freqTypes: [
      {
        type: 'Design a notification system — what\'s the most important consideration?',
        approach: 'At-least-once delivery, user preferences, channel selection, and retry/DLQ.',
        example: {
          q: 'How do you ensure a critical "account locked" notification reaches the user?',
          steps: [
            'Criticality: account locked is urgent → send via ALL channels (push + email + SMS) simultaneously.',
            'At-least-once: notification stored in DB before attempting delivery.',
            'Retry: each channel retries 3 times with exponential backoff before DLQ.',
            'Acknowledge receipt: app sends confirmation when user views the notification.',
            'Fallback: if push fails, try email. If email fails, try SMS (most reliable).',
          ],
          answer: 'Multi-channel delivery + at-least-once guarantee + retries + DLQ for permanent failures + acknowledgment tracking.',
        },
      },
    ],
  },

};
