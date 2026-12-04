import type { BlogCategory, BlogPost } from "./blogTypes";
import { EXTENDED_BLOG_POSTS } from "./blogPostsExtended";

export type { BlogCategory, BlogPost };

const BASE_BLOG_POSTS: BlogPost[] = [
  {
    slug: "redis-bullmq-background-queues",
    title: "Optimizing High-Throughput Background Job Queues with Redis & BullMQ in Node.js",
    excerpt:
      "How I designed reliable background job pipelines, Redis-backed OTP boarding flows, and sliding-window rate limiters for CarpoolApp.",
    category: "Distributed Queues",
    readTime: "8 min read",
    publishedAt: "February 2026",
    author: "Mihir Patel",
    tags: ["Redis", "BullMQ", "Node.js", "TypeScript", "CarpoolApp"],
    content: `
### Why Synchronous Request Handlers Break Under Real-Time Load

While engineering **CarpoolApp**—a ride-sharing platform with 50+ REST endpoints and live trip updates—several critical workflows could not safely execute inside an HTTP request lifecycle. Sending 6-digit boarding OTPs, automatically expiring unconfirmed trips, and promoting waitlisted passengers all involve external latency or scheduled state transitions.

Running those operations inline inside an Express controller ties up request workers, causes unpredictable tail latency when an SMS provider stalls, and risks partial writes if a request times out mid-flight. Moving side effects into **Redis and BullMQ** decouples user-facing response speed from background reliability.

---

### Three-Layer Queue Topology

To keep responsibilities clear across the backend, I structured async work into three isolated layers:

1. **HTTP Producer Layer**: Validates the domain action inside a PostgreSQL transaction, commits the state change, and enqueues an idempotent job payload.
2. **Redis Broker & Ephemeral Store**: Persists job states, delayed timers, exponential retry schedules, and short-lived boarding OTP keys.
3. **BullMQ Worker Pool**: Processes jobs asynchronously with bounded concurrency, per-second rate limiters, and structured failure handling.

\`\`\`
[ Client App ] ---> [ Express API + Postgres ] ---> [ Redis Broker ]
                                                          |
                                                    (Worker Pop)
                                                          v
                                                [ BullMQ Worker Pool ]
\`\`\`

---

### Redis OTP Boarding & Atomic Rate Limiting

During passenger pickup, drivers verify boarding using a 6-digit OTP cached in Redis with a strict 5-minute TTL. Because OTP verification endpoints are prime targets for brute-force guessing, every verification attempt passes through an atomic Redis sliding-counter check before touching the database.

\`\`\`typescript
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL!);

export async function checkRateLimit(
  keyPrefix: string,
  identifier: string,
  maxRequests = 5,
  windowSeconds = 60
): Promise<{ allowed: boolean; remaining: number }> {
  const key = \`ratelimit:\${keyPrefix}:\${identifier}\`;
  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, windowSeconds);
  }

  return {
    allowed: count <= maxRequests,
    remaining: Math.max(0, maxRequests - count),
  };
}
\`\`\`

Setting the expiry only when \`count === 1\` keeps the common path fast while guaranteeing keys never linger indefinitely in memory.

---

### Bounded Workers with Exponential Backoff

Unbounded workers can overwhelm your database or downstream APIs after an outage recovery spike. In BullMQ, pairing \`concurrency\` with \`limiter\` and \`attempts\` ensures smooth recovery without thundering herds.

\`\`\`typescript
import { Queue, Worker } from "bullmq";
import { redisConnection } from "../config/redis";

export const tripLifecycleQueue = new Queue("trip-lifecycle", {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 4,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 500,
    removeOnFail: 1000,
  },
});

export const tripWorker = new Worker(
  "trip-lifecycle",
  async (job) => {
    await reconcileTripState(job.data.tripId, job.data.targetStatus);
  },
  {
    connection: redisConnection,
    concurrency: 5,
    limiter: { max: 100, duration: 1000 },
  }
);
\`\`\`

---

### Key Engineering Takeaways

1. **Enqueue After Commit**: Never push a background job before the primary PostgreSQL transaction commits, or workers may query rows that do not yet exist.
2. **Design Idempotent Jobs**: Use deterministic job IDs (such as \`trip-expire:\${tripId}\`) so duplicate enqueue calls never trigger double notifications.
3. **Retain Failed Jobs for Inspection**: Keeping failed jobs capped in Redis gives immediate visibility into payload bugs without exhausting memory.
    `,
  },
  {
    slug: "rbac-permission-architecture",
    title: "Architecting Fine-Grained Role-Based Access Control (RBAC) in React & Node.js",
    excerpt:
      "Moving past brittle role-name conditionals to a capability-driven authorization matrix across Express middleware and React UI guards.",
    category: "Security & Auth",
    readTime: "7 min read",
    publishedAt: "January 2026",
    author: "Mihir Patel",
    tags: ["RBAC", "Node.js", "React.js", "JWT", "Security"],
    content: `
### The Problem with Hardcoded Role Checks

Across enterprise applications—like the **Motibhai Amin Award Portal** serving 7 distinct roles for Gujarat State Library, and multi-tenant workflows at **OpenXcell**—authorization rules evolve constantly. When components and route handlers rely on scattered checks like \`if (user.role === "admin" || user.role === "reviewer")\`, adding a new role requires hunting through dozens of files.

Switching to a **capability-based RBAC matrix** decouples *who a user is* from *what actions they are permitted to perform*.

---

### Defining a Typed Permission Matrix

Instead of checking role strings across the codebase, every protected action maps to a single typed permission key in a shared policy module.

\`\`\`typescript
export type Permission =
  | "submissions:read"
  | "submissions:score"
  | "reports:export"
  | "users:read"
  | "users:write"
  | "audit:view";

export const ROLE_MATRIX: Record<string, Permission[]> = {
  super_admin: [
    "submissions:read",
    "submissions:score",
    "reports:export",
    "users:read",
    "users:write",
    "audit:view",
  ],
  state_evaluator: ["submissions:read", "submissions:score", "reports:export"],
  district_officer: ["submissions:read", "reports:export"],
  auditor: ["submissions:read", "audit:view"],
};
\`\`\`

Because TypeScript enforces every permission literal at compile time, typos in route guards fail during build rather than silently blocking legitimate users in production.

---

### Server-Side Enforcement First

Client-side guards improve UX, but security lives strictly on the backend. Every Express route declares the minimum permission required before entering controller logic.

\`\`\`typescript
import { Request, Response, NextFunction } from "express";

export function requirePermission(permission: Permission) {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = req.user?.role;
    const granted = role ? ROLE_MATRIX[role] ?? [] : [];

    if (!granted.includes(permission)) {
      return res.status(403).json({
        error: "Forbidden: insufficient permissions",
        required: permission,
      });
    }

    next();
  };
}
\`\`\`

---

### Declarative React UI Guards

On the frontend, a lightweight guard component reads the authenticated user's resolved permission set and prevents unauthorized controls from cluttering the interface.

\`\`\`tsx
interface GuardProps {
  permission: Permission;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function PermissionGuard({ permission, fallback = null, children }: GuardProps) {
  const { permissions } = useAuth();
  if (!permissions.includes(permission)) {
    return <>{fallback}</>;
  }
  return <>{children}</>;
}
\`\`\`

---

### Key Engineering Takeaways

1. **Derive Permissions Server-Side**: Never trust permission arrays sent by the browser; resolve role policies from verified JWT claims or session state on the server.
2. **Separate Navigation from Authorization**: Hiding a button in React is a usability affordance, not an access control boundary.
3. **Audit Policy Changes**: Centralizing \`ROLE_MATRIX\` in one version-controlled file makes security reviews and compliance audits straightforward.
    `,
  },
  {
    slug: "config-driven-form-engine",
    title: "Building a Config-Driven Dynamic Form Engine in React & TypeScript",
    excerpt:
      "Cutting onboarding and admin form delivery time by 40% using typed JSON field blueprints, Zod schemas, and reusable Formik controls.",
    category: "Frontend Engineering",
    readTime: "6 min read",
    publishedAt: "December 2025",
    author: "Mihir Patel",
    tags: ["React.js", "TypeScript", "Zod", "Formik", "UI Systems"],
    content: `
### Why Hand-Coded Forms Slow Teams Down

In production SaaS and enterprise dashboards, teams repeatedly build variations of the same multi-section forms: onboarding flows, settings panels, and compliance profiles. Writing bespoke JSX, validation hooks, error slots, and responsive grids for every screen creates inconsistent spacing and slows feature delivery.

At **OpenXcell**, I architected a **config-driven form engine** using **React, TypeScript, Formik, and Zod** so teams declare *what fields exist* rather than wiring repetitive markup.

---

### Designing the Field Blueprint Contract

Each form screen is described as an ordered array of typed field definitions. Layout spans, conditional visibility rules, options, and validation schemas live together in one predictable contract.

\`\`\`typescript
import { z } from "zod";

export type FieldKind = "text" | "number" | "select" | "textarea" | "checkbox";

export interface FieldConfig<TValues extends Record<string, unknown>> {
  name: keyof TValues & string;
  label: string;
  kind: FieldKind;
  colSpan?: 1 | 2;
  placeholder?: string;
  options?: { label: string; value: string }[];
  when?: (values: TValues) => boolean;
  schema: z.ZodTypeAny;
}
\`\`\`

---

### Composing a Single Zod Validator from Config

Because every field carries its own \`schema\`, the engine automatically builds a unified \`z.object\` validator for Formik without duplicating validation rules in a separate file.

\`\`\`typescript
export function buildValidationSchema<TValues extends Record<string, unknown>>(
  fields: FieldConfig<TValues>[],
  values: TValues
) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const field of fields) {
    const visible = field.when ? field.when(values) : true;
    shape[field.name] = visible ? field.schema : z.any().optional();
  }

  return z.object(shape);
}
\`\`\`

When a field is conditionally hidden via \`when\`, its validation is automatically relaxed to optional so hidden fields never trap users on submit.

---

### Uniform Field Registry Rendering

Instead of branching with huge \`switch\` blocks inside pages, a single \`FieldRenderer\` maps each \`kind\` to a styled design-system primitive with consistent labels, helper text, and accessible \`aria-invalid\` attributes.

\`\`\`tsx
const FIELD_COMPONENTS = {
  text: TextInputControl,
  number: NumberInputControl,
  select: SelectControl,
  textarea: TextareaControl,
  checkbox: CheckboxControl,
} as const;

export function FormFieldRenderer<T extends Record<string, unknown>>({
  config,
}: {
  config: FieldConfig<T>;
}) {
  const Component = FIELD_COMPONENTS[config.kind];
  return <Component config={config} />;
}
\`\`\`

---

### Key Engineering Takeaways

1. **Escape Hatches Matter**: Support a \`custom\` field kind or render prop for rare one-off widgets so teams never fight the abstraction.
2. **Co-Locate Visibility & Validation**: Computing active schema fields alongside \`when(values)\` prevents invisible validation errors.
3. **Design Token Consistency**: Centralizing field primitives guarantees uniform focus rings, spacing, and error typography across the entire app.
    `,
  },
  {
    slug: "postgresql-concurrency-seat-booking",
    title: "Preventing Race Conditions in Seat Booking with PostgreSQL & Prisma",
    excerpt:
      "Using atomic conditional updates, row-level locks, and transaction isolation in CarpoolApp to eliminate double-booked seats under concurrent load.",
    category: "Backend Architecture",
    readTime: "7 min read",
    publishedAt: "January 2026",
    author: "Mihir Patel",
    tags: ["PostgreSQL", "Prisma", "Concurrency", "CarpoolApp", "Transactions"],
    content: `
### The Classic Read-Then-Write Bug

In a carpooling marketplace like **CarpoolApp**, the most dangerous bug is two passengers booking the final remaining seat on the same trip at the exact same millisecond. A naive \`findUnique\` followed by \`update\` fails under concurrent traffic because both requests read \`availableSeats = 1\` before either decrements the counter.

Fixing concurrency bugs requires pushing the invariant check **inside the PostgreSQL transaction itself**, never in Node.js memory.

---

### Pattern 1: Atomic Conditional Update

For straightforward seat decrement logic, a single conditional \`UPDATE\` lets PostgreSQL enforce the constraint atomically without explicit manual locking.

\`\`\`typescript
export async function reserveSeatAtomic(tripId: string, seatsRequested: number) {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.trip.updateMany({
      where: {
        id: tripId,
        status: "OPEN",
        availableSeats: { gte: seatsRequested },
      },
      data: {
        availableSeats: { decrement: seatsRequested },
      },
    });

    if (updated.count === 0) {
      throw new Error("Insufficient seats or trip closed");
    }

    return tx.booking.create({
      data: { tripId, seats: seatsRequested, status: "CONFIRMED" },
    });
  });
}
\`\`\`

Because PostgreSQL acquires a row lock on the matching \`Trip\` row during \`updateMany\`, the second concurrent request waits until the first transaction commits, then sees \`availableSeats = 0\` and returns \`updated.count === 0\`.

---

### Pattern 2: Pessimistic Locking for Multi-Step Rules

When booking also depends on cross-table rules—such as verifying user active-trip limits or promoting from a waitlist—row-level \`FOR UPDATE\` locks prevent stale reads across the entire decision window.

\`\`\`sql
BEGIN;

SELECT id, available_seats, status
FROM trips
WHERE id = $1
FOR UPDATE;

-- Safely inspect waitlist & insert confirmed booking before COMMIT
COMMIT;
\`\`\`

---

### Handling Waitlist Auto-Promotion

When a confirmed passenger cancels, CarpoolApp does not simply increment \`availableSeats\` blindly. Inside the cancellation transaction, the worker locks the trip row, checks the earliest \`WAITLISTED\` booking ordered by \`created_at ASC\`, and promotes that passenger atomically before releasing the lock.

---

### Key Engineering Takeaways

1. **Enforce Invariants in SQL**: Check \`availableSeats >= requested\` in the \`WHERE\` clause or behind \`FOR UPDATE\`, never in application memory.
2. **Keep Transactions Short**: Never call external SMS or payment APIs inside an open database lock; enqueue a BullMQ job after \`COMMIT\`.
3. **Add Database Constraints as a Safety Net**: A \`CHECK (available_seats >= 0)\` constraint guarantees bad data can never persist even if a future query forgets a guard.
    `,
  },
  {
    slug: "realtime-socketio-jwt-rooms",
    title: "Scaling Real-Time Trip Updates & Chat with Socket.io and JWT Handshakes",
    excerpt:
      "Authenticating WebSocket connections, isolating trip rooms, and syncing live seat availability cleanly in Node.js and React.",
    category: "Backend Architecture",
    readTime: "6 min read",
    publishedAt: "December 2025",
    author: "Mihir Patel",
    tags: ["Socket.io", "WebSockets", "JWT", "Node.js", "CarpoolApp"],
    content: `
### Securing the WebSocket Handshake

Real-time chat and live seat availability in **CarpoolApp** rely on persistent **Socket.io** connections. Unlike stateless REST endpoints, a WebSocket handshake happens once on connect—meaning authentication and room authorization must be enforced both at connection time and whenever a client attempts to join a room.

Relying on client-supplied \`userId\` fields inside socket event payloads opens trivial spoofing vulnerabilities. Instead, the server extracts identity exclusively from a verified JWT passed in \`socket.handshake.auth.token\`.

---

### JWT Handshake Middleware

\`\`\`typescript
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

export function attachSocketAuth(io: Server) {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (typeof token !== "string") {
      return next(new Error("Missing authentication token"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { sub: string };
      socket.data.userId = decoded.sub;
      next();
    } catch {
      next(new Error("Invalid or expired token"));
    }
  });
}
\`\`\`

---

### Room Isolation & Membership Verification

Even with an authenticated socket, a user should only receive chat messages for trips they are driving or booked on. Before calling \`socket.join\`, the server verifies membership in PostgreSQL.

\`\`\`typescript
io.on("connection", (socket) => {
  socket.on("trip:join", async (tripId: string, ack?: (ok: boolean) => void) => {
    const isParticipant = await verifyTripParticipant(tripId, socket.data.userId);
    if (!isParticipant) {
      ack?.(false);
      return;
    }

    socket.join(\`trip:\${tripId}\`);
    ack?.(true);
  });
});
\`\`\`

---

### Keeping React State Synced Across Reconnects

Mobile networks drop WebSocket connections frequently when riders travel. Rather than assuming sockets never miss an event:

1. **Emit Authoritative Snapshots on Reconnect**: Re-emit \`trip:join\` inside the Socket.io \`connect\` listener and fetch missed messages since \`lastMessageTimestamp\`.
2. **Pair Sockets with Database Persistence**: Every chat message writes to PostgreSQL first, then broadcasts to \`io.to(\`trip:\${tripId}\`)\` so history stays intact.
3. **Deduplicate Client Events**: Key messages by server-generated UUIDs in React state so reconnect replays never render duplicate bubbles.
    `,
  },
  {
    slug: "nodejs-cors-proxy-mock-engine",
    title: "Building an Internal API Proxy and Dynamic Mock Engine in Node.js",
    excerpt:
      "Inside the DevTool API Platform: bypassing browser CORS barriers safely, measuring request latency, generating dynamic mocks, and syncing docs to Notion.",
    category: "Developer Tooling",
    readTime: "7 min read",
    publishedAt: "November 2025",
    author: "Mihir Patel",
    tags: ["Node.js", "TypeScript", "API Proxy", "DX", "Notion API"],
    content: `
### Why Browser API Clients Hit CORS Walls

While building **DevTool API Platform**—an internal Postman-style workbench for our engineering workflow—the first technical hurdle was browser **CORS enforcement**. Calling staging microservices directly from a React web client fails whenever target endpoints lack permissive \`Access-Control-Allow-Origin\` headers.

Routing outbound test requests through a **Node.js proxy execution layer** eliminates browser CORS rejections while capturing clean latency telemetry and response headers.

---

### Proxy Execution with Timing & SSRF Guardrails

An internal proxy must never turn into an open SSRF relay. Before forwarding any request, the server validates protocols and blocks private metadata IP ranges.

\`\`\`typescript
const BLOCKED_HOSTS = new Set(["169.254.169.254", "metadata.google.internal"]);

export async function executeProxyCall(payload: ProxyRequest) {
  const parsed = new URL(payload.url);
  if (!["http:", "https:"].includes(parsed.protocol) || BLOCKED_HOSTS.has(parsed.hostname)) {
    throw new Error("Target host is not permitted");
  }

  const start = performance.now();
  const upstream = await fetch(parsed.toString(), {
    method: payload.method,
    headers: payload.headers,
    body: ["GET", "HEAD"].includes(payload.method) ? undefined : payload.body,
  });

  const text = await upstream.text();
  return {
    status: upstream.status,
    durationMs: Math.round(performance.now() - start),
    headers: Object.fromEntries(upstream.headers.entries()),
    body: text,
  };
}
\`\`\`

---

### Dynamic Mock Payload Generation

When frontend engineers start implementing UI before backend endpoints are deployed, the built-in **Mock Engine** intercepts matching routes and synthesizes realistic JSON payloads from schema templates.

\`\`\`typescript
export function resolveMockResponse(routeKey: string, mockRegistry: Map<string, MockRule>) {
  const rule = mockRegistry.get(routeKey);
  if (!rule) return null;

  return {
    status: rule.statusCode,
    body: rule.templateFactory(),
    simulatedDelayMs: rule.delayMs ?? 120,
  };
}
\`\`\`

---

### Syncing Verified Contracts to Notion

Stale documentation happens when engineers write API docs separately from testing. Once a request passes validation inside DevTool API Platform, one click serializes the endpoint method, path, headers, and verified response JSON into structured Notion blocks—keeping team documentation continuously aligned with real behavior.
    `,
  },
  {
    slug: "automated-pdf-excel-reporting-pipeline",
    title: "Designing an Automated Evaluation & PDF/Excel Reporting Pipeline",
    excerpt:
      "Lessons from building the Motibhai Amin Award Portal for Gujarat State Library: 9-category scoring rules, auditability, and reliable document exports.",
    category: "Full Stack Systems",
    readTime: "7 min read",
    publishedAt: "October 2025",
    author: "Mihir Patel",
    tags: ["MongoDB", "Express", "RBAC", "PDF", "Government Portal"],
    content: `
### Digitizing Multi-Tier Public Sector Evaluations

The **Motibhai Amin Award Portal** (\`dol-gialib.com\`) serves public libraries across Gujarat, digitizing a multi-stage award evaluation workflow across **9 distinct scoring categories** and **7 user roles**. Before digitization, district and state evaluators exchanged spreadsheets manually—creating calculation discrepancies and slow compilation cycles.

Designing for government workflows demands **deterministic calculations, clear audit trails, and zero-surprise exports**.

---

### Deterministic 9-Category Scoring Engine

All scoring logic executes on the server using clamped category caps so a client payload can never submit marks above a category's legal maximum.

\`\`\`typescript
export interface CategoryInput {
  categoryId: string;
  maxMarks: number;
  awardedMarks: number;
}

export function evaluateSubmission(categories: CategoryInput[]) {
  const normalized = categories.map((cat) => ({
    ...cat,
    validMarks: Math.max(0, Math.min(cat.awardedMarks, cat.maxMarks)),
  }));

  const totalScore = normalized.reduce((acc, item) => acc + item.validMarks, 0);
  return {
    breakdown: normalized,
    totalScore: Number(totalScore.toFixed(2)),
  };
}
\`\`\`

---

### Separating Drafts, Locks, and Final Rankings

To prevent scores from shifting mid-audit, every evaluation passes through explicit status gates:

1. **Draft Stage**: District evaluators save partial category scores without affecting state rankings.
2. **Submitted & Locked**: Once finalized, edits are frozen unless a higher-privilege reviewer logs a formal unlock event.
3. **Ranked Export**: State coordinators generate official PDF scorecards and Excel master sheets directly from locked MongoDB snapshots.

---

### Streaming Exports Without Blocking Node.js

Generating dozens of multi-page PDF dossiers or large Excel sheets can spike memory if buffered synchronously. Streaming workbooks directly to the HTTP response with explicit \`Content-Disposition\` headers keeps memory usage flat and delivers instant downloads to committee reviewers even on constrained connections.
    `,
  },
  {
    slug: "tournament-bracket-state-machine",
    title: "Modeling Multi-Stage Tournament Brackets as a Deterministic State Machine",
    excerpt:
      "Designing match pairing algorithms, bye rounds, and automatic winner advancement in the Tournament Management System.",
    category: "Backend Architecture",
    readTime: "6 min read",
    publishedAt: "September 2025",
    author: "Mihir Patel",
    tags: ["Node.js", "MongoDB", "Algorithms", "State Machine", "Brackets"],
    content: `
### Why Ad-Hoc Bracket Updates Break

In the **Tournament Management System**, organizers create teams, generate knockout brackets, and publish live match results. Without explicit state transitions, submitting a score twice or editing an earlier round after the next round has started quickly corrupts the bracket tree.

Treating every match node as a **deterministic state machine** with explicit parent-child pointers keeps the entire bracket consistent.

---

### Representing the Bracket Tree

Each match knows its \`round\`, \`position\`, and \`nextMatchId\`, along with which slot (\`"home"\` or \`"away"\`) its winner advances into.

\`\`\`typescript
export interface BracketMatch {
  id: string;
  round: number;
  position: number;
  homeTeamId: string | null;
  awayTeamId: string | null;
  winnerTeamId: string | null;
  nextMatchId: string | null;
  nextSlot: "home" | "away" | null;
  status: "PENDING" | "LIVE" | "COMPLETED";
}
\`\`\`

---

### Generating Round One & Handling Byes

When the participant count is not a clean power of two, odd slots receive an automatic \`BYE\` advancement during seeding so downstream rounds remain balanced.

\`\`\`typescript
export function buildInitialRound(teamIds: string[]) {
  const matches = [];
  for (let i = 0; i < teamIds.length; i += 2) {
    const home = teamIds[i];
    const away = teamIds[i + 1] ?? null;

    matches.push({
      round: 1,
      homeTeamId: home,
      awayTeamId: away,
      winnerTeamId: away ? null : home,
      status: away ? "PENDING" : "COMPLETED",
    });
  }
  return matches;
}
\`\`\`

---

### Safe Winner Propagation

When an admin finalizes a match score:

1. Verify both \`homeTeamId\` and \`awayTeamId\` are populated and the match is not already locked by downstream results.
2. Persist \`winnerTeamId\` and mark \`status = "COMPLETED"\`.
3. Automatically assign \`winnerTeamId\` to \`nextMatchId\` in its designated \`home\` or \`away\` slot so the live scoreboard updates in real time.
    `,
  },
  {
    slug: "wordpress-plugin-ajax-architecture",
    title: "Engineering Lightweight, Secure WordPress Admin Plugins with PHP & AJAX",
    excerpt:
      "How the Admin To-Do WordPress plugin integrates natively with WP Admin menus, capability checks, and zero-reload AJAX updates.",
    category: "Full Stack Systems",
    readTime: "5 min read",
    publishedAt: "August 2025",
    author: "Mihir Patel",
    tags: ["PHP", "WordPress", "AJAX", "Security", "Plugins"],
    content: `
### Native Admin Tooling Without Bloat

While building the **Admin To-Do Plugin** for WordPress, the goal was straightforward: give site editors a fast task checklist directly inside \`wp-admin\` without loading heavy external frameworks or forcing full page reloads on every checkbox click.

Even small WordPress plugins deserve strict security hygiene—especially around **nonces, capabilities, and input sanitization**.

---

### Registering the Admin Menu & Enqueuing Assets Conditionally

A well-behaved plugin never injects its scripts across every admin screen. Checking the current \`$hook_suffix\` ensures JavaScript and CSS load exclusively on the plugin's own page.

\`\`\`php
add_action('admin_menu', function () {
  add_menu_page(
    'Admin To-Do',
    'To-Do List',
    'manage_options',
    'simple-todo-plugin',
    'stp_render_admin_page',
    'dashicons-yes-alt',
    26
  );
});

add_action('admin_enqueue_scripts', function ($hook) {
  if ($hook !== 'toplevel_page_simple-todo-plugin') {
    return;
  }
  wp_enqueue_script('stp-admin-js', plugin_dir_url(__FILE__) . 'assets/admin.js', [], '1.0.0', true);
  wp_localize_script('stp-admin-js', 'stpConfig', [
    'ajaxUrl' => admin_url('admin-ajax.php'),
    'nonce'   => wp_create_nonce('stp_todo_nonce'),
  ]);
});
\`\`\`

---

### Nonce-Verified AJAX Handlers

Every \`wp_ajax_\` handler enforces three checks in order before mutating state: valid CSRF nonce, user capability verification, and strict sanitization.

\`\`\`php
add_action('wp_ajax_stp_toggle_task', function () {
  check_ajax_referer('stp_todo_nonce', 'nonce');

  if (!current_user_can('manage_options')) {
    wp_send_json_error(['message' => 'Insufficient permissions'], 403);
  }

  $task_id = absint($_POST['task_id'] ?? 0);
  $updated = stp_toggle_task_status($task_id);

  wp_send_json_success(['task_id' => $task_id, 'completed' => $updated]);
});
\`\`\`

---

### Key Engineering Takeaways

1. **Always Scope Enqueued Assets**: Loading scripts only on your plugin's hook keeps the rest of WP Admin fast and conflict-free.
2. **Never Skip Nonce + Capability Pairs**: Checking \`current_user_can\` alongside \`check_ajax_referer\` protects against both CSRF and low-privilege calls.
3. **Escape on Output**: Pair \`sanitize_text_field\` on write with \`esc_html\` on render to prevent stored XSS in admin dashboards.
    `,
  },
  {
    slug: "react-render-performance-dsa-mindset",
    title: "From 600+ DSA Problems to 60fps React Interfaces: Algorithmic Thinking in UI",
    excerpt:
      "How competitive programming habits—O(1) lookups, avoiding accidental quadratic loops, and state normalization—translate directly into fast React apps.",
    category: "Frontend Engineering",
    readTime: "6 min read",
    publishedAt: "February 2026",
    author: "Mihir Patel",
    tags: ["React.js", "Performance", "DSA", "TypeScript", "60fps"],
    content: `
### Competitive Programming Meets Production Frontend

People often treat **Data Structures & Algorithms (DSA)** as purely an interview hurdle. Yet solving **600+ DSA problems** (and reaching **2★ / 1410 on CodeChef**) directly shapes how I spot subtle bottlenecks in React applications and TypeScript state stores.

Most sluggish UI tables, laggy search filters, and jittery animations are not browser bugs—they are **accidental O(N²) work inside render paths**.

---

### Eliminating Hidden Quadratic Lookups

Consider rendering 500 project tasks where each row looks up its assignee from a \`users\` array using \`users.find(...)\` inside \`.map()\`. That turns a simple list render into an **O(N × M)** scan on every keystroke or state update.

Pre-indexing into a \`Map\` inside \`useMemo\` drops per-row lookup cost to **O(1)** and clarifies component intent.

\`\`\`typescript
const userById = React.useMemo(() => {
  const map = new Map<string, UserSummary>();
  for (const user of users) {
    map.set(user.id, user);
  }
  return map;
}, [users]);

// Inside render: O(1) lookup per row
const assignee = userById.get(task.assigneeId);
\`\`\`

---

### Driving 60fps Scroll & Pointer Motion Without Re-Renders

When animating scroll timelines or cursor-tracking spotlights in React, storing \`mouseX\` or \`scrollY\` inside \`useState\` triggers full component reconciliation 60 to 120 times per second.

Instead, store high-frequency coordinates in **imperative refs, CSS custom properties, or Framer Motion \`MotionValue\`s** so React commits zero virtual DOM diffs while the browser updates GPU-composited \`transform\` and \`opacity\` properties directly.

---

### Three Habits Carried From DSA Into Daily React Work

1. **Normalize Relational State**: Store entities by ID in maps or dictionaries instead of deeply nested arrays that require full scans to update one item.
2. **Precompute Derived Indexes Once**: Build lookup tables and sorted views inside memoized boundaries rather than inside JSX loops.
3. **Measure Before Micro-Optimizing**: Just like checking constraints before choosing an algorithm, profile React commit timings before wrapping every tiny leaf component in \`React.memo\`.
    `,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  ...BASE_BLOG_POSTS,
  ...EXTENDED_BLOG_POSTS,
];
