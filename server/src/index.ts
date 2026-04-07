import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the server root directory
// Try multiple strategies to find the correct .env path
const envPaths = [
  path.resolve(__dirname, '..', '.env'),
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), 'ai-content-office', 'server', '.env'),
];

let envLoaded = false;
for (const envPath of envPaths) {
  const result = dotenv.config({ path: envPath, override: true });
  if (!result.error) {
    console.log(`[Env] Loaded .env from: ${envPath}`);
    envLoaded = true;
    break;
  }
}
if (!envLoaded) {
  console.warn('[Env] Warning: Could not find .env file. Checked:', envPaths);
}
console.log(`[Env] AGENT_MODE=${process.env.AGENT_MODE}`);
console.log(`[Env] OPENAI_API_KEY=${process.env.OPENAI_API_KEY ? 'set (' + process.env.OPENAI_API_KEY.slice(0, 10) + '...)' : 'NOT SET'}`);
console.log(`[Env] ANTHROPIC_API_KEY=${process.env.ANTHROPIC_API_KEY ? 'set (' + process.env.ANTHROPIC_API_KEY.slice(0, 10) + '...)' : 'NOT SET'}`);
import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server as SocketServer } from 'socket.io';
import { createTaskRouter } from './routes/tasks.js';
import { setupSocketHandlers } from './sockets/socketHandler.js';
import { isRealMode } from './agents/index.js';

const PORT = process.env.PORT || 3001;

const app = express();
const server = http.createServer(app);

// Socket.io setup — allow any origin for LAN access
const io = new SocketServer(server, {
  cors: {
    origin: (_origin, callback) => callback(null, true),
    methods: ['GET', 'POST'],
  },
});

// Middleware — allow any origin for LAN access
app.use(cors());
app.use(express.json());

// Serve React client (production build)
const clientDistPath = path.resolve(__dirname, '..', '..', 'client', 'dist');
app.use(express.static(clientDistPath));

// API Routes
app.use('/api/tasks', createTaskRouter(io));

// Health check
const agentMode = isRealMode() ? 'real' : 'mock';
app.get('/health', (_req, res) => res.json({ status: 'ok', mode: agentMode }));

// Socket handlers
setupSocketHandlers(io);

// SPA fallback — serve index.html for all non-API routes
app.get('*', (_req, res) => {
  const indexPath = path.join(clientDistPath, 'index.html');
  res.sendFile(indexPath);
});

server.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`\n🏢 AI Content Office Server running on 0.0.0.0:${PORT}`);
  console.log(`   Mode: ${agentMode.toUpperCase()}`);
  if (isRealMode()) {
    console.log(`   GPT Agent    → OpenAI GPT-4o`);
    console.log(`   Claude Agent → Anthropic Claude Sonnet 4.6`);
    console.log(`   Boss Agent   → Anthropic Claude Opus 4.6`);
  } else {
    console.log(`   All agents running with mock data (no API calls)`);
  }
  console.log(`   Local:   http://localhost:${PORT}/health`);
  console.log(`   Network: http://0.0.0.0:${PORT}/health\n`);
});
