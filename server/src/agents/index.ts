/**
 * Agent Registry
 *
 * Switches between mock and real agents based on AGENT_MODE env var.
 * Uses lazy evaluation so dotenv has time to load before checking env.
 *
 * Models used in real mode:
 *   GPT Agent    → OpenAI GPT-4o
 *   Claude Agent → Anthropic Claude Sonnet 4.6
 *   Boss Agent   → Anthropic Claude Opus 4.6
 *
 * Set AGENT_MODE=real in .env to use real APIs.
 * Default: mock
 */

import * as mockAgents from './mockAgents.js';
import * as realAgents from './realAgents.js';
import { runResearchAgent as realResearch, runMockResearchAgent as mockResearch } from './researchAgent.js';
import { AgentResult } from '../types/index.js';

// Lazy check — env var is read at call time, not at import time
function getMode(): string {
  return process.env.AGENT_MODE || 'mock';
}

export function isRealMode(): boolean {
  return getMode() === 'real';
}

export async function runResearchAgent(taskTitle: string): Promise<AgentResult> {
  if (getMode() === 'real') return realResearch(taskTitle);
  return mockResearch(taskTitle);
}

export async function runGptAgent(taskTitle: string, researchData?: string): Promise<AgentResult> {
  if (getMode() === 'real') return realAgents.runGptAgent(taskTitle, researchData);
  return mockAgents.runGptAgent(taskTitle);
}

export async function runClaudeAgent(gptOutput: string): Promise<AgentResult> {
  if (getMode() === 'real') return realAgents.runClaudeAgent(gptOutput);
  return mockAgents.runClaudeAgent(gptOutput);
}

export async function runBossAgent(claudeOutput: string): Promise<AgentResult> {
  if (getMode() === 'real') return realAgents.runBossAgent(claudeOutput);
  return mockAgents.runBossAgent(claudeOutput);
}
