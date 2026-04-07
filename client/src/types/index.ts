export type TaskState =
  | 'created'
  | 'sent_to_research'
  | 'research_running'
  | 'research_done'
  | 'sent_to_gpt'
  | 'gpt_running'
  | 'gpt_done'
  | 'sent_to_claude'
  | 'claude_running'
  | 'claude_done'
  | 'sent_to_boss'
  | 'boss_running'
  | 'boss_done'
  | 'completed'
  | 'failed';

export type RoomStatus = 'idle' | 'waiting' | 'working' | 'completed' | 'error' | 'credit_error';

export type RoomId = 'research' | 'gpt' | 'claude' | 'boss';

export interface Task {
  id: string;
  title: string;
  state: TaskState;
  researchOutput?: string;
  gptOutput?: string;
  claudeOutput?: string;
  bossOutput?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RoomConfig {
  id: RoomId;
  name: string;
  agentName: string;
  role: string;
  number: number;
}

export interface RoomStateMap {
  research: RoomStatus;
  gpt: RoomStatus;
  claude: RoomStatus;
  boss: RoomStatus;
}

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
}

export interface TokenUsageMap {
  research: TokenUsage | null;
  gpt: TokenUsage | null;
  claude: TokenUsage | null;
  boss: TokenUsage | null;
}

export interface WorkflowLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

// Which room the task card should appear in
export type CardLocation = 'intake' | 'research' | 'gpt' | 'claude' | 'boss' | 'output' | null;

export function getCardLocation(state: TaskState | null): CardLocation {
  if (!state) return null;
  switch (state) {
    case 'created':
      return 'intake';
    case 'sent_to_research':
    case 'research_running':
    case 'research_done':
      return 'research';
    case 'sent_to_gpt':
    case 'gpt_running':
    case 'gpt_done':
      return 'gpt';
    case 'sent_to_claude':
    case 'claude_running':
    case 'claude_done':
      return 'claude';
    case 'sent_to_boss':
    case 'boss_running':
    case 'boss_done':
      return 'boss';
    case 'completed':
      return 'output';
    case 'failed':
      return 'boss';
    default:
      return null;
  }
}

export function getCardStatus(state: TaskState | null): string {
  if (!state) return '';
  switch (state) {
    case 'created':
      return 'chờ xử lý';
    case 'sent_to_research':
      return 'đang chuyển...';
    case 'research_running':
      return 'đang thu thập...';
    case 'research_done':
      return 'bàn giao';
    case 'sent_to_gpt':
      return 'đang chuyển...';
    case 'gpt_running':
      return 'đang xử lý';
    case 'gpt_done':
      return 'bàn giao';
    case 'sent_to_claude':
      return 'đang chuyển...';
    case 'claude_running':
      return 'đang xử lý';
    case 'claude_done':
      return 'bàn giao';
    case 'sent_to_boss':
      return 'đang chuyển...';
    case 'boss_running':
      return 'đang xử lý';
    case 'boss_done':
      return 'hoàn tất';
    case 'completed':
      return 'xong';
    case 'failed':
      return 'lỗi';
    default:
      return '';
  }
}
