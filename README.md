# AI Content Office

A visual 3-room workflow dashboard where 3 AI agents work like departments in an office to generate short-form content for selling a **Billiard Stroke Training Board** in the US market.

## How It Works

A user submits a content task. The task moves through 3 rooms in sequence:

```
[Idea Room]      →    [Script Room]    →    [Review Room]
 GPT Agent             Claude Agent          Boss Agent
 Raw Ideas             Scripts               Execution Plan
```

**Room 1 — Idea Room (GPT Agent)**
Generates 10–20 raw short-form content ideas with hooks and visual concepts.

**Room 2 — Script Room (Claude Agent)**
Selects the best ideas and converts them into production-ready short-form video scripts.

**Room 3 — Review Room (Boss Agent)**
Ranks scripts, assigns posting schedule, delivers the final execution plan.

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm

### 1. Install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Start the server

```bash
cd server
npm run dev
```

Server runs on `http://localhost:3001`

### 3. Start the client

```bash
cd client
npm run dev
```

App opens at `http://localhost:5173`

### 4. Run a workflow

1. Click **"Use Preset"** to load the example task
2. Click **"Run Workflow"**
3. Watch the task card animate through all 3 rooms
4. Read the final execution plan in the Output panel

---

## Project Structure

```
ai-content-office/
  server/
    src/
      agents/
        mockAgents.ts       ← Mock AI outputs (replace with real APIs here)
      services/
        taskService.ts      ← In-memory task store
        workflowOrchestrator.ts  ← Pipeline state machine
      routes/
        tasks.ts            ← POST /api/tasks, GET /api/tasks/:id
      sockets/
        socketHandler.ts    ← Socket.io event setup
      types/index.ts
      index.ts              ← Server entry point
  client/
    src/
      components/
        Header.tsx
        TaskInput.tsx
        OfficeRoom.tsx      ← Individual room with card slot
        TaskCard.tsx        ← Animated task card (uses Framer Motion layoutId)
        ActivityLog.tsx
        OutputPanel.tsx
      hooks/
        useWorkflow.ts      ← All socket/state logic
      types/index.ts
      lib/socket.ts
      App.tsx
```

---

## Switching to Real API Mode

All mock agent logic lives in `server/src/agents/mockAgents.ts`.

To plug in real APIs:

1. Create `server/src/agents/realAgents.ts`
2. Implement `runGptAgent`, `runClaudeAgent`, `runBossAgent` using real API clients
3. Update the import in `server/src/services/workflowOrchestrator.ts`:
   ```typescript
   // Change this:
   import { runGptAgent, runClaudeAgent, runBossAgent } from '../agents/mockAgents.js';
   // To this:
   import { runGptAgent, runClaudeAgent, runBossAgent } from '../agents/realAgents.js';
   ```
4. Add API keys to a `.env` file and load them in your agent adapters

---

## Socket Events Reference

| Event | Direction | Payload |
|-------|-----------|---------|
| `task_created` | Server → Client | Task object |
| `task_updated` | Server → Client | `{ taskId, state }` |
| `room_status_changed` | Server → Client | `{ roomId, status }` |
| `workflow_log` | Server → Client | WorkflowLog object |
| `workflow_completed` | Server → Client | `{ taskId, bossOutput }` |
| `workflow_failed` | Server → Client | `{ taskId, error }` |

---

## Task State Machine

```
created → sent_to_gpt → gpt_running → gpt_done
       → sent_to_claude → claude_running → claude_done
       → sent_to_boss → boss_running → boss_done
       → completed
       (any step) → failed
```

---

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, TypeScript, Socket.io
- **State**: In-memory (no database required for MVP)
- **Mode**: Mock (no real API calls — instant demo)
