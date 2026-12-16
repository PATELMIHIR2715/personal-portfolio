import type { BlogPost } from "./blogTypes";

export const EXTENDED_BLOG_POSTS: BlogPost[] = [
  {
    slug: "idempotent-payment-webhooks-razorpay",
    title: "Designing Idempotent Payment Webhook Pipelines in Node.js & PostgreSQL",
    excerpt:
      "Handling HMAC signature verification, duplicate delivery, out-of-order events, and ledger safety in production payment infrastructure.",
    category: "Backend Architecture",
    readTime: "8 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Payments", "Webhooks", "PostgreSQL", "Node.js", "Idempotency"],
    content: `
### Why Naive Webhook Handlers Corrupt Financial State

Payment gateways deliver webhooks with **at-least-once semantics**. Under network retries, gateway failovers, or slow acknowledgments, your endpoint will inevitably receive the same \`payment.captured\` event multiple times—or receive \`refund.processed\` before a delayed \`payment.captured\` webhook arrives.

If a controller blindly checks \`if (status !== "PAID")\` in memory and credits an order, two simultaneous retries can double-credit a wallet or trigger duplicate fulfillment emails. Production payment pipelines require **raw-body HMAC verification, persistent event deduplication, and monotonic state transitions**.

---

### Step 1: Verify Signatures Against Raw Bytes

Middleware like \`express.json()\` alters whitespace and key ordering when serializing back to a string, which breaks cryptographic HMAC verification. Always preserve the raw \`Buffer\` before JSON parsing.

\`\`\`typescript
import crypto from "node:crypto";
import type { Request, Response } from "express";

export function verifyWebhookSignature(
  rawBody: Buffer,
  signature: string,
  secret: string
): boolean {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const sigBuf = Buffer.from(signature, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, expBuf);
}
\`\`\`

Using \`crypto.timingSafeEqual\` prevents timing side-channel leaks while guaranteeing byte-exact signature validation.

---

### Step 2: Deduplicate with a Unique Webhook Event Ledger

Store each provider event ID inside a PostgreSQL \`webhook_events\` table with a \`UNIQUE\` constraint on \`(provider, event_id)\`. Inside the same transaction that updates the order status, insert the event row first.

\`\`\`typescript
export async function processPaymentWebhook(event: PaymentEvent) {
  return prisma.$transaction(async (tx) => {
    try {
      await tx.webhookEvent.create({
        data: { provider: "razorpay", eventId: event.id, type: event.type },
      });
    } catch (err: unknown) {
      if (isUniqueViolation(err)) {
        return { status: "duplicate_ignored" };
      }
      throw err;
    }

    await applyMonotonicOrderTransition(tx, event);
    return { status: "processed" };
  });
}
\`\`\`

---

### Key Architectural Principles

1. **Acknowledge Fast, Process Safely**: Return \`200 OK\` immediately once the verified event is persisted; never run slow invoice PDF generation inline on the webhook socket.
2. **Enforce Monotonic Transitions**: Never allow a stale \`authorized\` webhook to overwrite an already \`captured\` or \`refunded\` order state.
3. **Log Unmatched Events**: Store unrecognized event types in a dead-letter audit table so finance and engineering teams can replay them cleanly after schema updates.
    `,
  },
  {
    slug: "database-indexing-postgresql-query-plans",
    title: "PostgreSQL Indexing Strategies: Composite B-Trees, Partial Indexes & EXPLAIN ANALYZE",
    excerpt:
      "How to turn 400ms sequential scans into sub-2ms index-only lookups across multi-tenant relational tables.",
    category: "Backend Architecture",
    readTime: "9 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["PostgreSQL", "Indexing", "SQL", "Performance", "Prisma"],
    content: `
### Why Single-Column Indexes Aren't Enough

Adding \`@index\` on individual foreign keys works at 5,000 rows, yet production queries frequently filter by multiple predicates and sort by timestamp simultaneously—such as fetching open carpool trips from Ahmedabad to Gandhinagar ordered by departure time.

When PostgreSQL has only single-column indexes, the planner often falls back to a **Sequential Scan** or merges large bitmaps in memory. Designing **composite and partial B-Tree indexes** aligned with real query shapes keeps latency flat as tables scale into millions of rows.

---

### Leftmost Prefix Rule in Composite B-Trees

A composite index \`(origin_city, destination_city, departure_at)\` stores entries sorted lexicographically by the first column, then the second, then the third.

\`\`\`sql
CREATE INDEX CONCURRENTLY idx_trips_route_departure
ON trips (origin_city, destination_city, departure_at ASC)
WHERE status = 'OPEN';
\`\`\`

Look at what that **partial composite index** achieves:

1. **Tiny Index Footprint**: Completed and cancelled trips (often 90%+ of historical rows) are excluded by \`WHERE status = 'OPEN'\`, keeping the active index hot inside shared buffers.
2. **Zero In-Memory Sort**: Because \`departure_at\` is the trailing indexed column for fixed \`origin_city\` and \`destination_city\`, \`ORDER BY departure_at ASC LIMIT 20\` reads the first 20 matching leaf tuples and stops immediately.
3. **Zero Write Downtime**: \`CREATE INDEX CONCURRENTLY\` builds the index without locking inserts or seat updates.

---

### Reading EXPLAIN (ANALYZE, BUFFERS)

Never optimize SQL blind. Always verify that your production query uses \`Index Scan\` or \`Index Only Scan\` rather than scanning discarded heap pages.

\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, driver_id, departure_at, available_seats
FROM trips
WHERE origin_city = 'Ahmedabad'
  AND destination_city = 'Gandhinagar'
  AND status = 'OPEN'
ORDER BY departure_at ASC
LIMIT 20;
\`\`\`

Watch specifically for **Buffers: shared hit** versus **shared read** and **Rows Removed by Filter**—a high filter-removal ratio signals a missing predicate or wrong column order in your index.

---

### Key Engineering Takeaways

1. **Equality Columns First, Range/Sort Last**: Place exact-match predicates (\`tenant_id\`, \`origin_city\`) before range filters (\`>\`, \`BETWEEN\`) or \`ORDER BY\` columns.
2. **Use Partial Indexes for Skewed States**: Indexing only \`WHERE deleted_at IS NULL\` or \`WHERE status = 'PENDING'\` dramatically shrinks index size and speeds up \`VACUUM\`.
3. **Avoid Over-Indexing Write-Heavy Tables**: Every extra B-Tree adds write amplification on \`INSERT\` and \`UPDATE\`; audit \`pg_stat_user_indexes\` quarterly to drop unused indexes.
    `,
  },
  {
    slug: "keyset-cursor-pagination-vs-offset",
    title: "Why OFFSET Pagination Breaks at Scale—And How Keyset Cursor Pagination Fixes It",
    excerpt:
      "Eliminating deep-page latency spikes and duplicate feed items using composite (created_at, id) keyset cursors in PostgreSQL and Prisma.",
    category: "Backend Architecture",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["PostgreSQL", "Pagination", "API Design", "Prisma", "Performance"],
    content: `
### The Hidden Cost of LIMIT / OFFSET

Most REST APIs start with \`?page=25&limit=20\`, translating to \`OFFSET 480 LIMIT 20\`. At small offsets, it feels instantaneous. At \`OFFSET 200000\`, PostgreSQL still has to scan and discard all 200,000 preceding rows before returning your 20 items—making deep pagination O(N) per request.

Worse, in live feeds where new trips or audit logs arrive every second, \`OFFSET\` shifts every page boundary underneath the user, causing items to **repeat across page transitions** or get skipped silently.

---

### Deterministic Keyset Cursors with Tie-Breakers

Keyset (seek) pagination remembers the exact last seen item and asks the database for rows strictly beyond it. Because timestamps alone can collide when two records commit in the same millisecond, always pair \`created_at\` with a unique \`id\` tie-breaker.

\`\`\`sql
SELECT id, title, created_at
FROM audit_logs
WHERE (created_at, id) < ($1::timestamptz, $2::uuid)
ORDER BY created_at DESC, id DESC
LIMIT 21;
\`\`\`

Fetching \`limit + 1\` rows (e.g., \`21\` when the page size is \`20\`) tells the API cleanly whether \`hasNextPage\` is \`true\` without running an expensive \`SELECT COUNT(*)\` across the entire table.

---

### Implementing Cleanly in TypeScript & Prisma

Encode \`{ createdAt, id }\` as an opaque Base64URL cursor so API consumers treat it purely as a token rather than constructing brittle timestamp query strings manually.

\`\`\`typescript
export function encodeCursor(createdAt: Date, id: string): string {
  return Buffer.from(JSON.stringify({ t: createdAt.toISOString(), id })).toString("base64url");
}

export async function listFeedPage(cursor?: string, take = 20) {
  const decoded = cursor ? JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) : null;

  const rows = await prisma.auditLog.findMany({
    take: take + 1,
    ...(decoded && {
      cursor: { id: decoded.id },
      skip: 1,
    }),
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });

  const hasMore = rows.length > take;
  const items = hasMore ? rows.slice(0, take) : rows;
  const nextCursor = hasMore ? encodeCursor(items[items.length - 1].createdAt, items[items.length - 1].id) : null;

  return { items, nextCursor };
}
\`\`\`

---

### When to Keep Offset vs. Cursor

1. **Infinite Feeds, Logs & Search Results**: Always use keyset cursors for stable O(1) index seeks regardless of depth.
2. **Admin Tables with Arbitrary Page Jumps**: Use offset only when users explicitly jump to "Page 8" on bounded datasets—and cap maximum allowed page depth.
    `,
  },
  {
    slug: "zero-downtime-prisma-schema-migrations",
    title: "Zero-Downtime PostgreSQL & Prisma Migrations Using Expand-and-Contract",
    excerpt:
      "How to rename columns, backfill millions of rows, and deploy schema changes across rolling Node.js containers without breaking live requests.",
    category: "Cloud & DevOps",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["PostgreSQL", "Prisma", "DevOps", "Migrations", "Zero Downtime"],
    content: `
### Why Direct Destructive Migrations Cause Outages

During a rolling deployment, two versions of your Node.js backend run simultaneously for 30 to 120 seconds: old containers running the previous Prisma client and new containers running the updated schema.

If a migration renames \`phone\` to \`mobile_number\` or adds a \`NOT NULL\` column without a default in a single deploy, **old containers immediately fail with SQL errors**—or PostgreSQL acquires an \`ACCESS EXCLUSIVE\` lock while rewriting the table, stalling all live traffic.

---

### The Four-Phase Expand-and-Contract Pattern

Safe production schema evolution splits breaking changes into backward-compatible steps:

1. **Expand**: Add the new nullable column (\`mobile_number\`) alongside the legacy column (\`phone\`).
2. **Dual-Write & Backfill**: Deploy application code that reads \`mobile_number ?? phone\`, writes both columns on updates, and runs an idempotent batch script to backfill historical rows.
3. **Validate Constraint Safely**: Add \`NOT NULL\` using a \`NOT VALID\` check constraint first, then \`VALIDATE CONSTRAINT\` (which avoids blocking reads/writes).
4. **Contract**: Once old containers are gone, drop dual-writes and remove the legacy column in a follow-up deploy.

---

### Safe Batched Backfills & Lock Timeouts

Never run \`UPDATE users SET mobile_number = phone\` across an entire large table in one transaction. Batch by primary key ranges and always set \`lock_timeout\` so a migration never queues behind a long analytics query and blocks the whole app.

\`\`\`sql
SET lock_timeout = '2s';

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS mobile_number VARCHAR(20);

ALTER TABLE users
  ADD CONSTRAINT chk_mobile_present
  CHECK (mobile_number IS NOT NULL) NOT VALID;

ALTER TABLE users
  VALIDATE CONSTRAINT chk_mobile_present;
\`\`\`

---

### Key Deployment Guardrails

1. **Keep Migrations Separate from App Startup**: Run \`prisma migrate deploy\` as an explicit CI/CD pre-deploy job rather than letting 6 booting containers race to migrate on startup.
2. **Use lock_timeout on Every DDL**: Failing fast after 2 seconds is infinitely better than piling up 500 blocked HTTP requests behind a locked table.
    `,
  },
  {
    slug: "distributed-rate-limiting-token-bucket-redis",
    title: "Distributed Rate Limiting with Redis Lua Scripts: Fixed Window vs. Token Bucket",
    excerpt:
      "Preventing boundary-burst spikes and race conditions across multiple Node.js instances using atomic Redis Lua rate limiters.",
    category: "System Design",
    readTime: "8 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["System Design", "Redis", "Lua", "Rate Limiting", "Security"],
    content: `
### Why Naive Fixed-Window Counters Allow 2x Traffic Bursts

A simple \`INCR\` + \`EXPIRE\` counter resets cleanly at the top of every minute. However, if a client sends 100 requests at \`12:00:59\` and another 100 requests at \`12:01:01\`, your API just absorbed **200 requests in 2 seconds**—double your intended threshold.

When running multiple stateless Node.js containers behind a load balancer, in-memory limiters also fail because each container tracks only its local slice. Moving to an **atomic Redis Token Bucket implemented in Lua** solves both distributed consistency and burst smoothing.

---

### Token Bucket Mechanics

Each API key or IP owns a virtual bucket holding up to \`capacity\` tokens, refilling smoothly at \`refillRate\` tokens per second. Normal short bursts consume available capacity, while sustained abuse is throttled smoothly and returns accurate \`Retry-After\` headers.

\`\`\`
[ Incoming Request ] ---> [ Redis Lua EVALSHA ]
                             |-- Compute elapsed refill
                             |-- tokens >= 1 ? Consume 1 & ALLOW
                             |-- tokens <  1 ? Return retryAfterMs & 429
\`\`\`

---

### Atomic Redis Lua Script

Executing the read-refill-decrement cycle inside a single Redis Lua script guarantees **zero race conditions** across concurrent Node.js workers with a single network round-trip.

\`\`\`typescript
const TOKEN_BUCKET_LUA = \`
local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local refill_per_ms = tonumber(ARGV[2])
local now_ms = tonumber(ARGV[3])

local data = redis.call("HMGET", key, "tokens", "ts")
local tokens = tonumber(data[1]) or capacity
local last_ts = tonumber(data[2]) or now_ms

local elapsed = math.max(0, now_ms - last_ts)
tokens = math.min(capacity, tokens + (elapsed * refill_per_ms))

local allowed = 0
if tokens >= 1 then
  tokens = tokens - 1
  allowed = 1
end

redis.call("HMSET", key, "tokens", tokens, "ts", now_ms)
redis.call("PEXPIRE", key, math.ceil(capacity / refill_per_ms))
return { allowed, math.floor(tokens) }
\`;
\`\`\`

---

### Production Best Practices

1. **Always Set Standard Headers**: Return \`X-RateLimit-Remaining\` and \`Retry-After\` on \`429 Too Many Requests\` so legitimate SDK clients back off gracefully.
2. **Fail Open or Closed Deliberately**: For non-critical read endpoints, fail open if Redis blips; for OTP/login endpoints, fall back to a strict local emergency limiter rather than disabling protection.
    `,
  },
  {
    slug: "caching-patterns-cache-aside-stampede",
    title: "Production Caching Patterns: Cache-Aside, TTL Jitter & Stampede Prevention",
    excerpt:
      "Designing fast Redis read caches that stay consistent with PostgreSQL and never collapse under thundering-herd key expirations.",
    category: "System Design",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Redis", "Caching", "System Design", "Node.js", "Scalability"],
    content: `
### Beyond Basic \`redis.get\` / \`redis.set\`

Adding Redis in front of PostgreSQL looks simple until a popular key expires during peak traffic. Suddenly, 200 concurrent requests miss the cache simultaneously, slam the exact same expensive aggregation query into PostgreSQL, and spike CPU to 100%—a classic **cache stampede**.

Production caching requires **TTL jitter, single-flight request coalescing, and explicit invalidation boundaries**.

---

### Single-Flight In-Process Coalescing + Jitter

When multiple requests on a Node.js instance miss the same key at once, sharing one in-flight \`Promise\` collapses 50 database queries into 1. Adding random jitter to TTLs prevents thousands of keys seeded at boot from expiring in lockstep.

\`\`\`typescript
const inFlight = new Map<string, Promise<unknown>>();

export async function getCachedOrCompute<T>(
  key: string,
  baseTtlSec: number,
  loader: () => Promise<T>
): Promise<T> {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached) as T;

  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  const work = (async () => {
    try {
      const value = await loader();
      const jitter = Math.floor(Math.random() * Math.max(5, baseTtlSec * 0.15));
      await redis.set(key, JSON.stringify(value), "EX", baseTtlSec + jitter);
      return value;
    } finally {
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, work);
  return work;
}
\`\`\`

---

### Choosing the Right Invalidation Strategy

1. **Event-Driven Deletion on Write**: Delete the cache key immediately *after* the PostgreSQL write commits (never update the cache blindly with stale concurrent values).
2. **Versioned Key Namespaces**: Prefix keys like \`rbac:v3:user:\${id}\` so schema or payload shape changes roll out cleanly without poisoning old servers.
3. **Cache Empty Results Briefly**: Cache negative lookups (\`null\`) with a short 30-second TTL to shield your database from repeated probes against non-existent IDs.
    `,
  },
  {
    slug: "jwt-refresh-token-rotation-reuse-detection",
    title: "Hardening JWT Authentication: Short-Lived Access Tokens & Reuse Detection",
    excerpt:
      "Closing stateless JWT revocation gaps using HttpOnly cookies, rotating refresh token families, and automatic replay detection.",
    category: "Security & Auth",
    readTime: "8 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["JWT", "Auth", "Security", "Cookies", "PostgreSQL"],
    content: `
### The Stateless JWT Revocation Dilemma

Purely stateless 7-day JWT access tokens have a well-known flaw: if a token leaks or a user's permissions are downgraded, you cannot revoke the token until it expires naturally—unless you query a blocklist on every single API request, defeating the point of stateless verification.

The standard production solution pairs **short-lived 10-minute JWT access tokens** with **opaque, rotating refresh tokens stored in \`HttpOnly\` cookies**.

---

### Token Rotation & Replay Reuse Detection

Every refresh token belongs to a \`familyId\`. Each time the client exchanges a refresh token at \`/auth/refresh\`, the server marks the old token as \`usedAt = NOW()\` and issues a fresh child token in the same family.

If an attacker—or victim—ever presents an **already-used** refresh token, the server detects replay immediately and revokes the **entire token family**, forcing a clean re-login.

\`\`\`typescript
export async function rotateRefreshToken(rawToken: string) {
  const tokenHash = sha256(rawToken);
  const record = await prisma.refreshToken.findUnique({ where: { tokenHash } });

  if (!record || record.revokedAt) {
    throw new Error("Invalid session");
  }

  // Reuse detected: invalidate entire token family immediately
  if (record.usedAt) {
    await prisma.refreshToken.updateMany({
      where: { familyId: record.familyId },
      data: { revokedAt: new Date() },
    });
    throw new Error("Session compromised; re-authentication required");
  }

  return issueNextInFamily(record);
}
\`\`\`

---

### Cookie Security Flags Checklist

1. **\`httpOnly: true\`**: Prevents JavaScript (\`XSS\`) from reading refresh tokens via \`document.cookie\`.
2. **\`secure: true\` + \`sameSite: "lax"\`**: Blocks plaintext interception and mitigates cross-site request forgery on refresh routes.
3. **Hash Stored Refresh Tokens**: Store \`SHA-256(token)\` in PostgreSQL rather than plaintext tokens—treating refresh tokens with the same care as passwords.
    `,
  },
  {
    slug: "circuit-breakers-timeouts-resilient-apis",
    title: "Building Resilient External API Integrations with Timeouts & Circuit Breakers",
    excerpt:
      "Preventing slow third-party gateways, Notion syncs, or SMS providers from cascading into total Node.js service outages.",
    category: "System Design",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Resilience", "System Design", "Node.js", "TypeScript", "APIs"],
    content: `
### How One Slow Dependency Takes Down Your Whole Backend

External integrations—payment gateways, SMS OTP providers, or Notion sync APIs—do not always fail fast with \`500\`. Often they **hang silently for 60 seconds** until TCP sockets time out.

Without strict outbound \`AbortSignal.timeout()\` limits and a **circuit breaker**, hanging upstream calls tie up database connections, memory buffers, and HTTP worker capacity until healthy endpoints in your own app start failing too.

---

### Three-State Circuit Breaker Lifecycle

A circuit breaker tracks recent failures for a specific downstream host and switches cleanly across three states:

\`\`\`
  [ CLOSED ] --(failureRate > threshold)--> [ OPEN (Fast-Fail) ]
      ^                                           |
      |                                   (cooldown elapsed)
  (probe succeeds)                                v
  [ HALF-OPEN ] <---------------------------------+
\`\`\`

---

### Lightweight TypeScript Breaker Wrapper

\`\`\`typescript
export class CircuitBreaker {
  private failures = 0;
  private openedAt = 0;

  constructor(
    private readonly maxFailures = 5,
    private readonly cooldownMs = 15_000
  ) {}

  async exec<T>(fn: (signal: AbortSignal) => Promise<T>): Promise<T> {
    if (this.failures >= this.maxFailures) {
      if (Date.now() - this.openedAt < this.cooldownMs) {
        throw new Error("Circuit open: fast-failing upstream call");
      }
    }

    try {
      const result = await fn(AbortSignal.timeout(4000));
      this.failures = 0;
      return result;
    } catch (err) {
      this.failures += 1;
      if (this.failures >= this.maxFailures) this.openedAt = Date.now();
      throw err;
    }
  }
}
\`\`\`

---

### Pairing Breakers with Jittered Retries

1. **Retry Only Idempotent Safe Failures**: Retry \`502/503/504\` and network timeouts on \`GET\` or idempotency-keyed \`POST\` requests—never retry \`400\` validation errors.
2. **Add Full Jitter to Backoff**: Spread retry delays randomly so recovering services aren't hit by synchronized retry waves.
    `,
  },
  {
    slug: "outbox-pattern-reliable-domain-events",
    title: "The Transactional Outbox Pattern: Syncing PostgreSQL & BullMQ Reliably",
    excerpt:
      "Eliminating dual-write bugs between relational database commits and Redis background job queues with an atomic outbox table.",
    category: "Distributed Queues",
    readTime: "8 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Outbox Pattern", "PostgreSQL", "BullMQ", "Distributed Systems", "Node.js"],
    content: `
### The Dual-Write Consistency Trap

Every full-stack backend eventually writes to two systems at once: committing a booking in PostgreSQL and pushing a notification job into Redis/BullMQ.

What happens if PostgreSQL commits, and **Redis is unreachable for 300ms** right before \`queue.add()\` executes? Your database says the booking is confirmed, yet the confirmation email or driver alert **never fires**. Conversely, if you enqueue before \`COMMIT\` and the transaction rolls back, your worker processes a ghost booking.

---

### Atomic Commit via \`outbox_events\`

The **Transactional Outbox Pattern** solves dual-writes by storing the domain event inside PostgreSQL **in the exact same ACID transaction** as the business state change.

\`\`\`typescript
export async function confirmBookingWithEvent(bookingId: string) {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.update({
      where: { id: bookingId },
      data: { status: "CONFIRMED" },
    });

    await tx.outboxEvent.create({
      data: {
        aggregateType: "Booking",
        aggregateId: booking.id,
        eventType: "booking.confirmed",
        payload: { bookingId: booking.id, tripId: booking.tripId },
      },
    });

    return booking;
  });
}
\`\`\`

---

### Polling & Relaying to BullMQ Safely

A lightweight relay loop (or \`SKIP LOCKED\` batch worker) reads unpublished rows from \`outbox_events\`, pushes them to BullMQ using \`jobId: outboxRow.id\` for deduplication, and marks \`publishedAt = NOW()\`.

\`\`\`sql
SELECT id, event_type, payload
FROM outbox_events
WHERE published_at IS NULL
ORDER BY created_at ASC
LIMIT 50
FOR UPDATE SKIP LOCKED;
\`\`\`

---

### Why This Scales Cleanly

1. **Zero Lost Events**: Even if Redis restarts for 2 minutes, unpublished events remain safely durable in PostgreSQL until relayed.
2. **Idempotent Delivery**: Passing the outbox UUID as BullMQ's \`jobId\` prevents duplicate worker execution if the relay crashes right before marking \`published_at\`.
    `,
  },
  {
    slug: "multi-stage-docker-nodejs-ci-cd",
    title: "Optimizing Multi-Stage Docker Builds & GitHub Actions CI/CD for Next.js",
    excerpt:
      "Cutting container image sizes by 75% with Next.js standalone output, non-root runtime users, and cached GitHub Actions pipelines.",
    category: "Cloud & DevOps",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Docker", "GitHub Actions", "Next.js", "CI/CD", "DevOps"],
    content: `
### Why Single-Stage Node Images Bloat Deploys

Copying your entire repo, \`devDependencies\`, TypeScript compiler, and \`.next/cache\` into a single Docker image routinely produces **1.2GB+ containers**. Slow image pulls delay auto-scaling, waste CI minutes, and ship unnecessary build tools into production.

Using a **three-stage Dockerfile** with Next.js \`output: "standalone"\` strips runtime images down below **180MB** while hardening container security.

---

### Three-Stage Production Dockerfile

\`\`\`dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static
COPY --from=builder --chown=app:app /app/public ./public
USER app
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\`

---

### Fast CI Pipelines in GitHub Actions

1. **Separate Fast Checks From Builds**: Run \`tsc --noEmit\` and \`eslint\` before building Docker layers so type errors fail in 20 seconds instead of 4 minutes.
2. **Cache \`npm\` and BuildKit Layers**: Enable \`actions/setup-node\` caching alongside \`docker/build-push-action\` \`type=gha\` layer cache so unchanged dependency stages resolve instantaneously.
3. **Run as Non-Root User**: Always drop privileges via \`USER app\` in the final stage to limit blast radius in production.
    `,
  },
  {
    slug: "structured-logging-request-tracing-nodejs",
    title: "End-to-End Request Tracing in Express & BullMQ Using AsyncLocalStorage",
    excerpt:
      "Correlating HTTP requests, Prisma queries, and async background jobs with a single traceId—without passing context manually everywhere.",
    category: "Developer Tooling",
    readTime: "6 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Observability", "Node.js", "AsyncLocalStorage", "Logging", "Express"],
    content: `
### Why \`console.log\` Fails Under Concurrent Traffic

When 40 requests hit an Express server concurrently, interleaved plain-text logs make debugging nearly impossible. You cannot tell which database error or Redis retry belonged to which user booking unless every log line shares a **correlation \`traceId\`**.

Instead of threading \`req.traceId\` through 15 service and utility function signatures, Node's built-in **\`AsyncLocalStorage\`** propagates request context transparently across \`async/await\` boundaries.

---

### Request Context Store Middleware

\`\`\`typescript
import { AsyncLocalStorage } from "node:async_hooks";
import crypto from "node:crypto";
import type { Request, Response, NextFunction } from "express";

export const traceStore = new AsyncLocalStorage<{ traceId: string; userId?: string }>();

export function tracingMiddleware(req: Request, res: Response, next: NextFunction) {
  const traceId = (req.headers["x-request-id"] as string) || crypto.randomUUID();
  res.setHeader("x-request-id", traceId);

  traceStore.run({ traceId }, () => next());
}

export function logInfo(message: string, meta: Record<string, unknown> = {}) {
  const ctx = traceStore.getStore();
  console.log(JSON.stringify({ level: "info", traceId: ctx?.traceId, message, ...meta }));
}
\`\`\`

---

### Propagating Traces Into BullMQ Workers

When a controller enqueues a background job, include \`traceId: traceStore.getStore()?.traceId\` in the job payload. On the worker side, wrap job execution inside \`traceStore.run({ traceId: job.data.traceId }, ...)\` so every log from the initial HTTP POST all the way to the async SMS dispatch links together cleanly in production log viewers.
    `,
  },
  {
    slug: "api-versioning-backward-compatibility-rest",
    title: "Evolving Production REST APIs Without Breaking Existing Clients",
    excerpt:
      "Practical strategies for additive JSON evolution, deprecation headers, and contract testing across mobile and web consumers.",
    category: "Backend Architecture",
    readTime: "6 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["REST API", "TypeScript", "Contract Testing", "Versioning", "Backend"],
    content: `
### Why Breaking API Changes Happen Accidentally

Renaming a response field from \`userName\` to \`fullName\` or tightening an optional parameter into required instantly breaks cached browser tabs and older mobile builds that haven't refreshed yet.

Treating published JSON schemas as **additive contracts** avoids disruptive \`/v1\` → \`/v2\` rewrites for routine product iterations.

---

### Four Rules for Additive API Evolution

1. **Add Fields, Never Rename In-Place**: Introduce \`fullName\` while continuing to populate \`userName\` during a deprecation window.
2. **Accept Both Formats on Input**: Use Zod \`.transform()\` on request bodies to normalize legacy and new field names cleanly into one internal domain type.
3. **Emit Standard Deprecation Headers**: Signal sunsetting endpoints explicitly via \`Deprecation\` and \`Sunset\` HTTP headers so integrators notice before removal.
4. **Never Re-Use Enum Meanings**: Add new status values rather than overloading existing status strings with new semantics.

---

### Normalizing Legacy & Modern Payloads with Zod

\`\`\`typescript
import { z } from "zod";

const UpdateProfileSchema = z
  .object({
    fullName: z.string().min(2).optional(),
    userName: z.string().min(2).optional(),
  })
  .refine((d) => Boolean(d.fullName || d.userName), {
    message: "Either fullName or userName is required",
  })
  .transform((d) => ({
    resolvedName: (d.fullName ?? d.userName)!,
  }));
\`\`\`

Centralizing backward compatibility at the Zod boundary keeps core business services completely clean of legacy field branching.
    `,
  },
  {
    slug: "nextjs-app-router-server-client-boundaries",
    title: "Architecting Server vs. Client Component Boundaries in Next.js App Router",
    excerpt:
      "Keeping JavaScript bundles lean, isolating interactive islands cleanly, and avoiding accidental client hydration bloat in Next.js.",
    category: "Frontend Engineering",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Next.js", "React", "App Router", "Performance", "TypeScript"],
    content: `
### Pushing \`"use client"\` to the Leaves

A common Next.js App Router mistake is slapping \`"use client"\` at the top of a page layout or article wrapper because one child component needs \`useState\`—such as a copy button or interactive tab switcher. Doing so forces the entire page tree, markdown parser, and static data structures into the client JavaScript bundle.

Keeping pages as **React Server Components (RSC)** by default and pushing \`"use client"\` down to small, focused interactive leaves gives both instant static HTML rendering and minimal client hydration cost.

---

### Composing Server Content Inside Client Wrappers

Even when an outer shell needs pointer events or state (like a sticky drawer or scroll wrapper), pass Server-rendered markup through \`children\` instead of converting the inner content into a client component.

\`\`\`tsx
// Server Component (page.tsx): static data stays off the client bundle
import { CodeTerminal } from "@/components/ui/code-terminal";

export default function CaseStudySection({ snippet }: { snippet: string }) {
  return (
    <section className="space-y-6">
      <h2 className="font-display text-2xl">Core Implementation</h2>
      <CodeTerminal
        title="service · handler.ts"
        tabs={[{ label: "handler.ts", filename: "handler.ts", code: snippet }]}
      />
    </section>
  );
}
\`\`\`

---

### Boundary Checklist Before Shipping

1. **Keep Data & Secrets Server-Only**: Fetch database records, read filesystem markdown, and assemble JSON-LD schemas directly in Server Components.
2. **Pass Serializable Props Across Boundaries**: Never pass class instances, \`Date\` objects without serialization, or callback functions from Server Components to Client Components.
3. **Measure Client Bundle Impact**: Periodically inspect \`next build\` route chunk output to confirm heavy libraries stay out of static marketing and blog pages.
    `,
  },
  {
    slug: "optimistic-ui-updates-rollback-react",
    title: "Designing Instant Optimistic UI Updates with Deterministic Rollback in React",
    excerpt:
      "Making task toggles, seat locks, and dashboard actions feel instantaneous while handling server rejections and out-of-order responses cleanly.",
    category: "Frontend Engineering",
    readTime: "6 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["React.js", "Optimistic UI", "State Management", "TypeScript", "UX"],
    content: `
### Why Spinners Hurt Perceived Speed

Waiting 350ms for a round-trip API response before flipping a to-do checkbox or bookmark toggle makes an interface feel sluggish—even when the backend is healthy. **Optimistic UI** applies the expected visual state immediately on click while confirming asynchronously with the server.

The trap is naive optimistic state: if two clicks happen quickly and the first request fails late, blindly resetting to the initial snapshot can overwrite the user's newer action.

---

### Versioned Optimistic Rollback Pattern

Track a monotonic revision counter (or snapshot per item ID) so a failed network call only rolls back if no newer mutation has superseded it.

\`\`\`typescript
export function createOptimisticToggle<T extends { id: string; done: boolean }>() {
  const revisions = new Map<string, number>();

  return async function toggleItem(
    id: string,
    applyLocal: (nextDone: boolean) => void,
    currentDone: boolean,
    persist: (nextDone: boolean) => Promise<void>
  ) {
    const nextRev = (revisions.get(id) ?? 0) + 1;
    revisions.set(id, nextRev);

    const target = !currentDone;
    applyLocal(target);

    try {
      await persist(target);
    } catch {
      if (revisions.get(id) === nextRev) {
        applyLocal(currentDone);
      }
    }
  };
}
\`\`\`

---

### When *Not* to Use Optimistic UI

1. **Irreversible Financial Writes**: Never optimistically mark a payment or seat purchase "Confirmed" before PostgreSQL commits—use clear pending state instead.
2. **Low-Stakes Toggles & Filters**: Likes, bookmarks, checklist items, and draft saves benefit dramatically from instant optimistic feedback paired with quiet error toasts on rollback.
    `,
  },
  {
    slug: "accessible-keyboard-first-ui-components",
    title: "Engineering Accessible, Keyboard-First Interactive Components Beyond Basic ARIA",
    excerpt:
      "Implementing visible focus rings, Escape/arrow keyboard flows, semantic landmarks, and reduced-motion fallbacks in React & Tailwind.",
    category: "Frontend Engineering",
    readTime: "6 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Accessibility", "a11y", "React.js", "Tailwind CSS", "Motion"],
    content: `
### Accessibility Is Architecture, Not a Post-Launch Audit

Expressive motion and custom visual cards should never lock out keyboard users, screen readers, or visitors sensitive to rapid parallax animations. Building accessibility directly into component primitives takes less time than retrofitting dozens of pages later.

---

### Three Non-Negotiable Interactive Standards

1. **Native Elements First**: Use \`<button type="button">\` for actions and \`<Link href="...">\` for navigation—never attach \`onClick\` to clickable \`<div>\` elements without keyboard handlers.
2. **Respect \`prefers-reduced-motion\`**: Disable heavy scroll transforms, letter tumbling, and continuous spring loops whenever the OS prefers reduced motion.
3. **Explicit State & Focus Semantics**: Pair \`aria-expanded\`, \`aria-label\` on icon-only buttons, and crisp \`:focus-visible\` outlines across every interactive surface.

---

### Enforcing Reduced Motion Across CSS & Framer Motion

\`\`\`tsx
import { useReducedMotion } from "framer-motion";

export function MotionCard({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={
        prefersReduced
          ? "transition-none"
          : "transition-transform duration-200 hover:-translate-y-1"
      }
    >
      {children}
    </div>
  );
}
\`\`\`

Pairing \`useReducedMotion()\` in JavaScript timelines with a global \`@media (prefers-reduced-motion: reduce)\` stylesheet rule ensures every visitor experiences a fast, comfortable interface.
    `,
  },
  {
    slug: "schema-validation-zod-api-boundaries",
    title: "End-to-End Type Safety: Enforcing Runtime Validation at Every API Boundary with Zod",
    excerpt:
      "Closing the gap between TypeScript compile-time types and untrusted runtime JSON payloads across Express APIs and React forms.",
    category: "Full Stack Systems",
    readTime: "6 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["TypeScript", "Zod", "Validation", "Express", "Full Stack"],
    content: `
### TypeScript Types Vanish at Runtime

Writing \`const body = req.body as CreateTripInput\` gives comforting autocomplete in your editor—and **zero protection** when a client sends \`seats: "two"\`, an empty string, or extra unexpected fields in production.

Validating every external boundary (HTTP bodies, query params, environment variables, and webhook payloads) with **Zod** gives you one single source of truth for both runtime safety and inferred TypeScript types.

---

### Reusable Express Validation Middleware

\`\`\`typescript
import type { Request, Response, NextFunction } from "express";
import type { ZodTypeAny } from "zod";

export function validateBody(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      });
    }

    req.body = parsed.data;
    next();
  };
}
\`\`\`

Notice \`req.body = parsed.data\`: Zod strips unrecognized keys by default, preventing **mass-assignment vulnerabilities** (where a caller sneaks \`role: "admin"\` into a profile update payload).

---

### Validate \`process.env\` on Boot Too

Apply the exact same pattern at server startup using \`EnvSchema.parse(process.env)\`. Failing immediately with a clear missing-variable message during boot prevents mysterious runtime crashes 3 hours later when a rarely used webhook secret turns out to be \`undefined\`.
    `,
  },
  {
    slug: "graceful-shutdown-nodejs-kubernetes-workers",
    title: "Graceful Shutdown in Node.js: Draining HTTP Keep-Alives, Prisma & BullMQ Workers",
    excerpt:
      "Preventing dropped in-flight bookings, stale Redis job locks, and 502 errors during rolling deploys by handling SIGTERM properly.",
    category: "Cloud & DevOps",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Mihir Patel",
    tags: ["Node.js", "Graceful Shutdown", "BullMQ", "Prisma", "DevOps"],
    content: `
### What Happens When You Deploy Without Graceful Shutdown

When an orchestrator replaces a container, it sends \`SIGTERM\`, waits a grace period (typically 10–30 seconds), and then sends \`SIGKILL\`. If your Node.js process ignores \`SIGTERM\`—or exits immediately before finishing active work—two things break:

1. **In-Flight HTTP Requests Abort**: Users mid-checkout see \`502 Bad Gateway\` from the reverse proxy.
2. **BullMQ Jobs Stall Mid-Execution**: A worker running an SMS or report job gets killed before acknowledging completion, forcing the job to sit stalled until lock timeout expires.

---

### Ordered Shutdown Sequence

Shutdown must drain resources in **strict dependency order**—stop accepting new work first, wait for active work to finish, and close database/Redis connections last.

\`\`\`typescript
export function registerGracefulShutdown(
  server: HttpServer,
  worker: Worker
) {
  let shuttingDown = false;

  const shutdown = async (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(\`Received \${signal}, draining connections...\`);

    await Promise.all([
      new Promise<void>((resolve) => server.close(() => resolve())),
      worker.close(),
    ]);

    await prisma.$disconnect();
    await redis.quit();
    process.exit(0);
  };

  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
}
\`\`\`

---

### Crucial Details Often Missed

1. **Pair With \`/health/ready\` Returning 503**: Flip a readiness flag immediately on \`SIGTERM\` so load balancers stop routing new traffic before \`server.close()\` finishes draining keep-alive sockets.
2. **Add a Hard Safety Timeout**: Wrap shutdown in a \`setTimeout(() => process.exit(1), 25_000).unref()\` so a hung socket never stalls a container past the orchestrator's kill window.
    `,
  },
];
