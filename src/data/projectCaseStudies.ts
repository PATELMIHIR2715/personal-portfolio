import type { CodeTerminalTab } from "@/components/ui/code-terminal";

export interface ArchitectureDecision {
  title: string;
  rationale: string;
}

export interface ProjectCaseStudyExtra {
  badgeBg: string;
  roleScope: string;
  metrics: { value: string; label: string }[];
  problem: string;
  architecture: string;
  decisions: ArchitectureDecision[];
  terminalTitle: string;
  terminalStatus: string;
  tabs: CodeTerminalTab[];
  relatedPostSlugs: string[];
}

export const PROJECT_CASE_STUDIES: Record<string, ProjectCaseStudyExtra> = {
  "carpool-app": {
    badgeBg: "bg-[#F4A3EF]",
    roleScope: "Full Stack Architect · Live App & Backend API · Docker & CI/CD",
    metrics: [
      { value: "50+", label: "REST API Endpoints" },
      { value: "9", label: "PostgreSQL Tables" },
      { value: "Redis + WS", label: "OTP & Live Sync" },
    ],
    problem:
      "Ride-sharing platforms must handle concurrent seat reservations without double-booking, verify passenger boarding securely, and run delayed trip lifecycle jobs without slowing down API responses.",
    architecture:
      "Designed a normalized 9-table PostgreSQL schema with Prisma transactions, Redis-backed 6-digit OTP boarding verification, Socket.io rooms authenticated via JWT handshake, and BullMQ worker queues for notifications and waitlist auto-promotion.",
    decisions: [
      {
        title: "Atomic SQL Updates Over Read-Then-Write",
        rationale:
          "Enforces availableSeats >= requested directly inside PostgreSQL updateMany transactions so two concurrent riders can never claim the last seat.",
      },
      {
        title: "BullMQ + Redis Over In-Process Cron Loops",
        rationale:
          "Moves OTP SMS dispatch, trip expiry, and waitlist promotion into durable queues with exponential retries instead of fragile setInterval timers.",
      },
      {
        title: "JWT Auth on Socket.io Handshake",
        rationale:
          "Extracts user identity from verified tokens during socket connection and checks trip participation before allowing any room subscription.",
      },
    ],
    terminalTitle: "carpool-backend · src/queues",
    terminalStatus: "Node.js · PostgreSQL · Redis · BullMQ",
    tabs: [
      {
        label: "otpWorker.ts",
        filename: "src/queues/otpWorker.ts",
        note: "BullMQ worker storing 5-min Redis OTPs and dispatching SMS",
        code: `import { Worker } from "bullmq";
import { redis } from "../config/redis";

export const boardingOtpWorker = new Worker(
  "boarding-otp",
  async (job) => {
    const { bookingId, passengerPhone, otp } = job.data;
    await redis.set(\`otp:boarding:\${bookingId}\`, otp, "EX", 300);
    await dispatchSms(passengerPhone, \`Boarding OTP: \${otp}\`);
  },
  { connection: redis, concurrency: 5 }
);`,
      },
      {
        label: "seatReserve.ts",
        filename: "src/services/seatReserve.ts",
        note: "Atomic Prisma transaction preventing concurrent overbooking",
        code: `export async function reserveSeat(tripId: string, seats: number) {
  return prisma.$transaction(async (tx) => {
    const res = await tx.trip.updateMany({
      where: { id: tripId, status: "OPEN", availableSeats: { gte: seats } },
      data: { availableSeats: { decrement: seats } },
    });
    if (res.count === 0) throw new Error("No seats remaining");

    return tx.booking.create({
      data: { tripId, seats, status: "CONFIRMED" },
    });
  });
}`,
      },
    ],
    relatedPostSlugs: [
      "redis-bullmq-background-queues",
      "postgresql-concurrency-seat-booking",
      "realtime-socketio-jwt-rooms",
    ],
  },
  "motibhai-amin": {
    badgeBg: "bg-[#8FC3F2]",
    roleScope: "Lead Freelance Engineer · Gujarat State Library · Live Portal",
    metrics: [
      { value: "7", label: "RBAC User Roles" },
      { value: "9", label: "Scoring Categories" },
      { value: "Live", label: "dol-gialib.com" },
    ],
    problem:
      "Gujarat State Library's annual Motibhai Amin Award evaluations relied on manual spreadsheets across districts, making multi-tier reviews, scoring audits, and final report generation slow and error-prone.",
    architecture:
      "Built a role-isolated MERN portal separating District Officers, State Evaluators, Reviewers, and Admins via JWT permission claims, paired with a deterministic 9-category scoring engine and automated PDF/Excel exports.",
    decisions: [
      {
        title: "Capability Matrix Over Scattered Role Strings",
        rationale:
          "Maps 7 organizational roles to explicit permissions in one shared policy map, preventing privilege drift across 30+ evaluation routes.",
      },
      {
        title: "Server-Clamped Category Scoring",
        rationale:
          "Validates and clamps each of the 9 category marks on the backend before computing rankings so client payloads can never skew totals.",
      },
      {
        title: "Locked Snapshots for PDF & Excel Exports",
        rationale:
          "Generates committee reports strictly from submitted, locked records so rankings stay auditable across district and state review rounds.",
      },
    ],
    terminalTitle: "motibhai-portal · server/rbac",
    terminalStatus: "React · Material UI · Express · MongoDB",
    tabs: [
      {
        label: "requirePermission.ts",
        filename: "middleware/requirePermission.ts",
        note: "Granular 7-role RBAC guard protecting evaluation endpoints",
        code: `export function requirePermission(permission: AwardPermission) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const claims = req.user?.permissions ?? [];
    if (!claims.includes(permission)) {
      return res.status(403).json({
        error: "Forbidden: missing permission",
        required: permission,
      });
    }
    next();
  };
}`,
      },
      {
        label: "scoreEngine.ts",
        filename: "services/evaluationScore.ts",
        note: "Weighted 9-category library scoring & finalist tiering",
        code: `export function computeLibraryScore(categories: CategoryScore[]) {
  const total = categories.reduce(
    (sum, item) => sum + Math.max(0, Math.min(item.awarded, item.maxMarks)),
    0
  );
  return {
    totalScore: Number(total.toFixed(2)),
    tier: total >= 85 ? "State Finalist" : "District Qualified",
  };
}`,
      },
    ],
    relatedPostSlugs: [
      "rbac-permission-architecture",
      "automated-pdf-excel-reporting-pipeline",
    ],
  },
  "custom-api-tooling": {
    badgeBg: "bg-[#F8D08F]",
    roleScope: "Developer Tooling · OpenXcell Internal DX Suite",
    metrics: [
      { value: "CORS-Free", label: "Node Proxy Layer" },
      { value: "Dynamic", label: "Mock Payload Engine" },
      { value: "Notion", label: "Docs Auto-Sync" },
    ],
    problem:
      "Frontend and backend teams frequently got blocked waiting on unfinished endpoints, browser CORS preflight failures during staging tests, and out-of-date API documentation.",
    architecture:
      "Created an internal browser-first API workbench with a Node.js proxy execution layer to forward requests cleanly, a rule-based mock response engine, and one-click Notion sync so specs stay aligned with tested payloads.",
    decisions: [
      {
        title: "Server-Side Proxy With Host Allowlist Checks",
        rationale:
          "Eliminates browser CORS blocks while blocking internal metadata IPs and non-HTTP schemes to prevent SSRF exposure.",
      },
      {
        title: "In-Browser Mock Rule Registry",
        rationale:
          "Lets frontend engineers test edge states and artificial latency before backend endpoints finish deploying.",
      },
      {
        title: "One-Click Verified Spec Export to Notion",
        rationale:
          "Serializes tested method, headers, and sample JSON responses directly into Notion blocks so docs never lag behind code.",
      },
    ],
    terminalTitle: "devtool-proxy · src/proxy",
    terminalStatus: "React · TypeScript · Express Proxy · Notion API",
    tabs: [
      {
        label: "proxyHandler.ts",
        filename: "server/proxyHandler.ts",
        note: "Forwarding client requests through Node with latency telemetry",
        code: `export async function executeProxyRequest(req: Request, res: Response) {
  const { targetUrl, method, headers, body } = req.body;
  const startedAt = performance.now();

  const upstream = await fetch(targetUrl, {
    method,
    headers,
    body: method !== "GET" ? JSON.stringify(body) : undefined,
  });

  const data = await upstream.text();
  res.json({
    status: upstream.status,
    durationMs: Math.round(performance.now() - startedAt),
    body: data,
  });
}`,
      },
      {
        label: "mockEngine.ts",
        filename: "server/mockEngine.ts",
        note: "Rule-based dynamic mock payload resolver",
        code: `export function resolveMock(
  routeKey: string,
  registry: Map<string, MockRule>
) {
  const rule = registry.get(routeKey);
  if (!rule) return null;

  return {
    status: rule.statusCode,
    delayMs: rule.delayMs ?? 120,
    payload: rule.buildPayload(),
  };
}`,
      },
    ],
    relatedPostSlugs: ["nodejs-cors-proxy-mock-engine"],
  },
  "tournament-app": {
    badgeBg: "bg-[#A6CDF8]",
    roleScope: "Full Stack Developer · Backend & Admin Panel",
    metrics: [
      { value: "Multi-Stage", label: "Bracket Engine" },
      { value: "Real-Time", label: "Score Updates" },
      { value: "Admin", label: "Full CRUD Suite" },
    ],
    problem:
      "Organizing multi-round knockout and league tournaments manually leads to scheduling conflicts, inconsistent bracket seeding, and delayed scoreboards.",
    architecture:
      "Built a full-stack PHP + MySQL REST API and Bootstrap admin panel that generates round-by-round match pairings, validates live score submissions, and propagates winners automatically to subsequent rounds.",
    decisions: [
      {
        title: "Explicit Parent-Pointer Bracket Tree",
        rationale:
          "Links each match to its nextMatchId and slot (home/away) so advancing winners is an O(1) deterministic update.",
      },
      {
        title: "Automatic Bye Resolution on Seeding",
        rationale:
          "Handles non-power-of-two team counts cleanly during round-one generation without breaking downstream round alignments.",
      },
      {
        title: "State-Locked Completed Matches",
        rationale:
          "Prevents editing finished round scores once a downstream match is already live, keeping tournament history consistent.",
      },
    ],
    terminalTitle: "tournament-api · brackets",
    terminalStatus: "PHP · MySQL · Bootstrap · JS",
    tabs: [
      {
        label: "bracket-generator.php",
        filename: "api/bracket-generator.php",
        note: "Round-one seeding with automatic bye handling",
        code: `function pairBracketTeams(array $teamIds): array {
  $matches = [];
  $count = count($teamIds);
  for ($i = 0; $i < $count; $i += 2) {
    $home = $teamIds[$i];
    $away = $teamIds[$i + 1] ?? null;
    $matches[] = [
      'round' => 1,
      'home_team_id' => $home,
      'away_team_id' => $away,
      'winner_team_id' => $away ? null : $home,
      'status' => $away ? 'SCHEDULED' : 'COMPLETED',
    ];
  }
  return $matches;
}`,
      },
      {
        label: "advance-winner.php",
        filename: "api/advance-winner.php",
        note: "Propagating finalized match winners to the next round in MySQL",
        code: `function finalizeMatch(PDO $pdo, int $matchId, int $winnerId): void {
  $stmt = $pdo->prepare(
    "UPDATE matches SET winner_team_id = ?, status = 'COMPLETED' WHERE id = ?"
  );
  $stmt->execute([$winnerId, $matchId]);

  $next = $pdo->prepare("SELECT next_match_id, next_slot FROM matches WHERE id = ?");
  $next->execute([$matchId]);
  $row = $next->fetch(PDO::FETCH_ASSOC);

  if (!empty($row['next_match_id']) && in_array($row['next_slot'], ['home', 'away'], true)) {
    $col = $row['next_slot'] === 'home' ? 'home_team_id' : 'away_team_id';
    $pdo->prepare("UPDATE matches SET {$col} = ? WHERE id = ?")
        ->execute([$winnerId, (int) $row['next_match_id']]);
  }
}`,
      },
    ],
    relatedPostSlugs: ["tournament-bracket-state-machine"],
  },
  "wordpress-todo-plugin": {
    badgeBg: "bg-[#E49CF4]",
    roleScope: "Plugin Developer · Open Source · WordPress Admin",
    metrics: [
      { value: "Zero-Reload", label: "AJAX Admin Actions" },
      { value: "WP Hooks", label: "Native Integration" },
      { value: "Lightweight", label: "Modular PHP" },
    ],
    problem:
      "Content editors managing daily publishing checklists inside WordPress had to switch to external task apps or trigger full page reloads on every update.",
    architecture:
      "Developed a modular WordPress plugin registering a custom admin menu page, hook-scoped script loading, nonce-verified wp_ajax endpoints, and instant status toggles stored cleanly in WordPress.",
    decisions: [
      {
        title: "Hook-Scoped Asset Enqueuing",
        rationale:
          "Checks the admin page hook suffix before loading JS/CSS so unrelated WP Admin screens stay completely unaffected.",
      },
      {
        title: "CSRF Nonce + Capability Enforcement",
        rationale:
          "Pairs check_ajax_referer with current_user_can('manage_options') on every AJAX endpoint before any database write.",
      },
      {
        title: "Zero External Build Dependencies",
        rationale:
          "Keeps the plugin self-contained with native WordPress APIs and vanilla JS for instant installation on any WP host.",
      },
    ],
    terminalTitle: "simple-todo-plugin · includes",
    terminalStatus: "PHP · WordPress Hooks · AJAX",
    tabs: [
      {
        label: "ajax-handler.php",
        filename: "includes/ajax-handler.php",
        note: "Nonce-verified WordPress AJAX task toggle endpoint",
        code: `add_action('wp_ajax_stp_toggle_task', function () {
  check_ajax_referer('stp_nonce', 'nonce');
  if (!current_user_can('manage_options')) {
    wp_send_json_error(['message' => 'Unauthorized'], 403);
  }

  $task_id = absint($_POST['task_id'] ?? 0);
  $updated = stp_toggle_task_status($task_id);
  wp_send_json_success(['task_id' => $task_id, 'done' => $updated]);
});`,
      },
      {
        label: "admin-assets.php",
        filename: "includes/admin-assets.php",
        note: "Scoping scripts exclusively to the plugin's admin screen",
        code: `add_action('admin_enqueue_scripts', function ($hook) {
  if ($hook !== 'toplevel_page_simple-todo-plugin') {
    return;
  }

  wp_enqueue_script('stp-js', plugin_dir_url(__FILE__) . 'admin.js', [], '1.0', true);
  wp_localize_script('stp-js', 'stpConfig', [
    'ajaxUrl' => admin_url('admin-ajax.php'),
    'nonce'   => wp_create_nonce('stp_nonce'),
  ]);
});`,
      },
    ],
    relatedPostSlugs: ["wordpress-plugin-ajax-architecture"],
  },
};
