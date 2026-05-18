export const SYSDEV_CONTENT = {
  sys_basics: {
    title: 'System Design Basics',
    why: 'System design interviews test how you build large-scale distributed systems. Start with fundamentals — client-server, APIs, scalability concepts — before diving into components.',

    concepts: [
      {
        name: 'Client-Server Architecture',
        body: `The dominant model for networked applications.
Client: initiates requests. Browser, mobile app, CLI tool.
Server: responds to requests. Processes logic, accesses database, returns response.

Tiers:
  1-tier: client + server + DB all on same machine. Simple. No scalability.
  2-tier: client talks directly to DB server. Some separation.
  3-tier: client → application server → database. Standard for web apps.
  N-tier: multiple specialized layers. Microservices.

API (Application Programming Interface): contract defining how client and server communicate.
  REST APIs (HTTP-based) are most common for web services.
  gRPC: binary protocol (protobuf). High performance. Used for inter-service communication.
  GraphQL: client specifies exactly what data it needs. Reduces over-fetching.

Scalability:
  Vertical scaling (Scale Up): add more CPU/RAM to existing server. Simpler but has limits.
  Horizontal scaling (Scale Out): add more servers. Requires load balancing and stateless design.

Edge Case:
  Stateless servers: server stores no session state between requests — required for horizontal scaling.
  State stored in external store (Redis, DB) — any server can handle any request.`,
        ascii: `3-Tier Architecture:
[Client (Browser/App)]
        │ HTTP/HTTPS
[Application Server]
        │ SQL/gRPC
  [Database Server]

Horizontally scaled:
[Client] → [Load Balancer] → [Server 1]
                          → [Server 2]
                          → [Server 3]
                  All servers → [Shared DB/Cache]`,
      },
      {
        name: 'CAP Theorem [EXTRA]',
        body: `CAP Theorem (Brewer's Theorem): in a distributed system, you can guarantee at most TWO of:

C — Consistency: every read receives the most recent write or an error.
A — Availability: every request receives a response (not necessarily the most recent).
P — Partition Tolerance: system continues to operate despite network partitions (message loss between nodes).

Network partitions are inevitable in distributed systems → P must always be chosen.
Real choice: CP or AP.

CP (Consistency + Partition Tolerance):
  On partition: refuse requests to ensure consistency.
  Example: ZooKeeper, HBase, MongoDB (with strong consistency mode).
  Use when: financial transactions, leader election, locking.

AP (Availability + Partition Tolerance):
  On partition: serve potentially stale data to remain available.
  Example: Cassandra, CouchDB, DNS, DynamoDB.
  Use when: social media feeds, shopping cart, DNS — stale is OK.

Edge Case:
  CAP is about behavior during network PARTITION specifically — not general tradeoffs.
  PACELC extends CAP: even without partition, tradeoff between latency and consistency exists.
  Modern systems often offer TUNABLE consistency — e.g., Cassandra's consistency levels.`,
        ascii: `       Consistency
           /  \\
          /    \\
         /  PICK \\
        /  2 of 3 \\
  Availability──Partition
                Tolerance
(P is always required in distributed → choice is C or A)`,
      },
      {
        name: 'Microservices vs Monolith [EXTRA]',
        body: `Monolith:
  Entire application in one deployable unit.
  Simple to develop, test, deploy initially.
  As it grows: slow builds, hard to scale individual parts, one bug can crash everything.
  Best for: small teams, early-stage products, simple domains.

Microservices:
  Application split into small, independent services.
  Each service: single responsibility, own database, deployed independently.
  Communicate via REST, gRPC, or message queues.
  Benefits: scale each service independently, different tech stacks, fault isolation.
  Costs: distributed system complexity, network latency, data consistency challenges.

When to use microservices:
  Large team (Conway's Law: system architecture mirrors team structure).
  Clear domain boundaries.
  Different scaling needs per component.
  NOT for: small teams, early-stage — start with monolith, extract services when needed.

Edge Case:
  Microservices anti-pattern: nano-services — too many tiny services → overhead dominates.
  Distributed monolith: services deployed separately but tightly coupled — worst of both worlds.
  Start with modular monolith — clean separation inside one deployable → easier to extract later.`,
        ascii: `Monolith:                    Microservices:
┌─────────────────────┐      ┌──────┐ ┌──────┐ ┌──────┐
│ UI + API + Business │      │ User │ │Order │ │ Pay  │
│ Logic + DB access   │      │  Svc │ │  Svc │ │  Svc │
│ all in one process  │      └──┬───┘ └──┬───┘ └──┬───┘
└─────────────────────┘         │        │        │
                              [DB1]    [DB2]    [DB3]`,
      },
      {
        name: 'API Gateway [EXTRA]',
        body: `An API Gateway is a single entry point for all client requests to a microservices backend.

Functions:
  Routing        : route requests to appropriate service.
  Authentication : verify JWT/OAuth token centrally — services don't need to each implement auth.
  Rate Limiting  : throttle abusive clients centrally.
  Load Balancing : distribute requests across service instances.
  SSL Termination: decrypt HTTPS at gateway — internal traffic can use HTTP.
  Request/Response transformation: translate formats, aggregate multiple service calls.
  Logging/Monitoring: centralized request logging.

Examples: AWS API Gateway, Kong, Nginx, Traefik, Apigee.

Edge Case:
  API Gateway is a single point of failure — must be highly available (multiple instances + LB).
  Don't put business logic in the gateway — it becomes a bottleneck and coupling point.
  BFF (Backend for Frontend): separate API gateway per client type (mobile vs web vs IoT).`,
      },
    ],

    formulas: [
      { label: 'Vertical scaling',    formula: 'Add CPU/RAM to one machine. Simpler. Has ceiling.' },
      { label: 'Horizontal scaling',  formula: 'Add more machines. Needs LB + stateless. No ceiling.' },
      { label: 'CAP — CP',            formula: 'Consistent on partition. May refuse requests. Example: ZooKeeper.' },
      { label: 'CAP — AP',            formula: 'Available on partition. May return stale. Example: Cassandra.' },
      { label: 'Latency targets',     formula: 'L1 cache: 1ns. RAM: 100ns. SSD: 100μs. HDD: 10ms. Network: 1-150ms.' },
    ],

    freqTypes: [
      {
        type: 'Design a URL shortener (system design basics)',
        approach: 'Requirements → API → DB schema → scaling.',
        example: {
          q: 'Design a URL shortener like bit.ly.',
          steps: [
            'Functional: shorten URL, redirect short URL to original, custom alias, expiry.',
            'Non-functional: 100M URLs/day, 10:1 read:write, low latency redirect (<100ms).',
            'API: POST /shorten {url, alias?, ttl?} → short_url. GET /{code} → 301 redirect.',
            'DB: URLs table (code PK, original_url, created_at, expires_at). NoSQL (Cassandra) for scale.',
            'Code generation: Base62 encoding of auto-increment ID. 7 chars = 62^7 = 3.5 trillion URLs.',
            'Caching: Redis for hot short codes — 80% requests hit 20% URLs.',
            'Scaling: multiple app servers behind LB. DB replicas for read scaling.',
          ],
          answer: 'Hash/encode → store → cache hot entries → redirect. Key: read-heavy → cache aggressively.',
        },
      },
    ],
  },


  caching: {
    title: 'Caching',
    why: 'Caching is the #1 tool for performance at scale. Every system design interview involves caching decisions — where to cache, what strategy, and how to handle invalidation.',

    concepts: [
      {
        name: 'What is Caching?',
        body: `Caching stores frequently accessed data in a FAST, TEMPORARY store.
Avoids expensive repeated computations or slow database reads.

Cache hierarchy in web systems:
  Browser cache     : HTML, CSS, JS, images stored locally.
  CDN cache         : static assets cached at edge servers globally.
  Application cache : in-memory cache in app server (e.g., Guava Cache).
  Distributed cache : shared cache across app servers (Redis, Memcached).
  Database cache    : query result cache, buffer pool inside DB engine.

Cache hit: data found in cache → fast return.
Cache miss: data not in cache → fetch from source, store in cache, return.

Hit ratio: hits / (hits + misses). Good cache: > 90% hit ratio.

Edge Case:
  Cache is useless for highly unique queries — every request is a miss.
  Cache warm-up: after deployment or restart, cache is empty — initial traffic hits DB hard.
  Cache stampede (thundering herd): many requests for same key all miss simultaneously, all hit DB.
  Fix: mutex on cache population, probabilistic early expiration (PER), background refresh.`,
      },
      {
        name: 'Cache Strategies — Read',
        body: `Cache-Aside (Lazy Loading):
  Application reads cache first. On miss: reads DB, writes to cache, returns.
  Cache only populated with data actually requested.
  Pros: cache stays small (only hot data). Cons: cache miss = 3 steps (cache + DB + write).

Read-Through:
  Cache sits in front of DB. App reads cache only.
  On miss: CACHE automatically fetches from DB (app doesn't manage this).
  Pros: app code simpler. Cons: initial miss is slow. Cache populated lazily.

Edge Case:
  Cache-Aside: stale data if DB updated without invalidating cache.
  After cache restart: all data lost → every request is a miss → DB overwhelmed.
  Solution: add small jitter to TTL to avoid synchronized mass expiry.`,
        ascii: `Cache-Aside read flow:
App → cache.get(key)
  HIT  → return cached value ✓
  MISS → db.query() → cache.set(key, value, TTL) → return value

Read-Through:
App → cache.get(key)
  HIT  → return cached value ✓
  MISS → cache fetches from DB automatically → return value`,
      },
      {
        name: 'Cache Strategies — Write',
        body: `Write-Through:
  Every write goes to cache AND DB synchronously.
  Cache always consistent with DB. Writes are slower (both updated).
  Good for: data written and re-read frequently.

Write-Behind (Write-Back):
  Write goes to cache first. DB updated ASYNCHRONOUSLY (in batch).
  Fast writes. Risk: data loss if cache fails before DB write.
  Good for: high write throughput, eventual consistency OK.

Write-Around:
  Write goes directly to DB, bypassing cache.
  Cache only populated on reads. Cache miss on first read after write.
  Good for: data written once, rarely re-read (logs, batch data).

Edge Case:
  Write-Behind: cache failure = potential data loss. Need persistence (Redis AOF/RDB).
  Write-Through with cache-aside: common combination — writes update both, reads use cache.`,
      },
      {
        name: 'Cache Eviction Policies',
        body: `When cache is full, old entries must be evicted to make room.

LRU (Least Recently Used): evict least recently accessed. Best hit rate in practice.
  Java: LinkedHashMap with accessOrder=true.

LFU (Least Frequently Used): evict least frequently accessed over time.
  Better for skewed access patterns but more complex to implement.

FIFO: evict oldest inserted entry. Simple. No usage awareness.

TTL (Time To Live): entries expire after a time period — regardless of usage.
  Not an eviction policy per se, but combined with above.
  Critical for cache consistency — stale data auto-expires.

Random: evict random entry. Surprisingly good. Simple hardware implementation.

Edge Case:
  LRU weakness: a single scan of a large dataset evicts all hot data (cache pollution).
  Fix: LRU-K (track K most recent accesses), or Arc (Adaptive Replacement Cache) used in ZFS.
  Redis default: LRU approximation (sample N random keys, evict least recent among them).`,
      },
      {
        name: 'Consistent Hashing [EXTRA]',
        body: `Problem: distributing cache across N servers. Simple mod-N hashing.
  key → server = hash(key) mod N.
  Works fine until N changes (server added/removed) → ALL keys remap → massive cache miss storm.

Consistent Hashing solution:
  Map both servers and keys onto a RING (0 to 2^32).
  A key maps to the FIRST server encountered going CLOCKWISE on the ring.
  Adding/removing a server: only keys in the affected arc remap (~1/N of total keys).

Virtual Nodes (vnodes):
  Each physical server represented by MULTIPLE points on the ring.
  Creates more uniform distribution.
  If server A has 150 vnodes and server B has 50 → A gets 3× more traffic — weighted distribution.

Edge Case:
  Without vnodes: uneven distribution if few servers — some get much more load.
  With vnodes: adding a new server takes keys from multiple existing servers → no single server overwhelmed.
  Used by: Amazon DynamoDB, Apache Cassandra, Redis Cluster.`,
        ascii: `Hash Ring:
           0 (=2^32)
          / Server A \\
    Server D          Server B
          \\ Server C /

key "user:123" → hash → position → first server clockwise → Server B

Add Server E between B and C:
  Only keys that were mapped to C (between E's position and C) remap to E.
  All other keys unchanged.`,
      },
    ],

    formulas: [
      { label: 'Cache hit ratio',          formula: 'hits / (hits + misses). Target: > 90%.' },
      { label: 'Cache-Aside miss penalty', formula: '3 operations: cache read + DB read + cache write.' },
      { label: 'Write-Through',            formula: 'Sync write to cache + DB. Consistent. Slower writes.' },
      { label: 'Write-Behind',             formula: 'Write cache first. Async DB. Fast writes. Loss risk.' },
      { label: 'Consistent hashing',       formula: 'Adding server remaps ~1/N keys. Mod-N remaps all.' },
    ],

    freqTypes: [
      {
        type: 'Cache invalidation strategies',
        approach: 'TTL, event-driven, write-through, versioning.',
        example: {
          q: 'How do you handle cache invalidation when DB data changes?',
          steps: [
            'TTL: set expiry on cache entries. Stale for up to TTL duration. Simple.',
            'Write-through: on every DB update, also update cache. Always consistent. Two writes.',
            'Event-driven: publish "data changed" event. Cache listener invalidates/refreshes key.',
            'Versioning: include version in cache key. Old keys naturally obsolete.',
          ],
          answer: 'TTL: simple but stale window. Write-through: consistent but couples writes. Event-driven: best for complex systems.',
        },
      },
    ],
  },


  load_balancing: {
    title: 'Load Balancing & Message Queues',
    why: 'Load balancing distributes traffic across servers. Message queues decouple services. Both are fundamental to scalable system design.',

    concepts: [
      {
        name: 'Load Balancer',
        body: `A load balancer distributes incoming requests across multiple servers.
Goals: no single server overwhelmed. High availability. Horizontal scaling.

Types:
  Layer 4 (Transport Layer): routes based on IP + TCP port. Faster, less overhead.
  Layer 7 (Application Layer): routes based on HTTP content (URL, headers, cookies). Smarter routing.

Algorithms:
  Round Robin      : requests go to each server in sequence. Equal distribution.
  Weighted Round Robin: servers get different fractions based on capacity.
  Least Connections: route to server with fewest active connections. Good for long connections.
  IP Hash          : hash client IP → always same server. Session affinity (sticky sessions).
  Random           : random server selection.

Health checking:
  LB periodically sends health checks to servers.
  Unresponsive server removed from pool automatically.
  Restored when it passes health checks again.

Edge Case:
  Sticky sessions: same client always hits same server — breaks stateless design.
  Use external session store (Redis) instead of sticky sessions.
  LB itself can be a single point of failure — need two LBs (active-passive or active-active).`,
        ascii: `                    ┌─► Server 1
Client → [Load Balancer] ─► Server 2
                    └─► Server 3

Round Robin:
  Request 1 → Server 1
  Request 2 → Server 2
  Request 3 → Server 3
  Request 4 → Server 1 (cycle)`,
      },
      {
        name: 'Rate Limiting [EXTRA]',
        body: `Rate limiting restricts how many requests a client can make in a time window.
Prevents: API abuse, DoS attacks, resource exhaustion, cost overruns.

Algorithms:
  Fixed Window Counter: count requests per time window (e.g., 100 req/min).
    Edge case: burst at window boundary — 100 req at 0:59 + 100 req at 1:01 = 200 req in 2 seconds.

  Sliding Window Log: track timestamp of each request in a log. Count requests in sliding window.
    Accurate but memory-intensive (store every request timestamp).

  Sliding Window Counter: hybrid. More memory-efficient.

  Token Bucket: bucket fills with tokens at fixed rate. Each request consumes one token.
    Allows burst up to bucket size. Smooth sustained rate.

  Leaky Bucket: requests added to queue (bucket). Processed at fixed rate. Overflow = rejected.
    Enforces smooth output rate. Used in network traffic shaping.

Implementation: typically in API Gateway or reverse proxy (Nginx, Envoy).
  Client identifier: IP address, API key, user ID.
  Counter stored in Redis (atomic INCR command with EXPIRE).

Edge Case:
  Rate limit headers: X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset.
  HTTP 429 Too Many Requests response code.
  Distributed rate limiting: counters shared across LB instances via Redis.`,
      },
      {
        name: 'Message Queues [EXTRA]',
        body: `A message queue decouples PRODUCERS (create messages) from CONSUMERS (process messages).
Producer sends message to queue and continues — does not wait for consumer.
Consumer reads from queue when ready — at its own pace.

Benefits:
  Decoupling: producer and consumer independent — can scale, fail, redeploy independently.
  Buffering: absorbs traffic spikes. Queue fills during burst, consumers drain at steady rate.
  Async processing: long tasks (email send, image resize, PDF generation) offloaded to background workers.
  Retry: failed messages retried automatically. DLQ (Dead Letter Queue) for permanently failed.

Examples: RabbitMQ, Apache Kafka, AWS SQS, Google Pub/Sub, Redis Streams.

Patterns:
  Point-to-point: one consumer per message (task queue). Each message processed once.
  Pub/Sub        : message delivered to ALL subscribers (event bus). Many consumers per message.

Kafka specifics (most common in interviews):
  Messages stored in TOPICS, divided into PARTITIONS.
  Each partition is an ordered, immutable log. Messages never deleted (until retention period).
  Consumers track their offset — can replay messages from any point.
  Extremely high throughput: millions of messages/second.

Edge Case:
  Message ordering: guaranteed within a partition, NOT across partitions.
  Exactly-once delivery is hard — most systems provide at-least-once. Idempotent consumers needed.
  Consumer lag: consumer falling behind producer — monitor and scale consumers.`,
        ascii: `Producer → [Message Queue] → Consumer 1
                              → Consumer 2
                              → Consumer 3

Kafka Topic (2 partitions):
Partition 0: [msg1][msg3][msg5][msg7] ← ordered within partition
Partition 1: [msg2][msg4][msg6][msg8]
Consumer A reads partition 0 at offset 5.
Consumer B reads partition 1 at offset 3.`,
      },
      {
        name: 'CDN — Content Delivery Network [EXTRA]',
        body: `A CDN is a globally distributed network of servers (edge nodes) that cache content
close to end users — reducing latency and origin server load.

How it works:
  User requests image from example.com.
  DNS routes request to NEAREST CDN edge server (based on GeoDNS).
  Edge server: if cached → return immediately. If not → fetch from origin, cache, return.
  Subsequent requests from nearby users → served from edge cache.

Content types:
  Static: images, CSS, JS, videos, fonts — long TTL (days/months).
  Dynamic: personalized content — CDN may pass through or cache with short TTL.

CDN providers: Cloudflare, AWS CloudFront, Akamai, Fastly.

Cache invalidation on CDN:
  TTL-based: wait for expiry.
  Purge API: explicitly invalidate specific URLs.
  Versioned URLs: image.v2.jpg — old URL naturally obsolete.

Edge Case:
  CDN reduces origin load dramatically for static content — often 90%+ of traffic served from edge.
  Cache poisoning: attacker tricks CDN into caching malicious content — use URL normalization and input validation.
  CDN is NOT just for static content — API caching with short TTL common for read-heavy endpoints.`,
      },
    ],

    formulas: [
      { label: 'Round Robin',          formula: 'Request N → Server (N mod server_count). Equal distribution.' },
      { label: 'Least Connections',    formula: 'Route to server with min active connections.' },
      { label: 'IP Hash',              formula: 'hash(client_IP) mod N → same server for same client.' },
      { label: 'Token Bucket rate',    formula: 'Tokens added at rate r. Burst up to bucket size b.' },
      { label: 'Rate limit response',  formula: 'HTTP 429 Too Many Requests.' },
    ],

    freqTypes: [
      {
        type: 'Design a notification system using message queues',
        approach: 'Decouple notification trigger from delivery. Queue per channel.',
        example: {
          q: 'How would you design a notification system for an e-commerce platform?',
          steps: [
            'Order placed → publish event to Kafka topic "order-events".',
            'Notification service consumes event. Determines channels: email + SMS + push.',
            'Publish to separate queues: email-queue, sms-queue, push-queue.',
            'Email worker, SMS worker, Push worker each consume their queue independently.',
            'Failed delivery → retry with exponential backoff → DLQ after max retries.',
            'Scale each worker independently based on queue depth.',
          ],
          answer: 'Event-driven with per-channel queues. Decoupled, scalable, fault-tolerant with DLQ.',
        },
      },
    ],
  },


  databases_scale: {
    title: 'Database Scaling',
    why: 'Database scaling is the hardest part of system design. Replication, sharding, and choosing SQL vs NoSQL appear in every system design round.',

    concepts: [
      {
        name: 'SQL vs NoSQL',
        body: `SQL (Relational):
  Structured tables with schema. ACID transactions. Complex queries with JOINs.
  Examples: PostgreSQL, MySQL, Oracle, SQL Server.
  Best for: financial transactions, complex relationships, data integrity critical.

NoSQL (Non-relational):
  Flexible schema. Horizontal scale. High write throughput. Eventually consistent.
  Types:
    Key-Value  : Redis, DynamoDB. Simple GET/SET. Extremely fast.
    Document   : MongoDB, CouchDB. JSON documents. Flexible schema.
    Columnar   : Cassandra, HBase. Wide rows. Optimized for write-heavy analytics.
    Graph      : Neo4j. Nodes + edges. Relationship-heavy queries.

When to use NoSQL:
  Rapidly changing schema. Massive scale (billions of records). High write throughput.
  Unstructured or semi-structured data. No complex JOINs needed.

Edge Case:
  Many NoSQL databases sacrifice consistency (C in ACID) for availability and partition tolerance (CAP).
  MongoDB offers transactions now — blurs SQL/NoSQL boundary.
  Don't choose NoSQL just because it's "modern" — evaluate requirements first.`,
        ascii: `SQL:                          NoSQL (Document):
┌───┬──────┬─────┐            {
│ID │ Name │ Age │              "_id": "u123",
├───┼──────┼─────┤              "name": "Alice",
│ 1 │Alice │  25 │              "orders": [
│ 2 │Bob   │  30 │                {"id": 1, "amount": 500},
└───┴──────┴─────┘                {"id": 2, "amount": 200}
Fixed schema.                   ]   ← nested, flexible
                              }`,
      },
      {
        name: 'Database Replication',
        body: `Replication: maintain COPIES of data on multiple database servers.

Primary-Replica (Master-Slave):
  Primary: handles all WRITES.
  Replicas: copies of primary, handle READS.
  Replication: primary streams changes to replicas (async or sync).

Benefits:
  Read scaling: distribute read load across replicas.
  High availability: if primary fails, promote a replica.
  Geographic distribution: replica in different region → lower latency for regional reads.

Sync vs Async replication:
  Synchronous: primary waits for replica to confirm before committing write.
    Pros: no data loss. Cons: higher write latency.
  Asynchronous: primary commits immediately, replicates in background.
    Pros: low write latency. Cons: replication lag → replica may be behind → stale reads.

Edge Case:
  Replication lag: replica is seconds/minutes behind primary.
  Read-your-writes consistency: after writing, reading from replica may not show your write.
  Fix: route reads for recently written data to primary (sticky reads).`,
        ascii: `Write: Client → [Primary DB] → writes committed
Replication: Primary → [Replica 1] (async)
                     → [Replica 2] (async)
Read:  Client → [Load Balancer] → [Replica 1] or [Replica 2]`,
      },
      {
        name: 'Database Sharding',
        body: `Sharding: horizontal partitioning of data across MULTIPLE database servers.
Each shard holds a SUBSET of the data. Together they hold everything.
Unlike replication (all servers have same data), each shard has DIFFERENT data.

Use when: single DB (even with replicas) can't handle the write throughput or data volume.

Sharding strategies:
  Range-based : shard by key range. user_id 1–1M on shard 1, 1M–2M on shard 2.
    Simple. Uneven if some ranges more active (hotspot).

  Hash-based  : shard_id = hash(key) mod N.
    Uniform distribution. But adding shard = remap most data.
    Fix: Consistent Hashing.

  Directory-based: lookup service maps key → shard.
    Flexible. But lookup service is bottleneck + SPOF.

Challenges:
  JOINs across shards: very complex — denormalize or avoid cross-shard JOINs.
  Distributed transactions: ACID across shards is very hard.
  Re-sharding: as data grows, must redistribute — expensive.

Edge Case:
  Hotspot shard: celebrity user shard gets 1000× more traffic. Fix: further sub-shard or use celebrity cache.
  Shard key choice is critical — bad key = uneven distribution = one hot shard.`,
        ascii: `Sharding by user_id % 3:
user_id=1 → Shard A (id % 3 = 1)
user_id=2 → Shard B (id % 3 = 2)
user_id=3 → Shard C (id % 3 = 0)
user_id=4 → Shard A (id % 3 = 1) ← cycles back`,
      },
    ],

    formulas: [
      { label: 'Replication purpose',   formula: 'Read scaling + high availability. All nodes have same data.' },
      { label: 'Sharding purpose',       formula: 'Write scaling + data volume. Each shard has different data.' },
      { label: 'Range sharding',         formula: 'Key range → shard. Simple. Hotspot risk.' },
      { label: 'Hash sharding',          formula: 'hash(key) mod N → shard. Uniform. Hard to add shards.' },
      { label: 'Replication lag',        formula: 'Time for write on primary to appear on replica. Usually ms–seconds.' },
    ],

    freqTypes: [
      {
        type: 'Design Twitter/Instagram feed — scaling DB',
        approach: 'Fan-out, denormalization, timeline caching.',
        example: {
          q: 'How would you scale the database for a social media feed with 100M users?',
          steps: [
            'Write: user posts tweet → write to Users DB shard (by user_id).',
            'Fan-out on write: on each post, write to followers\' feed cache (Redis sorted set). 1000 followers → 1000 writes.',
            'Fan-out on read: for celebrities (10M followers) — don\'t pre-write. Compute feed on read.',
            'Hybrid: small accounts fan-out on write. Celebrities fan-out on read.',
            'Feed stored in Redis (fast) with TTL. Older items fetched from Cassandra (cheap storage).',
          ],
          answer: 'Hybrid fan-out. Cache-first feed. Sharded by user_id. Cassandra for cold storage.',
        },
      },
    ],
  },


  // ============================================================
  // WEB DEVELOPMENT
  // ============================================================

  html_css: {
    title: 'HTML & CSS',
    why: 'HTML and CSS fundamentals — semantic markup, box model, flexbox, and responsive design — are tested in frontend roles. Know the why, not just the syntax.',

    concepts: [
      {
        name: 'HTML Fundamentals',
        body: `HTML (HyperText Markup Language): the structure of web pages.
Semantic HTML: use elements that convey meaning, not just appearance.

Semantic elements:
  <header>   : page/section header.
  <nav>      : navigation links.
  <main>     : primary content of page.
  <article>  : self-contained content (blog post, news article).
  <section>  : thematic grouping of content.
  <aside>    : supplementary content (sidebar).
  <footer>   : page/section footer.
  <figure>, <figcaption>: images with captions.

Non-semantic: <div>, <span> — use when no semantic meaning needed.

Why semantic HTML matters:
  Accessibility: screen readers understand structure.
  SEO: search engines parse semantic structure for relevance.
  Maintainability: code communicates intent.

Important attributes:
  alt (img)       : accessible description of image.
  aria-* attributes: ARIA roles for accessibility.
  data-* attributes: custom data attributes for JS use.
  lang (html)     : document language for screen readers.

Edge Case:
  <button> vs <div onclick>: use <button> — it's focusable, keyboard-accessible by default.
  Heading hierarchy: don't skip h1→h3. Screen readers use heading structure for navigation.`,
      },
      {
        name: 'CSS Box Model',
        body: `Every HTML element is a rectangular box with four areas (outside to inside):
  Margin    : space outside the border — between elements.
  Border    : the element's border.
  Padding   : space inside the border — between border and content.
  Content   : the actual content area (text, image).

box-sizing:
  content-box (default): width/height applies to CONTENT ONLY. Padding + border added on top.
  border-box: width/height includes content + padding + border. Easier to work with.
  Best practice: * { box-sizing: border-box; } globally.

CSS specificity hierarchy (high to low):
  Inline styles > ID selectors > Class/attribute selectors > Element selectors.
  !important overrides everything (avoid in production).

Specificity calculation: (inline, IDs, classes, elements).
  #nav .item a → (0, 1, 1, 1) = 0111.
  Higher number wins.

Edge Case:
  Margin collapsing: adjacent vertical margins of block elements COLLAPSE to the larger one.
  Negative margin: valid — pulls element toward neighbors or outside parent.`,
        ascii: `┌──────────────────────────────────┐
│           Margin                 │
│   ┌──────────────────────────┐   │
│   │         Border           │   │
│   │   ┌──────────────────┐   │   │
│   │   │     Padding      │   │   │
│   │   │  ┌────────────┐  │   │   │
│   │   │  │  Content   │  │   │   │
│   │   │  └────────────┘  │   │   │
│   │   └──────────────────┘   │   │
│   └──────────────────────────┘   │
└──────────────────────────────────┘`,
      },
      {
        name: 'Flexbox & Grid',
        body: `Flexbox: one-dimensional layout (row OR column).
  display: flex on parent → children become flex items.
  Key properties (parent): flex-direction, justify-content (main axis), align-items (cross axis), flex-wrap.
  Key properties (child): flex-grow, flex-shrink, flex-basis (shorthand: flex), align-self.

CSS Grid: two-dimensional layout (rows AND columns).
  display: grid on parent.
  grid-template-columns, grid-template-rows: define grid structure.
  grid-column, grid-row: child placement.
  gap: spacing between cells.

When to use:
  Flexbox: nav bars, card rows, centering, linear component layout.
  Grid: full page layouts, image galleries, dashboard grids.

Edge Case:
  flex: 1 = flex-grow: 1, flex-shrink: 1, flex-basis: 0. Each child takes equal space.
  fr unit in Grid: fractional unit. 1fr 2fr = one column gets 1/3, other gets 2/3.`,
        code: `/* Flexbox: center child both axes */
.parent {
  display: flex;
  justify-content: center;  /* horizontal */
  align-items: center;      /* vertical */
  height: 100vh;
}

/* Grid: 3-column responsive layout */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}`,
      },
      {
        name: 'Responsive Design & Media Queries',
        body: `Responsive design: layout adapts to different screen sizes (mobile, tablet, desktop).

Viewport meta tag (required for mobile):
  <meta name="viewport" content="width=device-width, initial-scale=1">

Media queries:
  @media (max-width: 768px) { } → applies when screen ≤ 768px (mobile).

Mobile-first approach:
  Write styles for mobile by default. Use min-width media queries to add desktop styles.
  Better than desktop-first because: progressive enhancement, better performance on mobile.

CSS units:
  px  : absolute pixels.
  %   : relative to parent.
  em  : relative to current font-size.
  rem : relative to ROOT font-size. Predictable. Use for spacing/font.
  vw/vh: viewport width/height percentage.

Edge Case:
  rem preferred over em for fonts/spacing — em compounds in nested elements.
  Avoid fixed widths — use max-width + width: 100% for responsive containers.`,
      },
    ],

    formulas: [
      { label: 'Box model order',      formula: 'Content → Padding → Border → Margin (inside out)' },
      { label: 'box-sizing: border-box', formula: 'width = content + padding + border (no surprise sizing)' },
      { label: 'Specificity',           formula: 'Inline > ID > Class/Attr > Element. !important overrides all.' },
      { label: 'Flexbox axis',          formula: 'justify-content = main axis. align-items = cross axis.' },
    ],

    freqTypes: [
      {
        type: 'Center a div horizontally and vertically',
        approach: 'Multiple methods: flexbox, grid, absolute positioning.',
        example: {
          q: 'How do you center a div both horizontally and vertically?',
          steps: [
            'Flexbox: parent { display:flex; justify-content:center; align-items:center; }',
            'Grid: parent { display:grid; place-items:center; }',
            'Absolute: child { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); }',
          ],
          answer: 'Flexbox or Grid preferred. Absolute positioning for overlay/modal scenarios.',
        },
      },
    ],
  },


  javascript: {
    title: 'JavaScript',
    why: 'JavaScript is the only browser language. Event loop, closures, promises, and prototypal inheritance are tested in every frontend interview. Understand the ENGINE, not just the syntax.',

    concepts: [
      {
        name: 'JavaScript Engine & Event Loop',
        body: `JavaScript is SINGLE-THREADED — one call stack, one thing at a time.
Yet it handles async operations (setTimeout, fetch, event listeners) without blocking.
The event loop is how this works.

Components:
  Call Stack      : where synchronous code runs. LIFO. Functions pushed/popped.
  Heap            : dynamic memory allocation for objects.
  Web APIs        : browser-provided async capabilities (setTimeout, fetch, DOM events).
  Callback Queue  : macrotask queue — setTimeout callbacks wait here.
  Microtask Queue : Promise callbacks (.then, .catch), MutationObserver. Runs BEFORE callback queue.
  Event Loop      : checks — if call stack EMPTY → run all microtasks → take one macrotask → repeat.

Order of execution:
  1. Run synchronous code (call stack).
  2. Run ALL microtasks (Promises).
  3. Run ONE macrotask (setTimeout callback).
  4. Repeat from 2.

Edge Case:
  Promise callbacks are microtasks — they run BEFORE setTimeout callbacks even if setTimeout(fn, 0).
  Infinite microtask loop (while(true) inside Promise): blocks event loop → UI freezes.
  Node.js: process.nextTick() runs before other microtasks — even higher priority.`,
        code: `console.log('1');

setTimeout(() => console.log('2'), 0);       // macrotask

Promise.resolve().then(() => console.log('3')); // microtask

console.log('4');

// Output: 1, 4, 3, 2
// Sync first (1, 4), then microtask (3), then macrotask (2)`,
      },
      {
        name: 'Closures',
        body: `A closure is a function that REMEMBERS variables from its OUTER scope,
even after the outer function has returned.

Inner function + outer function's variables = closure.
The inner function "closes over" the outer variables.

Use cases:
  Data privacy (private variables in JS before classes).
  Function factories (create functions with preset configurations).
  Memoization.
  Event handlers that reference outer state.

Edge Case:
  Closure captures the VARIABLE (reference), not the value at time of closure creation.
  Classic bug: closure in a loop captures loop variable by reference.
  Fix: use let (block-scoped) or IIFE or Array.forEach() instead of for loop with var.`,
        code: `// Closure basic
function outer() {
    let count = 0;              // outer variable
    return function inner() {
        count++;                // inner function closes over 'count'
        console.log(count);
    };
}
const counter = outer();
counter();  // 1
counter();  // 2
counter();  // 3   ← count persists between calls

// Classic closure bug with var
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);   // prints 3,3,3 — captures same 'i'
}

// Fix with let (block-scoped — new 'i' per iteration)
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);   // prints 0,1,2 ✓`,
      },
      {
        name: 'Promises & Async/Await',
        body: `Promise: object representing eventual completion or failure of async operation.
States: pending → fulfilled | rejected.

Promise chaining: .then() returns a new Promise → allows chaining.
Error handling: .catch() at end catches any rejection in the chain.

Promise.all([p1,p2,p3])   : wait for ALL to resolve. If any rejects → catch immediately.
Promise.allSettled([...])  : wait for ALL to complete (resolve or reject). Get all results.
Promise.race([p1,p2,p3])  : resolves/rejects with FIRST settled promise.
Promise.any([p1,p2,p3])   : resolves with FIRST fulfilled. Only rejects if ALL reject.

Async/Await: syntactic sugar over Promises. Makes async code look synchronous.
  async function: always returns a Promise.
  await: pauses execution of async function until Promise resolves. Non-blocking to other code.

Edge Case:
  Forgetting await: async function call without await → returns Promise, not the value.
  Sequential vs parallel:
    await a(); await b(); → sequential (b waits for a).
    await Promise.all([a(), b()]); → parallel (both run simultaneously). Much faster.`,
        code: `// Promise
fetch('/api/user')
  .then(res => res.json())
  .then(user => console.log(user))
  .catch(err => console.error(err));

// Async/Await equivalent
async function getUser() {
    try {
        const res  = await fetch('/api/user');
        const user = await res.json();
        console.log(user);
    } catch (err) {
        console.error(err);
    }
}

// Parallel — faster
async function getData() {
    const [users, orders] = await Promise.all([
        fetch('/api/users').then(r => r.json()),
        fetch('/api/orders').then(r => r.json())
    ]);
}`,
      },
      {
        name: 'Prototypal Inheritance',
        body: `JavaScript uses PROTOTYPAL inheritance — objects inherit from other objects.
Every object has a [[Prototype]] (accessed via __proto__ or Object.getPrototypeOf()).
Property lookup: look in object → if not found → look in prototype → up the chain → null.

class syntax (ES6) is SYNTACTIC SUGAR over prototype-based inheritance.
Under the hood: class Person → still creates a constructor function + prototype.

Key distinction from classical OOP:
  Classical (Java): class definitions → create instances from class.
  Prototypal (JS): objects inherit from objects directly.

Edge Case:
  Object.create(proto): creates new object with specified prototype.
  hasOwnProperty(key): checks if property is DIRECTLY on object, not inherited.
  for...in: iterates ALL enumerable properties including inherited — usually check hasOwnProperty.`,
        code: `// Prototype chain
function Animal(name) {
    this.name = name;
}
Animal.prototype.speak = function() {
    return this.name + ' makes a noise';
};

function Dog(name) {
    Animal.call(this, name);   // inherit instance properties
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function() {
    return this.name + ' barks';
};

const d = new Dog('Rex');
console.log(d.speak());          // Rex barks
console.log(d instanceof Dog);   // true
console.log(d instanceof Animal);// true

// ES6 class syntax (same result, cleaner)
class AnimalES6 {
    constructor(name) { this.name = name; }
    speak() { return this.name + ' makes a noise'; }
}
class DogES6 extends AnimalES6 {
    speak() { return this.name + ' barks'; }
}`,
      },
      {
        name: 'var vs let vs const',
        body: `var:
  Function-scoped (not block-scoped).
  Hoisted to TOP of function with value undefined.
  Can be re-declared. Avoid in modern code.

let:
  Block-scoped ({} boundaries).
  Hoisted but NOT initialized (TDZ — Temporal Dead Zone — accessing before declaration → ReferenceError).
  Cannot be re-declared in same scope.

const:
  Block-scoped. TDZ same as let.
  Cannot be reassigned (binding is constant).
  Object/array CONTENT can still be mutated — const prevents reassignment, not mutation.

Hoisting: variable and function declarations moved to top of scope during compilation.
  var: hoisted + initialized to undefined. Can be read before declaration (undefined).
  let/const: hoisted but NOT initialized. TDZ: reading before declaration = ReferenceError.
  function declarations: hoisted fully with body. Can call before declaration.

Edge Case:
  const obj = {}; obj.name = 'Alice'; // valid — mutating content, not reassigning reference.
  const arr = []; arr.push(1); // valid.
  const arr = [1]; arr = [2]; // TypeError — reassignment not allowed.`,
        code: `console.log(x);  // undefined (var hoisted, initialized to undefined)
var x = 5;

console.log(y);  // ReferenceError — TDZ
let y = 5;

// var function scope leak
if (true) {
    var leaked = 'I escape the block';
    let scoped = 'I stay in the block';
}
console.log(leaked);   // works — var is function-scoped
console.log(scoped);   // ReferenceError — let is block-scoped`,
      },
      {
        name: 'CORS — Cross-Origin Resource Sharing [EXTRA]',
        body: `Same-Origin Policy: browsers block JavaScript from reading responses from a DIFFERENT origin.
Origin = protocol + domain + port. https://a.com ≠ http://a.com ≠ https://b.com ≠ https://a.com:8080.

Why: prevents malicious sites from reading your bank account data through your browser.

CORS: server tells browser which cross-origin requests are allowed.
  Server sets response headers to permit cross-origin access.

Key headers:
  Access-Control-Allow-Origin : * (any) or specific origin.
  Access-Control-Allow-Methods: GET, POST, PUT, DELETE.
  Access-Control-Allow-Headers: Content-Type, Authorization.
  Access-Control-Max-Age      : how long to cache preflight response.

Preflight request: for "complex" requests (non-GET/POST or custom headers),
browser first sends OPTIONS request to check if actual request is allowed.
Server responds with CORS headers. If allowed → browser sends actual request.

Edge Case:
  CORS is enforced by the BROWSER — server-to-server requests are not affected.
  Wildcard * with credentials: Access-Control-Allow-Origin: * cannot be used with cookies.
  If you control both client and server, set specific origin, not *.`,
        ascii: `CORS preflight:
Browser (a.com) → OPTIONS /api/data → Server (b.com)
                ← Access-Control-Allow-Origin: https://a.com
                ← Access-Control-Allow-Methods: GET, POST

Browser → GET /api/data → Server (b.com)   ← actual request proceeds
        ← response data`,
      },
    ],

    formulas: [
      { label: 'Event loop order',      formula: 'Sync → Microtasks (all) → Macrotask (one) → repeat' },
      { label: 'Closure',               formula: 'Inner function retains access to outer scope variables even after outer returns.' },
      { label: 'Promise.all',           formula: 'All resolve → resolve with array. Any reject → reject immediately.' },
      { label: 'var scope',             formula: 'Function-scoped. Hoisted + initialized undefined.' },
      { label: 'let/const scope',       formula: 'Block-scoped. Hoisted but TDZ — not initialized.' },
      { label: 'CORS header',           formula: 'Access-Control-Allow-Origin on SERVER response enables cross-origin.' },
    ],

    freqTypes: [
      {
        type: 'Predict event loop output',
        approach: 'Identify sync, microtask (Promise), macrotask (setTimeout). Execute in order.',
        example: {
          q: 'What is the output? console.log(1); setTimeout(()=>console.log(2),0); Promise.resolve().then(()=>console.log(3)); console.log(4);',
          steps: [
            'Sync: console.log(1) → prints 1.',
            'setTimeout → goes to macrotask queue.',
            'Promise.then → goes to microtask queue.',
            'Sync: console.log(4) → prints 4.',
            'Call stack empty → drain microtasks → prints 3.',
            'Take one macrotask → prints 2.',
          ],
          answer: '1, 4, 3, 2',
        },
      },
    ],
  },


  rest_api: {
    title: 'REST API & WebSockets',
    why: 'REST API design principles, HTTP methods, status codes, and real-time communication with WebSockets are tested in both backend and fullstack interviews.',

    concepts: [
      {
        name: 'REST — Representational State Transfer',
        body: `REST is an architectural STYLE for designing networked APIs.
It uses HTTP and follows 6 constraints (Roy Fielding's thesis).

6 REST Constraints:
  1. Client-Server       : separation of concerns. Client handles UI, server handles data.
  2. Stateless           : each request contains ALL information needed. Server stores no session.
  3. Cacheable           : responses must indicate if cacheable. Client/CDN can cache.
  4. Uniform Interface   : consistent resource identification + manipulation via representations.
  5. Layered System      : client doesn't know if it's talking to actual server or middleware.
  6. Code on Demand (optional): server can send executable code to client (JavaScript).

REST resource design:
  Resources are NOUNS, not verbs.
  GET    /users          → list all users.
  POST   /users          → create a new user.
  GET    /users/123      → get user with id 123.
  PUT    /users/123      → replace user 123.
  PATCH  /users/123      → partially update user 123.
  DELETE /users/123      → delete user 123.

Edge Case:
  REST is stateless — no server-side session. Authentication via token in each request (JWT/OAuth).
  Versioning: /api/v1/users — version in URL (most common), or Accept header (purists).
  HATEOAS (Hypermedia As The Engine Of Application State): responses include links to related actions. Rarely fully implemented.`,
      },
      {
        name: 'RESTful API Best Practices',
        body: `Naming conventions:
  Use nouns for resources: /users, /orders, /products — not /getUsers, /createOrder.
  Use plural nouns: /users not /user.
  Nested resources for relationships: /users/123/orders.
  Filter/sort/paginate via query params: /users?role=admin&sort=name&page=2&limit=20.

Response design:
  Consistent response envelope: { data: {...}, meta: {...}, errors: [...] }.
  Appropriate status codes — don't return 200 for everything.
  Return created resource in POST response with 201 + Location header.

Error responses:
  400 Bad Request    : invalid input. Include error details.
  401 Unauthorized   : not authenticated. Include WWW-Authenticate header.
  403 Forbidden      : authenticated but not authorized.
  404 Not Found      : resource doesn't exist.
  409 Conflict       : conflict with current state (duplicate email).
  422 Unprocessable  : validation errors.
  429 Too Many       : rate limit exceeded.
  500 Server Error   : unexpected — don't leak internal details.

Edge Case:
  Idempotency: PUT and DELETE should be idempotent — calling twice = same result.
  POST is not idempotent — calling twice may create two resources.
  Use idempotency keys for POST in payment APIs to prevent double charges.`,
        code: `// Good REST design
GET    /api/v1/users                    → 200 [{...}, {...}]
POST   /api/v1/users  {name, email}     → 201 {id: 5, name, email} + Location: /users/5
GET    /api/v1/users/5                  → 200 {id:5, name, email}
PUT    /api/v1/users/5  {name, email}   → 200 {id:5, name, email}
PATCH  /api/v1/users/5  {name}          → 200 {id:5, name, email}
DELETE /api/v1/users/5                  → 204 No Content

// Error response
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is invalid",
    "field": "email"
  }
}`,
      },
      {
        name: 'WebSockets [EXTRA]',
        body: `WebSocket: a persistent, BIDIRECTIONAL, full-duplex communication channel over a single TCP connection.
Unlike HTTP (request-response), WebSocket allows SERVER to PUSH data to client anytime.

Handshake: starts as HTTP request with Upgrade header → server upgrades to WebSocket.
After upgrade: persistent connection. Binary or text frames sent in both directions.

Use cases (real-time, server-push):
  Chat applications (messages pushed instantly).
  Live scores, stock prices, crypto tickers.
  Multiplayer games (position updates).
  Collaborative editing (Google Docs real-time sync).
  Live notifications.

HTTP polling vs WebSocket:
  Short polling: client requests every N seconds. Wasteful, delayed.
  Long polling  : client sends request, server holds until data available, then responds. Better but hacky.
  WebSocket     : true real-time push. Efficient. Preferred.
  SSE (Server-Sent Events): server pushes to client, one direction only. Simpler than WebSocket for broadcasts.

Edge Case:
  WebSocket connections are persistent — each connection holds resources. Scale with care.
  Load balancers: WebSocket connections are sticky — same server for duration. LB must support WebSocket.
  Reconnection: clients must handle drops and reconnect (exponential backoff).`,
        code: `// Client-side WebSocket
const ws = new WebSocket('wss://chat.example.com/ws');

ws.onopen    = () => ws.send(JSON.stringify({type: 'join', room: 'general'}));
ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    console.log('Received:', msg);
};
ws.onerror   = (err) => console.error('WS Error:', err);
ws.onclose   = () => setTimeout(reconnect, 3000); // reconnect on close`,
      },
    ],

    formulas: [
      { label: 'REST stateless',     formula: 'Each request self-contained. No server session state.' },
      { label: 'GET',                formula: 'Read. Safe + Idempotent. Cacheable.' },
      { label: 'POST',               formula: 'Create. Not idempotent. 201 Created.' },
      { label: 'PUT',                formula: 'Replace. Idempotent. 200 OK.' },
      { label: 'PATCH',              formula: 'Partial update. 200 OK.' },
      { label: 'DELETE',             formula: 'Delete. Idempotent. 204 No Content.' },
      { label: 'WebSocket handshake',formula: 'HTTP Upgrade request → persistent TCP → bidirectional.' },
    ],

    freqTypes: [
      {
        type: 'Design RESTful API for a blog system',
        approach: 'Identify resources → map CRUD to HTTP methods → define endpoints.',
        example: {
          q: 'Design REST API endpoints for a blog with users, posts, and comments.',
          steps: [
            'Users: GET /users, POST /users, GET /users/:id, PUT /users/:id, DELETE /users/:id.',
            'Posts: GET /posts, POST /posts, GET /posts/:id, PUT /posts/:id, DELETE /posts/:id.',
            'Comments: GET /posts/:id/comments, POST /posts/:id/comments, DELETE /posts/:postId/comments/:commentId.',
            'Auth: POST /auth/login → returns JWT. POST /auth/logout. POST /auth/register.',
            'Filtering: GET /posts?author=123&tag=nodejs&sort=created_at&order=desc.',
          ],
          answer: 'Noun-based resources. Nested routes for relationships. Query params for filtering/sorting.',
        },
      },
    ],
  },


  auth: {
    title: 'Authentication & Authorization',
    why: 'Auth is in every backend system. JWT structure, OAuth2 flow, sessions vs tokens, and security vulnerabilities (XSS, CSRF) are tested in backend and security interviews.',

    concepts: [
      {
        name: 'Authentication vs Authorization',
        body: `Authentication (AuthN): WHO are you? Verify identity.
  "Is this really Alice?" — verify credentials (password, biometric, OTP).

Authorization (AuthZ): WHAT can you do? Verify permissions.
  "Is Alice allowed to access /admin?" — check roles and permissions.

Authentication must happen BEFORE authorization.

Common authentication methods:
  Username + Password : most common. Hash passwords (bcrypt, Argon2) — never store plaintext.
  Multi-Factor (MFA)  : password + OTP (TOTP/SMS) + biometric.
  OAuth2/SSO          : "Login with Google" — delegate authentication.
  API Keys            : for machine-to-machine. Sent in header. Long-lived.
  JWT                 : token with embedded claims. Stateless.

Edge Case:
  Password hashing: use bcrypt or Argon2 — adaptive, slow by design — resists brute force.
  MD5 and SHA1 are NOT suitable for password hashing — too fast, rainbow table attacks.
  salting: adds random value to password before hashing — prevents same password → same hash.`,
      },
      {
        name: 'JWT — JSON Web Token',
        body: `JWT is a self-contained, signed token that carries CLAIMS about the user.
No need to query database on every request — claims embedded in token.

JWT structure: three Base64URL-encoded parts separated by dots:
  HEADER.PAYLOAD.SIGNATURE

Header: algorithm and token type.
  { "alg": "HS256", "typ": "JWT" }

Payload (Claims): data about the user.
  { "sub": "user123", "name": "Alice", "role": "admin", "iat": 1700000000, "exp": 1700003600 }
  Standard claims: sub (subject), iss (issuer), exp (expiry), iat (issued at), nbf (not before).

Signature: HMAC_SHA256(base64(header) + "." + base64(payload), secret_key)
  Verifies token hasn't been tampered with.

Validation on server:
  Verify signature with secret key.
  Check exp hasn't passed.
  Check iss matches expected issuer.

Edge Case:
  JWT payload is BASE64 ENCODED, not encrypted — anyone can decode and read claims.
  Never put sensitive data (password, SSN, credit card) in JWT payload.
  Use JWE (JSON Web Encryption) for encrypted tokens.
  JWT cannot be revoked before expiry — use short expiry (15min access token) + refresh token.
  Refresh token: long-lived (7 days) stored in DB. Used to get new access token. Can be revoked.`,
        ascii: `JWT structure:
eyJhbGciOiJIUzI1NiJ9  ←  Header (base64)
.
eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkFsaWNlIiwiZXhwIjoxNzAwMDAzNjAwfQ  ← Payload (base64)
.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c  ← Signature (HMAC)

Decoded payload:
{
  "sub": "user123",
  "name": "Alice",
  "role": "admin",
  "exp": 1700003600
}`,
      },
      {
        name: 'Sessions vs JWT Tokens',
        body: `Session-based authentication (stateful):
  Server creates session after login. Stores in memory/Redis. Returns session ID in cookie.
  Every request: browser sends cookie → server looks up session → finds user.
  Pros: easy to revoke (delete session from store). Cons: server must store session → stateful.

Token-based authentication (stateless):
  Server creates JWT after login. Client stores (localStorage or httpOnly cookie).
  Every request: client sends JWT in Authorization header (Bearer token).
  Server validates JWT signature → no DB lookup needed.
  Pros: stateless → scales horizontally easily. Cons: cannot revoke before expiry.

Recommendation:
  Sessions: traditional web apps with server-side rendering.
  JWT: REST APIs, SPAs, mobile apps, microservices.
  Store JWT in httpOnly cookie (not localStorage) → prevents XSS access.

Edge Case:
  localStorage: accessible by JavaScript → vulnerable to XSS.
  httpOnly cookie: inaccessible to JavaScript → XSS safe. But vulnerable to CSRF → add CSRF token.`,
        ascii: `Session flow:
Login → Server creates Session(id=abc) → stores in Redis → sends cookie: session_id=abc
Request → browser sends cookie → server looks up Redis[abc] → gets user → authorized

JWT flow:
Login → Server creates JWT → sends JWT to client
Request → client sends: Authorization: Bearer <JWT> → server verifies signature → no DB lookup`,
      },
      {
        name: 'OAuth2 Flow [EXTRA]',
        body: `OAuth2: authorization framework that lets users grant third-party apps access to their data
WITHOUT sharing their password.

"Login with Google" uses OAuth2.

Roles:
  Resource Owner : the user.
  Client         : the application wanting access (your app).
  Authorization Server : issues tokens (Google's auth server).
  Resource Server : hosts the protected resource (Google's APIs).

Authorization Code Flow (most secure — for server-side apps):
  1. User clicks "Login with Google" → redirected to Google's auth URL.
  2. User logs in and grants consent on Google's page.
  3. Google redirects back with AUTHORIZATION CODE in URL.
  4. Your server exchanges code for ACCESS TOKEN (server-to-server — code not exposed to browser).
  5. Your server uses access token to call Google APIs on behalf of user.

PKCE (Proof Key for Code Exchange): extension for SPAs/mobile apps — no server to keep secrets.
  Client generates random code_verifier → hashes it → code_challenge.
  Sends code_challenge with auth request. Sends code_verifier with token exchange.
  Auth server verifies hash — prevents authorization code interception.

Edge Case:
  Never use Implicit Flow (deprecated) — returns access token in URL fragment → leaks in history/logs.
  Access tokens: short-lived (1 hour). Refresh tokens: long-lived, stored securely.
  OIDC (OpenID Connect): extends OAuth2 for authentication — adds ID token (JWT with user info).`,
        ascii: `OAuth2 Authorization Code Flow:
User → [Your App] → (1) redirect to Google /auth?client_id=...&redirect_uri=...
User → [Google Login Page] → grants consent
Google → (3) redirect to /callback?code=ABC123
[Your App Server] → (4) POST /token {code=ABC123, client_secret}
[Google Auth Server] → (4) returns {access_token, refresh_token}
[Your App] → (5) GET /userinfo with access_token → gets user data`,
      },
      {
        name: 'XSS & CSRF — Security Vulnerabilities [EXTRA]',
        body: `XSS (Cross-Site Scripting):
  Attacker injects malicious JavaScript into a web page viewed by other users.
  Types:
    Stored XSS   : malicious script stored in DB (forum post, comment). Served to all visitors.
    Reflected XSS: script in URL parameter, reflected back in response. User must click malicious link.
    DOM XSS      : script injected into DOM via client-side JS manipulation.
  Impact: steal cookies/tokens, perform actions as victim, redirect to malicious sites.
  Prevention:
    Escape user input before rendering in HTML (< → &lt;).
    Content Security Policy (CSP) header — whitelist allowed script sources.
    Use httpOnly cookies — JS cannot access them even if XSS executes.
    Framework escaping: React auto-escapes JSX — dangerouslySetInnerHTML is dangerous.

CSRF (Cross-Site Request Forgery):
  Attacker tricks a victim's browser into making an unwanted request to a site where victim is authenticated.
  Victim is logged into bank.com. Attacker's evil.com sends POST /transfer to bank.com.
  Bank sees valid session cookie → transfers money.
  Prevention:
    CSRF token: random token in form/header. Server validates token. Attacker can't know it.
    SameSite cookie attribute: SameSite=Strict (cookie only sent on same-site requests).
    Custom request header: AJAX requests with custom header blocked by CORS for cross-origin.

Edge Case:
  XSS can bypass CSRF protection — attacker's script can read CSRF token from page.
  Fix both together: httpOnly cookies (XSS-safe) + SameSite=Strict (CSRF-safe).`,
        ascii: `CSRF attack:
  1. Victim logs into bank.com → bank sets cookie (session)
  2. Victim visits evil.com (still logged in to bank)
  3. evil.com auto-submits form: POST bank.com/transfer {amount=1000, to=attacker}
  4. Browser sends bank cookie with request → bank processes transfer

  Fix: Bank requires CSRF token in form — attacker's form doesn't have it → rejected`,
      },
    ],

    formulas: [
      { label: 'JWT structure',          formula: 'Base64(header).Base64(payload).Signature' },
      { label: 'JWT expiry',             formula: 'Access token: 15min–1hr. Refresh token: days–weeks.' },
      { label: 'Password hashing',       formula: 'bcrypt/Argon2 with salt. Never MD5/SHA1 for passwords.' },
      { label: 'Session storage',        formula: 'httpOnly cookie for session ID. Redis/DB stores session data.' },
      { label: 'XSS prevention',         formula: 'Escape output + CSP + httpOnly cookies.' },
      { label: 'CSRF prevention',        formula: 'CSRF token + SameSite=Strict cookie.' },
      { label: 'OAuth2 code flow',       formula: 'Redirect → consent → code → exchange for token (server-side).' },
    ],

    freqTypes: [
      {
        type: 'JWT vs Session — which to use and why',
        approach: 'Stateful vs stateless, scalability, revocation, storage.',
        example: {
          q: 'Compare JWT and session-based authentication. When would you use each?',
          steps: [
            'Sessions: stateful — server stores session in Redis. Easy to revoke (delete from Redis). Requires sticky LB or shared session store.',
            'JWT: stateless — no server storage. Scales horizontally (any server validates). Hard to revoke before expiry.',
            'Use sessions: traditional web apps, when immediate revocation is critical (admin panel).',
            'Use JWT: REST APIs, SPAs, mobile apps, microservices — stateless design needed.',
            'Security: store JWT in httpOnly cookie, not localStorage — prevents XSS access.',
          ],
          answer: 'Sessions: stateful, revocable. JWT: stateless, scalable. Store in httpOnly cookie either way.',
        },
      },
    ],
  },
};
