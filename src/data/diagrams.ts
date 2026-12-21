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
  title: 'ARTHEN: three apps, a shared core, and the database that enforces stock limits.',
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
          text: 'The UPDATE is guarded by the status it expects to move from. If another admin got there first, nothing changes and the second click gets an error.',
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

export const fieldsync: DiagramSpec = {
  id: 'fieldsync',
  title: 'fieldsync: the app works from a local database; a Go server orders and merges changes.',
  width: 680,
  height: 400,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'ui', label: 'App screens', sub: 'Expo, read only SQLite', x: 10, y: 20 },
    { id: 'sqlite', label: 'Device database', sub: 'SQLite + outbox', x: 10, y: 172 },
    { id: 'review', label: 'Review screen', sub: 'open conflicts', x: 10, y: 324 },
    { id: 'worker', label: 'Sync worker', sub: 'push, then pull', x: 250, y: 172 },
    { id: 'api', label: 'Sync API', sub: 'Go, per-field policies', x: 490, y: 172 },
    { id: 'pg', label: 'PostgreSQL', sub: 'change log, conflicts', x: 490, y: 324 },
  ],
  edges: [
    { id: 'ui-db', from: 'ui', to: 'sqlite' },
    { id: 'review-db', from: 'review', to: 'sqlite' },
    { id: 'worker-db', from: 'worker', to: 'sqlite' },
    { id: 'worker-api', from: 'worker', to: 'api' },
    { id: 'api-pg', from: 'api', to: 'pg' },
  ],
  flows: [
    {
      id: 'offline-edit',
      name: 'An offline edit',
      steps: [
        {
          nodes: ['ui', 'sqlite'],
          edges: ['ui-db'],
          text: 'A health worker edits a patient with no signal. The record and a mutation in the outbox are written in one SQLite transaction.',
        },
        {
          nodes: ['worker', 'sqlite', 'api'],
          edges: ['worker-db', 'worker-api'],
          text: 'When the device reconnects, the sync worker pushes the outbox. Each mutation has its own ID, so a push that is sent twice is applied once.',
        },
        {
          nodes: ['api', 'pg'],
          edges: ['api-pg'],
          text: 'The server takes the clinic’s advisory lock, resolves every field by its policy and appends the result to the change log in commit order.',
        },
        {
          nodes: ['worker', 'sqlite', 'review'],
          edges: ['worker-api', 'worker-db', 'review-db'],
          text: 'The worker pulls the changes after its cursor. Two edits of the same allergy list become an open conflict that a person resolves on the review screen.',
        },
      ],
    },
  ],
}

export const motionBridge: DiagramSpec = {
  id: 'motion-bridge',
  title: 'motion-bridge: every reader produces one motion type, and every writer reads it.',
  width: 680,
  height: 400,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'smpl', label: 'SMPL parameters', sub: '.npz / .npy, axis-angle', x: 10, y: 20 },
    { id: 'joints', label: 'Joint positions', sub: '[frames, joints, 3]', x: 10, y: 172 },
    { id: 'ik', label: 'Inverse kinematics', sub: 'fit skeleton, solve', x: 10, y: 324 },
    { id: 'clip', label: 'MotionClip', sub: 'quaternions, Y-up, m', x: 250, y: 172 },
    { id: 'bvh', label: 'BVH writer', sub: 'Euler, any order', x: 490, y: 20 },
    { id: 'glb', label: 'GLB writer', sub: 'checked by Khronos', x: 490, y: 172 },
    { id: 'apis', label: 'CLI, Python, browser', sub: 'PyO3, WebAssembly', x: 490, y: 324 },
  ],
  edges: [
    { id: 'smpl-clip', from: 'smpl', to: 'clip' },
    { id: 'joints-ik', from: 'joints', to: 'ik' },
    { id: 'ik-clip', from: 'ik', to: 'clip' },
    { id: 'clip-bvh', from: 'clip', to: 'bvh' },
    { id: 'clip-glb', from: 'clip', to: 'glb' },
    { id: 'clip-apis', from: 'clip', to: 'apis', dashed: true },
  ],
  flows: [
    {
      id: 'joints-to-glb',
      name: 'Joint positions to GLB',
      steps: [
        {
          nodes: ['joints', 'ik'],
          edges: ['joints-ik'],
          text: 'A text-to-motion model gives only the position of each joint in each frame. Bone lengths are measured from the data.',
        },
        {
          nodes: ['ik', 'clip'],
          edges: ['ik-clip'],
          text: 'Inverse kinematics recovers a rotation per joint and frame: a closed-form fit where a joint has several children, swing and twist where it has one.',
        },
        {
          nodes: ['clip', 'glb'],
          edges: ['clip-glb'],
          text: 'The GLB writer reads the same MotionClip as the BVH writer. CI checks its files with the Khronos glTF Validator.',
        },
        {
          nodes: ['clip', 'apis'],
          edges: ['clip-apis'],
          text: 'The same Rust code runs from the command line, from Python and in the browser previewer.',
        },
      ],
    },
  ],
}

export const tinyembed: DiagramSpec = {
  id: 'tinyembed',
  title: 'tinyembed: Python only exports the model; everything at run time is C.',
  width: 680,
  height: 400,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'hf', label: 'Hugging Face model', sub: 'pinned revision', x: 10, y: 20 },
    { id: 'export', label: 'Exporter', sub: 'Python, fp32 or int8', x: 10, y: 172 },
    { id: 'temb', label: '.temb file', sub: 'one file, memory-mapped', x: 10, y: 324 },
    { id: 'tok', label: 'Tokenizer', sub: 'SentencePiece in C', x: 250, y: 324 },
    { id: 'enc', label: 'Encoder', sub: '12 layers, SIMD kernels', x: 490, y: 324 },
    { id: 'pool', label: 'Embedding', sub: '384 values, mean-pooled', x: 490, y: 172 },
  ],
  edges: [
    { id: 'hf-export', from: 'hf', to: 'export' },
    { id: 'export-temb', from: 'export', to: 'temb' },
    { id: 'temb-tok', from: 'temb', to: 'tok' },
    { id: 'tok-enc', from: 'tok', to: 'enc' },
    { id: 'enc-pool', from: 'enc', to: 'pool' },
  ],
  flows: [
    {
      id: 'embed',
      name: 'Embed a text',
      steps: [
        {
          nodes: ['hf', 'export', 'temb'],
          edges: ['hf-export', 'export-temb'],
          text: 'Once, the exporter writes the weights and the vocabulary into one file. The loader checks every offset and size before using it.',
        },
        {
          nodes: ['temb', 'tok'],
          edges: ['temb-tok'],
          text: 'The C tokenizer splits Thai and English text into the same token IDs as the Hugging Face tokenizer.',
        },
        {
          nodes: ['tok', 'enc'],
          edges: ['tok-enc'],
          text: 'The encoder runs in a context with one preallocated buffer. Matrix kernels are picked at run time: AVX2, AVX-VNNI, NEON or plain C.',
        },
        {
          nodes: ['enc', 'pool'],
          edges: ['enc-pool'],
          text: 'Token vectors are mean-pooled and normalized. Tests compare every layer with PyTorch.',
        },
      ],
    },
  ],
}

export const asr: DiagramSpec = {
  id: 'thai-codeswitch-asr',
  title: 'thai-codeswitch-asr: every run is a config file, and every result says how it was made.',
  width: 680,
  height: 400,
  node: { w: 180, h: 56 },
  nodes: [
    { id: 'config', label: 'Run config', sub: 'model and revision', x: 10, y: 20 },
    { id: 'data', label: 'Dataset release', sub: 'manifest + audio', x: 10, y: 172 },
    { id: 'backend', label: 'Whisper backend', sub: 'optional LoRA adapter', x: 250, y: 96 },
    { id: 'norm', label: 'Normalizer', sub: 'Thai and Latin rules', x: 490, y: 20 },
    { id: 'metrics', label: 'Metrics', sub: 'MER, CER, English recall', x: 490, y: 172 },
    { id: 'report', label: 'Report', sub: 'intervals by speaker', x: 490, y: 324 },
  ],
  edges: [
    { id: 'config-backend', from: 'config', to: 'backend' },
    { id: 'data-backend', from: 'data', to: 'backend' },
    { id: 'backend-norm', from: 'backend', to: 'norm' },
    { id: 'norm-metrics', from: 'norm', to: 'metrics' },
    { id: 'metrics-report', from: 'metrics', to: 'report' },
  ],
  flows: [
    {
      id: 'benchmark',
      name: 'Benchmark a model',
      steps: [
        {
          nodes: ['config', 'data', 'backend'],
          edges: ['config-backend', 'data-backend'],
          text: 'A committed config names the model, its revision and the decoding options. The backend transcribes the test split of a dataset release.',
        },
        {
          nodes: ['backend', 'norm'],
          edges: ['backend-norm'],
          text: 'References and model output go through the same normalization: scripts, numbers, punctuation and spacing.',
        },
        {
          nodes: ['norm', 'metrics'],
          edges: ['norm-metrics'],
          text: 'Thai is scored per character and English per word, so the result does not depend on a Thai word segmenter.',
        },
        {
          nodes: ['metrics', 'report'],
          edges: ['metrics-report'],
          text: 'The report adds 95% intervals that redraw whole speakers, and the results file records the config, code commit and input hashes.',
        },
      ],
    },
  ],
}
