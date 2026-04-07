/**
 * Real Agent Runners
 *
 * Each agent uses a different AI model:
 *   - GPT Agent (Idea Room)   → OpenAI GPT-4o
 *   - Claude Agent (Script Room) → Anthropic Claude Sonnet 4.6
 *   - Boss Agent (Review Room)   → Anthropic Claude Opus 4.6
 *
 * Requires API keys in .env:
 *   OPENAI_API_KEY=...
 *   ANTHROPIC_API_KEY=...
 */

import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { AgentResult } from '../types/index.js';

// ─── Clients (lazy-initialized to avoid crashing in mock mode) ──────

let _openai: OpenAI | null = null;
let _anthropic: Anthropic | null = null;

function getOpenAI(): OpenAI {
  if (!_openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set. Add it to .env and set AGENT_MODE=real');
    }
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return _openai;
}

function getAnthropic(): Anthropic {
  if (!_anthropic) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY is not set. Add it to .env and set AGENT_MODE=real');
    }
    _anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return _anthropic;
}

// ─── GPT Agent — OpenAI GPT-4o ──────────────────────────────────────

export async function runGptAgent(taskTitle: string, researchData?: string): Promise<AgentResult> {
  console.log('[Real Agent] GPT Agent starting — Model: gpt-4o');

  const researchContext = researchData
    ? `\n\nBELOW IS REAL RESEARCH DATA collected from Google and YouTube. Use this data to inform your ideas — reference trending topics, popular video formats, common questions people ask, and competitor content angles:\n\n${researchData}\n\nUse the research data above to make your ideas MORE relevant, data-driven, and aligned with what's actually trending in the market.`
    : '';

  const response = await getOpenAI().chat.completions.create({
    model: 'gpt-4o',
    temperature: 0.8,
    max_tokens: 3000,
    messages: [
      {
        role: 'system',
        content: `You are a creative content strategist specializing in short-form video content for the US market.

Product: Billiard Stroke Training Board
Market: United States
Audience: Beginner to intermediate billiard players

Your job is to generate raw short-form content ideas. For each idea, provide:
- Title (attention-grabbing)
- Hook (the opening line or visual)
- Visual concept (what the viewer sees)
- Format (TikTok / Reel / YouTube Short + duration)

Generate 10 unique content ideas. Be creative, practical, and focused on stopping the scroll.
Focus on pain points: inconsistent stroke, cue ball control, plateauing skill level, wasted practice time.
${researchContext}

Output format: plain text, numbered IDEA 01 through IDEA 10.`,
      },
      {
        role: 'user',
        content: taskTitle,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('GPT Agent returned empty response');

  const usage = response.usage;
  console.log(`[Real Agent] GPT Agent completed — Model: gpt-4o | finish_reason: ${response.choices[0]?.finish_reason} | output_tokens: ${usage?.completion_tokens}`);
  return {
    output: `GPT AGENT OUTPUT — Raw Content Ideas\nProduct: Billiard Stroke Training Board | Market: United States\nModel: GPT-4o | Generated: ${new Date().toISOString()}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${content}`,
    usage: {
      inputTokens: usage?.prompt_tokens ?? 0,
      outputTokens: usage?.completion_tokens ?? 0,
    },
  };
}

// ─── Claude Agent — Anthropic Claude Sonnet 4.6 ─────────────────────

export async function runClaudeAgent(gptOutput: string): Promise<AgentResult> {
  console.log('[Real Agent] Claude Agent starting — Model: claude-sonnet-4-6');

  const response = await getAnthropic().messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 8000,
    temperature: 0.7,
    messages: [
      {
        role: 'user',
        content: `You are a scriptwriter for short-form video content targeting the US billiard market.

Product: Billiard Stroke Training Board
Market: United States

Below are raw content ideas from the brainstorming team. Your job:
1. Select the 5 strongest ideas (highest scroll-stop potential + conversion potential)
2. Write a complete short-form video script for each

Each script must include:
- Title
- Duration and format
- HOOK (first 3-4 seconds — exact words + visual description)
- BODY (main content — exact words + visual cues)
- CTA (call to action — exact words + visual)

Keep scripts natural, conversational, and direct. No corporate language.
Hooks must be specific enough to stop a billiard player mid-scroll.
CTAs must drive to "link in bio" without being generic.

RAW IDEAS:
${gptOutput}

Write 5 complete scripts now.`,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === 'text');
  const content = textBlock?.text;
  if (!content) throw new Error('Claude Agent returned empty response');

  console.log(`[Real Agent] Claude Agent completed — Model: claude-sonnet-4-6 | stop_reason: ${response.stop_reason} | output_tokens: ${response.usage?.output_tokens}`);
  return {
    output: `CLAUDE AGENT OUTPUT — Short-Form Video Scripts\nProduct: Billiard Stroke Training Board | Market: US\nModel: Claude Sonnet 4.6 | Generated: ${new Date().toISOString()}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${content}`,
    usage: {
      inputTokens: response.usage?.input_tokens ?? 0,
      outputTokens: response.usage?.output_tokens ?? 0,
    },
  };
}

// ─── Boss Agent — Anthropic Claude Opus 4.6 ─────────────────────────

export async function runBossAgent(claudeOutput: string): Promise<AgentResult> {
  console.log('[Real Agent] Boss Agent starting — Model: claude-opus-4-6');

  const response = await getAnthropic().messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 16000,
    temperature: 0.5,
    messages: [
      {
        role: 'user',
        content: `Bạn là Boss Agent — một chuyên gia chiến lược nội dung và chuyển đổi bán hàng cho thị trường Mỹ.

Sản phẩm: Billiard Stroke Training Board
Thị trường: Mỹ
Đối tượng: Người chơi billiard trình độ beginner đến intermediate tại Mỹ

⚠️ QUY TẮC NGÔN NGỮ BẮT BUỘC — KHÔNG ĐƯỢC VI PHẠM:
- Toàn bộ output phải viết bằng TIẾNG VIỆT CÓ DẤU ĐẦY ĐỦ (ví dụ: "Ý tưởng chính", "Lý do", "Góc đánh", "Điều chỉnh đề xuất").
- TUYỆT ĐỐI KHÔNG viết tiếng Việt không dấu (ví dụ KHÔNG viết "Y tuong chinh", "Ly do", "Goc danh").
- Các heading, label, nhận xét, phân tích — tất cả phải có dấu đầy đủ.
- Chỉ giữ nguyên tiếng Anh cho: tên video gốc (trong ngoặc kép), thuật ngữ marketing chuyên ngành (hook, CTA, pain point, trigger), và câu hook/script gốc bằng tiếng Anh.
- Mindset phải theo hành vi và tâm lý người mua tại Mỹ.
- Không được viết kiểu học thuật hoặc lý thuyết.

NHIỆM VỤ:
Nhận các video scripts bên dưới và biến chúng thành kế hoạch nội dung tối ưu chuyển đổi.

Với mỗi video, đánh giá và viết:
- Ý tưởng chính
- Hook
- Góc đánh
- Pain point
- Trigger tâm lý
- Điều chỉnh đề xuất (cụ thể, actionable)
- Lý do video này có thể bán được

Sau đó:
- Xếp hạng TOP 3 VIDEO NÊN QUAY TRƯỚC với lý do cụ thể
- Viết CHIẾN LƯỢC TỔNG THỂ gồm:
  + Insight chính về khách hàng
  + Sai lầm phổ biến
  + Cách nội dung này dẫn đến nhu cầu mua
  + Gợi ý hướng scale tiếp

NGUYÊN TẮC VIẾT:
- Không chung chung
- Không giải thích dài dòng
- Mọi nhận định phải liên quan đến hành vi người dùng
- Luôn ưu tiên: tò mò → nhận ra sai → muốn sửa → dẫn tới sản phẩm
- Không dùng emoji
- Viết như một người làm marketing performance thực chiến

VIDEO SCRIPTS:
${claudeOutput}

Viết kế hoạch nội dung tối ưu chuyển đổi ngay bây giờ. Nhớ: TOÀN BỘ tiếng Việt phải CÓ DẤU.`,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === 'text');
  const content = textBlock?.text;
  if (!content) throw new Error('Boss Agent returned empty response');

  console.log(`[Real Agent] Boss Agent completed — Model: claude-opus-4-6 | stop_reason: ${response.stop_reason} | output_tokens: ${response.usage?.output_tokens}`);

  if (response.stop_reason === 'max_tokens') {
    console.warn('[Real Agent] Boss Agent output was TRUNCATED due to max_tokens limit!');
  }
  return {
    output: `KẾ HOẠCH NỘI DUNG — TỐI ƯU CHUYỂN ĐỔI (US MARKET)\nSản phẩm: Billiard Stroke Training Board\nThị trường: Mỹ | Ngày: ${new Date().toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' })}\nBoss Agent — Chiến lược gia chuyển đổi | Model: Claude Opus 4.6\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${content}`,
    usage: {
      inputTokens: response.usage?.input_tokens ?? 0,
      outputTokens: response.usage?.output_tokens ?? 0,
    },
  };
}
