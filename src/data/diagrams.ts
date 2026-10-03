// System diagrams for the case studies. Coordinates are in viewBox units;
// edges are computed from node boxes in Diagram.astro, so only positions live here.

interface DiagramNode {
  id: string
  label: string
  sub: string
  x: number
  y: number
}

interface DiagramEdge {
  id: string
  from: string
  to: string
  dashed?: boolean
}

interface DiagramStep {
  nodes: string[]
  edges: string[]
  text: string
}

export interface DiagramFlow {
  id: string
  name: string
  steps: DiagramStep[]
}

export interface DiagramSpec {
  id: string
  title: string
  width: number
  height: number
  node: { w: number; h: number }
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  flows: DiagramFlow[]
}

export const arthen: DiagramSpec = {
  id: 'arthen',
  title: 'ARTHEN: three apps, one core, and a database that decides who gets the last unit.',
  width: 680,
  height: 400,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'storefront', label: 'Storefront', sub: 'Next.js 16 on Workers', x: 10, y: 20 },
    { id: 'admin', label: 'Admin', sub: 'Vite + React SPA', x: 10, y: 172 },
    { id: 'cron', label: 'Cron', sub: 'every 5 minutes', x: 10, y: 324 },
    { id: 'core', label: 'Core', sub: 'pure TS: money, states', x: 250, y: 20 },
    { id: 'api', label: 'API', sub: 'Hono Worker + Zod', x: 250, y: 172 },
    { id: 'kv', label: 'KV', sub: 'watermark, rate limits', x: 250, y: 324 },
    { id: 'notify', label: 'Notify', sub: 'LINE + Resend', x: 490, y: 20 },
    { id: 'db', label: 'Postgres', sub: 'Neon via Hyperdrive', x: 490, y: 172 },
  ],
  edges: [
    { id: 'store-api', from: 'storefront', to: 'api' },
    { id: 'admin-api', from: 'admin', to: 'api' },
    { id: 'api-core', from: 'api', to: 'core' },
    { id: 'api-db', from: 'api', to: 'db' },
    { id: 'api-notify', from: 'api', to: 'notify' },
    { id: 'cron-kv', from: 'cron', to: 'kv' },
    { id: 'cron-db', from: 'cron', to: 'db', dashed: true },
  ],
  flows: [
    {
      id: 'checkout',
      name: 'Checkout',
      steps: [
        {
          nodes: ['storefront', 'api'],
          edges: ['store-api'],
          text: 'A shopper checks out. The API Worker validates the request against the same Zod schema the storefront was built with.',
        },
        {
          nodes: ['api', 'core'],
          edges: ['api-core'],
          text: 'Core prices the cart in integer minor units and confirms the new order’s first state transition is legal. No database involved.',
        },
        {
          nodes: ['api', 'db'],
          edges: ['api-db'],
          text: 'One conditional UPDATE claims the quota and writes the ledger row in the same transaction. If the drop is sold out, zero rows change and checkout stops there.',
        },
        {
          nodes: ['api', 'notify'],
          edges: ['api-notify'],
          text: 'The PromptPay QR is generated per request and the confirmation goes out by LINE and email. The rendered message is logged so a failed send can be replayed.',
        },
      ],
    },
    {
      id: 'review',
      name: 'Slip review',
      steps: [
        {
          nodes: ['admin', 'api'],
          edges: ['admin-api'],
          text: 'An admin opens the transfer slip the customer uploaded and approves it.',
        },
        {
          nodes: ['api', 'core'],
          edges: ['api-core'],
          text: 'The state machine checks that “payment submitted → confirmed” is a legal move. Anything else throws.',
        },
        {
          nodes: ['api', 'db'],
          edges: ['api-db'],
          text: 'The UPDATE is guarded by the status it expects to move from. If another admin got there first, nothing changes and the second click fails loudly.',
        },
        {
          nodes: ['api', 'notify'],
          edges: ['api-notify'],
          text: 'The customer is told the order is confirmed. The hold becomes a sale.',
        },
      ],
    },
    {
      id: 'expiry',
      name: 'Expiring holds',
      steps: [
        {
          nodes: ['cron', 'kv'],
          edges: ['cron-kv'],
          text: 'Every five minutes the cron reads one value from KV: the earliest moment any hold can expire.',
        },
        {
          nodes: ['cron', 'db'],
          edges: ['cron-db'],
          text: 'Only if that moment has passed does it touch Postgres, releasing expired holds in the same statement that selects them, so a second run finds nothing. Otherwise the database stays asleep.',
        },
      ],
    },
  ],
}

export const meducation: DiagramSpec = {
  id: 'meducation',
  title: 'Meducation: three apps that share one contract, on three free tiers.',
  width: 680,
  height: 330,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'student', label: 'Student web', sub: 'Next.js + NextAuth', x: 10, y: 20 },
    { id: 'admin', label: 'Admin web', sub: 'Vite + Refine', x: 10, y: 254 },
    { id: 'shared', label: 'Shared contracts', sub: 'types + error catalog', x: 10, y: 137 },
    { id: 'vercel', label: 'Vercel', sub: 'hosting, /api/v1 proxy', x: 250, y: 137 },
    { id: 'api', label: 'API', sub: 'NestJS on Render', x: 490, y: 137 },
    { id: 'db', label: 'Postgres', sub: 'Supabase, SQL migrations', x: 490, y: 254 },
  ],
  edges: [
    { id: 'student-vercel', from: 'student', to: 'vercel' },
    { id: 'admin-vercel', from: 'admin', to: 'vercel' },
    { id: 'vercel-api', from: 'vercel', to: 'api' },
    { id: 'api-db', from: 'api', to: 'db' },
    { id: 'shared-student', from: 'shared', to: 'student', dashed: true },
    { id: 'shared-admin', from: 'shared', to: 'admin', dashed: true },
    { id: 'shared-api', from: 'shared', to: 'api', dashed: true },
  ],
  flows: [
    {
      id: 'student',
      name: 'Student request',
      steps: [
        {
          nodes: ['student', 'vercel'],
          edges: ['student-vercel'],
          text: 'A student signs in with OAuth through NextAuth. The session check is cached so the app doesn’t ask the API on every navigation.',
        },
        {
          nodes: ['vercel', 'api'],
          edges: ['vercel-api'],
          text: 'Requests go to the versioned REST API on Render, behind global validation and a standard response envelope.',
        },
        {
          nodes: ['api', 'db'],
          edges: ['api-db'],
          text: 'The API reads from Supabase Postgres. A student may hold up to three active sessions.',
        },
      ],
    },
    {
      id: 'admin',
      name: 'Admin sign-in',
      steps: [
        {
          nodes: ['admin', 'vercel', 'api'],
          edges: ['admin-vercel', 'vercel-api'],
          text: 'An admin signs in with a password. Auth routes are rate-limited; the API answers with a short-lived JWT and a rotating refresh token.',
        },
        {
          nodes: ['api', 'db'],
          edges: ['api-db'],
          text: 'The guard validates the session against the database on privileged requests: one active admin session, no more.',
        },
      ],
    },
    {
      id: 'contract',
      name: 'Changing a contract',
      steps: [
        {
          nodes: ['shared', 'student', 'admin', 'api'],
          edges: ['shared-student', 'shared-admin', 'shared-api'],
          text: 'Change a response shape in the shared package and all three apps fail to compile until they agree. Drift surfaces in the editor, not in front of a student.',
        },
      ],
    },
  ],
}

export const pookie: DiagramSpec = {
  id: 'pookie',
  title: 'Pookie: three gates in CI, images built on GitHub, Dokploy only pulls and restarts.',
  width: 680,
  height: 330,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'push', label: 'Push or PR', sub: 'develop → staging, main → prod', x: 10, y: 137 },
    { id: 'quality', label: 'Quality', sub: 'lint, types, unit, coverage', x: 250, y: 20 },
    { id: 'integration', label: 'API integration', sub: 'PostGIS + Redis, drift', x: 250, y: 137 },
    { id: 'e2e', label: 'Browser e2e', sub: 'Playwright, prod builds', x: 250, y: 254 },
    { id: 'publish', label: 'Build & publish', sub: 'GitHub runner → registry', x: 490, y: 20 },
    { id: 'registry', label: 'Private registry', sub: 'api + admin images', x: 490, y: 137 },
    { id: 'dokploy', label: 'Dokploy', sub: 'pull, migrate, restart', x: 490, y: 254 },
  ],
  edges: [
    { id: 'push-quality', from: 'push', to: 'quality' },
    { id: 'push-integration', from: 'push', to: 'integration' },
    { id: 'push-e2e', from: 'push', to: 'e2e' },
    { id: 'quality-publish', from: 'quality', to: 'publish' },
    { id: 'integration-publish', from: 'integration', to: 'publish', dashed: true },
    { id: 'e2e-publish', from: 'e2e', to: 'publish', dashed: true },
    { id: 'publish-registry', from: 'publish', to: 'registry' },
    { id: 'registry-dokploy', from: 'registry', to: 'dokploy' },
  ],
  flows: [
    {
      id: 'pr',
      name: 'Pull request',
      steps: [
        {
          nodes: ['push', 'quality', 'integration', 'e2e'],
          edges: ['push-quality', 'push-integration', 'push-e2e'],
          text: 'Every pull request runs three jobs in parallel: static checks with unit-test coverage floors, the API against a real PostGIS and Redis, and Playwright against production builds of the API and admin.',
        },
        {
          nodes: ['quality', 'integration', 'e2e'],
          edges: [],
          text: 'Nothing is published from a pull request. A newer push cancels the run it supersedes.',
        },
      ],
    },
    {
      id: 'deploy',
      name: 'Push to develop',
      steps: [
        {
          nodes: ['push', 'quality', 'integration', 'e2e'],
          edges: ['push-quality', 'push-integration', 'push-e2e'],
          text: 'A push to develop runs the same three gates. main follows the same path to production.',
        },
        {
          nodes: ['quality', 'integration', 'e2e', 'publish'],
          edges: ['quality-publish', 'integration-publish', 'e2e-publish'],
          text: 'Only when all three pass does the publish job start. It builds the API and admin images on a GitHub runner, not on the server.',
        },
        {
          nodes: ['publish', 'registry'],
          edges: ['publish-registry'],
          text: 'Both images are pushed to a private registry with a moving tag (staging) and an immutable one (staging-<commit>), so any release can be pinned or rolled back.',
        },
        {
          nodes: ['registry', 'dokploy'],
          edges: ['registry-dokploy'],
          text: 'A webhook tells Dokploy to pull and restart. The API goes first: it applies migrations on boot, so they land before the admin starts calling it.',
        },
      ],
    },
    {
      id: 'migrations',
      name: 'Migration safety',
      steps: [
        {
          nodes: ['integration'],
          edges: [],
          text: 'A dedicated shadow database replays every migration and diffs the result against schema.prisma. A schema edit without a migration fails the build.',
        },
        {
          nodes: ['dokploy'],
          edges: [],
          text: 'By default the API container applies migrations before it starts and exits if one fails, so new code does not run against an old schema. Prisma takes a lock, so replicas starting together take turns.',
        },
      ],
    },
  ],
}
