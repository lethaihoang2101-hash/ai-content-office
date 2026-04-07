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

export interface RoomState {
  id: RoomId;
  status: RoomStatus;
}

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
}

export interface AgentResult {
  output: string;
  usage: TokenUsage;
}

export interface WorkflowLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface WorkflowCompletedPayload {
  taskId: string;
  bossOutput: string;
}
