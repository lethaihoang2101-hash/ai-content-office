/**
 * Workflow Orchestrator
 *
 * Controls the 4-step pipeline:
 *   Step 0: Research Agent (Research Room) → Serper.dev (Google + YouTube)
 *   Step 1: GPT Agent (Idea Room)         → OpenAI GPT-4o
 *   Step 2: Claude Agent (Script Room)    → Claude Sonnet 4.6
 *   Step 3: Boss Agent (Review Room)      → Claude Opus 4.6
 *
 * All log messages are in Vietnamese with full diacritics.
 * Tracks and emits token usage (input/output) per agent.
 * Detects API credit errors and stops workflow gracefully.
 */

import { Server as SocketServer } from 'socket.io';
import { v4 as uuidv4 } from 'uuid';
import { runResearchAgent, runGptAgent, runClaudeAgent, runBossAgent } from '../agents/index.js';
import { updateTask, updateTaskState } from './taskService.js';
import { RoomId, TaskState, TokenUsage } from '../types/index.js';

function formatTokens(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return n.toString();
}

function emitLog(
  io: SocketServer,
  message: string,
  type: 'info' | 'success' | 'warning' | 'error' = 'info'
) {
  io.emit('workflow_log', {
    id: uuidv4(),
    timestamp: new Date().toISOString(),
    message,
    type,
  });
}

function emitRoomStatus(io: SocketServer, roomId: RoomId, status: string) {
  io.emit('room_status_changed', { roomId, status });
}

function emitTaskUpdated(io: SocketServer, taskId: string, state: TaskState) {
  io.emit('task_updated', { taskId, state });
}

function emitTokenUsage(io: SocketServer, roomId: RoomId, usage: TokenUsage) {
  io.emit('token_usage', { roomId, usage });
}

// Detect credit/billing errors from API responses
function isCreditError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const msg = error.message.toLowerCase();
  return (
    msg.includes('insufficient_quota') ||
    msg.includes('billing') ||
    msg.includes('exceeded your current quota') ||
    msg.includes('rate_limit') ||
    msg.includes('credit') ||
    msg.includes('402') ||
    msg.includes('payment required') ||
    msg.includes('you exceeded') ||
    msg.includes('quota')
  );
}

export async function runWorkflow(io: SocketServer, taskId: string, taskTitle: string) {
  // Track which room is currently active for error handling
  let currentRoom: RoomId = 'research';
  // Track total tokens
  let totalIn = 0;
  let totalOut = 0;

  try {
    // ─── STEP 0: Research Agent ─────────────────────────────────────
    const shortTitle = taskTitle.length > 60 ? taskTitle.slice(0, 60) + '...' : taskTitle;
    emitLog(io, `Nhận task: "${shortTitle}"`, 'info');
    emitLog(io, 'Chuyển sang phòng Nghiên cứu → Research Agent', 'info');
    emitTaskUpdated(io, taskId, 'sent_to_research');
    updateTaskState(taskId, 'sent_to_research');
    emitRoomStatus(io, 'research', 'waiting');

    await new Promise((r) => setTimeout(r, 800));

    emitLog(io, 'Research Agent đang thu thập dữ liệu từ Google + YouTube...', 'info');
    emitTaskUpdated(io, taskId, 'research_running');
    updateTaskState(taskId, 'research_running');
    emitRoomStatus(io, 'research', 'working');

    currentRoom = 'research';
    const researchResult = await runResearchAgent(taskTitle);

    emitTokenUsage(io, 'research', researchResult.usage);
    totalIn += researchResult.usage.inputTokens;
    totalOut += researchResult.usage.outputTokens;
    emitLog(io, `Research hoàn thành — dữ liệu đã thu thập ⟨in: ${formatTokens(researchResult.usage.inputTokens)} · out: ${formatTokens(researchResult.usage.outputTokens)}⟩`, 'success');
    emitTaskUpdated(io, taskId, 'research_done');
    updateTask(taskId, { state: 'research_done', researchOutput: researchResult.output });
    emitRoomStatus(io, 'research', 'completed');

    await new Promise((r) => setTimeout(r, 600));

    // ─── STEP 1: GPT Agent ───────────────────────────────────────────
    emitLog(io, 'Chuyển sang phòng Ý tưởng → GPT Agent', 'info');
    emitTaskUpdated(io, taskId, 'sent_to_gpt');
    updateTaskState(taskId, 'sent_to_gpt');
    emitRoomStatus(io, 'gpt', 'waiting');

    await new Promise((r) => setTimeout(r, 800));

    emitLog(io, 'GPT đang tạo ý tưởng (dựa trên dữ liệu nghiên cứu)...', 'info');
    emitTaskUpdated(io, taskId, 'gpt_running');
    updateTaskState(taskId, 'gpt_running');
    emitRoomStatus(io, 'gpt', 'working');

    currentRoom = 'gpt';
    const gptResult = await runGptAgent(taskTitle, researchResult.output);

    emitTokenUsage(io, 'gpt', gptResult.usage);
    totalIn += gptResult.usage.inputTokens;
    totalOut += gptResult.usage.outputTokens;
    emitLog(io, `GPT hoàn thành — 10 ý tưởng đã tạo ⟨in: ${formatTokens(gptResult.usage.inputTokens)} · out: ${formatTokens(gptResult.usage.outputTokens)}⟩`, 'success');
    emitTaskUpdated(io, taskId, 'gpt_done');
    updateTask(taskId, { state: 'gpt_done', gptOutput: gptResult.output });
    emitRoomStatus(io, 'gpt', 'completed');

    await new Promise((r) => setTimeout(r, 600));

    // ─── STEP 2: Claude Agent ────────────────────────────────────────
    emitLog(io, 'Chuyển sang phòng Kịch bản → Claude Agent', 'info');
    emitTaskUpdated(io, taskId, 'sent_to_claude');
    updateTaskState(taskId, 'sent_to_claude');
    emitRoomStatus(io, 'claude', 'waiting');

    await new Promise((r) => setTimeout(r, 800));

    emitLog(io, 'Claude đang viết kịch bản...', 'info');
    emitTaskUpdated(io, taskId, 'claude_running');
    updateTaskState(taskId, 'claude_running');
    emitRoomStatus(io, 'claude', 'working');

    currentRoom = 'claude';
    const claudeResult = await runClaudeAgent(gptResult.output);

    emitTokenUsage(io, 'claude', claudeResult.usage);
    totalIn += claudeResult.usage.inputTokens;
    totalOut += claudeResult.usage.outputTokens;
    emitLog(io, `Claude hoàn thành — 5 kịch bản đã viết ⟨in: ${formatTokens(claudeResult.usage.inputTokens)} · out: ${formatTokens(claudeResult.usage.outputTokens)}⟩`, 'success');
    emitTaskUpdated(io, taskId, 'claude_done');
    updateTask(taskId, { state: 'claude_done', claudeOutput: claudeResult.output });
    emitRoomStatus(io, 'claude', 'completed');

    await new Promise((r) => setTimeout(r, 600));

    // ─── STEP 3: Boss Agent ──────────────────────────────────────────
    emitLog(io, 'Chuyển sang phòng Đánh giá → Boss Agent', 'info');
    emitTaskUpdated(io, taskId, 'sent_to_boss');
    updateTaskState(taskId, 'sent_to_boss');
    emitRoomStatus(io, 'boss', 'waiting');

    await new Promise((r) => setTimeout(r, 800));

    emitLog(io, 'Boss đang phân tích và xây dựng kế hoạch...', 'info');
    emitTaskUpdated(io, taskId, 'boss_running');
    updateTaskState(taskId, 'boss_running');
    emitRoomStatus(io, 'boss', 'working');

    currentRoom = 'boss';
    const bossResult = await runBossAgent(claudeResult.output);

    emitTokenUsage(io, 'boss', bossResult.usage);
    totalIn += bossResult.usage.inputTokens;
    totalOut += bossResult.usage.outputTokens;
    emitLog(io, `Boss hoàn thành — kế hoạch chuyển đổi sẵn sàng ⟨in: ${formatTokens(bossResult.usage.inputTokens)} · out: ${formatTokens(bossResult.usage.outputTokens)}⟩`, 'success');
    emitTaskUpdated(io, taskId, 'boss_done');
    updateTask(taskId, { state: 'boss_done', bossOutput: bossResult.output });
    emitRoomStatus(io, 'boss', 'completed');

    await new Promise((r) => setTimeout(r, 600));

    // ─── COMPLETE ────────────────────────────────────────────────────
    emitLog(io, `━━━ Hoàn tất workflow — tổng token: in ${formatTokens(totalIn)} · out ${formatTokens(totalOut)} ━━━`, 'success');
    updateTaskState(taskId, 'completed');
    emitTaskUpdated(io, taskId, 'completed');

    io.emit('workflow_completed', {
      taskId,
      bossOutput: bossResult.output,
      totalUsage: { inputTokens: totalIn, outputTokens: totalOut },
    });

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Lỗi không xác định';

    if (isCreditError(error)) {
      // Credit error — stop gracefully with clear Vietnamese messages
      const agentName = currentRoom === 'research' ? 'Research' : currentRoom === 'gpt' ? 'GPT' : currentRoom === 'claude' ? 'Claude' : 'Boss';
      emitLog(io, `${agentName} lỗi — hết credit API`, 'error');
      emitLog(io, 'Workflow dừng — cần nạp thêm credit để tiếp tục', 'error');
      emitRoomStatus(io, currentRoom, 'credit_error');
      io.emit('workflow_failed', { taskId, error: 'credit_error', message: `${agentName} — hết credit API` });
    } else {
      emitLog(io, `Lỗi: ${message}`, 'error');
      emitLog(io, 'Workflow dừng do lỗi hệ thống', 'error');
      emitRoomStatus(io, currentRoom, 'error');
      io.emit('workflow_failed', { taskId, error: message });
    }

    updateTaskState(taskId, 'failed');
    emitTaskUpdated(io, taskId, 'failed');
  }
}
