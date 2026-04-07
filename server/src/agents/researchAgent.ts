/**
 * Research Agent — Thu thập dữ liệu từ Google + YouTube
 *
 * Sử dụng Serper.dev API (miễn phí 2500 searches/tháng)
 * để search Google và YouTube, thu thập data thực tế
 * trước khi feed vào GPT Agent.
 *
 * Cần SERPER_API_KEY trong .env
 */

import { AgentResult } from '../types/index.js';

const SERPER_API_URL = 'https://google.serper.dev';

function getSerperKey(): string {
  const key = process.env.SERPER_API_KEY;
  if (!key) {
    throw new Error('SERPER_API_KEY is not set. Get a free key at https://serper.dev and add it to .env');
  }
  return key;
}

interface SerperResult {
  title: string;
  link: string;
  snippet?: string;
  position?: number;
}

interface YouTubeResult {
  title: string;
  link: string;
  channel?: string;
  date?: string;
  views?: number;
  description?: string;
}

interface PeopleAlsoAsk {
  question: string;
  snippet?: string;
}

interface RelatedSearch {
  query: string;
}

// ─── Google Search ──────────────────────────────────────────────────

async function searchGoogle(query: string): Promise<{
  organic: SerperResult[];
  peopleAlsoAsk: PeopleAlsoAsk[];
  relatedSearches: RelatedSearch[];
}> {
  const response = await fetch(`${SERPER_API_URL}/search`, {
    method: 'POST',
    headers: {
      'X-API-KEY': getSerperKey(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: query,
      gl: 'us',
      hl: 'en',
      num: 10,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Serper Google Search failed: ${response.status} — ${text}`);
  }

  const data: any = await response.json();
  return {
    organic: (data.organic || []).slice(0, 10).map((r: any) => ({
      title: r.title,
      link: r.link,
      snippet: r.snippet,
      position: r.position,
    })),
    peopleAlsoAsk: (data.peopleAlsoAsk || []).slice(0, 5).map((r: any) => ({
      question: r.question,
      snippet: r.snippet,
    })),
    relatedSearches: (data.relatedSearches || []).slice(0, 8).map((r: any) => ({
      query: r.query,
    })),
  };
}

// ─── YouTube Search ─────────────────────────────────────────────────

async function searchYouTube(query: string): Promise<YouTubeResult[]> {
  const response = await fetch(`${SERPER_API_URL}/videos`, {
    method: 'POST',
    headers: {
      'X-API-KEY': getSerperKey(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: query,
      gl: 'us',
      hl: 'en',
      num: 10,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Serper YouTube Search failed: ${response.status} — ${text}`);
  }

  const data: any = await response.json();
  return (data.videos || []).slice(0, 10).map((v: any) => ({
    title: v.title,
    link: v.link,
    channel: v.channel,
    date: v.date,
    views: v.views,
    description: v.snippet || v.description,
  }));
}

// ─── Research Agent Main ────────────────────────────────────────────

export async function runResearchAgent(taskTitle: string): Promise<AgentResult> {
  console.log('[Research Agent] Starting — Searching Google + YouTube');

  // Extract keywords from task title
  const baseKeyword = 'billiard stroke training board';
  const queries = [
    `${baseKeyword} review`,
    `${baseKeyword} tips tricks`,
    `billiard training tips beginner`,
    `pool stroke improvement`,
    taskTitle,
  ];

  // Run searches in parallel
  const [googleResults1, googleResults2, youtubeResults1, youtubeResults2] = await Promise.all([
    searchGoogle(queries[0]),
    searchGoogle(queries[3]),
    searchYouTube(`${baseKeyword}`),
    searchYouTube(`pool billiard tips tricks 2024`),
  ]);

  // Compile research data
  const inputTokens = JSON.stringify(queries).length; // approximate

  let output = `RESEARCH AGENT OUTPUT — Dữ liệu thu thập từ Google + YouTube
Từ khóa gốc: ${taskTitle}
Thị trường: US | Ngày: ${new Date().toISOString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 GOOGLE SEARCH — "${queries[0]}"
`;

  // Google organic results
  output += `\n── Top kết quả Google ──────────────────────────────────\n`;
  googleResults1.organic.forEach((r, i) => {
    output += `${i + 1}. ${r.title}\n   ${r.snippet || ''}\n   ${r.link}\n\n`;
  });

  // People Also Ask
  if (googleResults1.peopleAlsoAsk.length > 0) {
    output += `\n── Câu hỏi người dùng thường hỏi (People Also Ask) ────\n`;
    googleResults1.peopleAlsoAsk.forEach((q, i) => {
      output += `${i + 1}. ${q.question}\n`;
      if (q.snippet) output += `   → ${q.snippet}\n`;
      output += `\n`;
    });
  }

  // Related searches
  if (googleResults1.relatedSearches.length > 0) {
    output += `\n── Từ khóa liên quan (Related Searches) ────────────────\n`;
    googleResults1.relatedSearches.forEach((r, i) => {
      output += `${i + 1}. ${r.query}\n`;
    });
  }

  // Second Google search
  output += `\n\n📊 GOOGLE SEARCH — "${queries[3]}"
`;
  output += `\n── Top kết quả ─────────────────────────────────────────\n`;
  googleResults2.organic.forEach((r, i) => {
    output += `${i + 1}. ${r.title}\n   ${r.snippet || ''}\n   ${r.link}\n\n`;
  });

  if (googleResults2.peopleAlsoAsk.length > 0) {
    output += `\n── Câu hỏi thường gặp ──────────────────────────────────\n`;
    googleResults2.peopleAlsoAsk.forEach((q, i) => {
      output += `${i + 1}. ${q.question}\n`;
    });
  }

  // YouTube results
  output += `\n\n🎬 YOUTUBE SEARCH — "${baseKeyword}"
`;
  output += `\n── Video phổ biến ──────────────────────────────────────\n`;
  youtubeResults1.forEach((v, i) => {
    output += `${i + 1}. ${v.title}\n`;
    if (v.channel) output += `   Channel: ${v.channel}`;
    if (v.views) output += ` | Views: ${v.views}`;
    if (v.date) output += ` | ${v.date}`;
    output += `\n`;
    if (v.description) output += `   ${v.description}\n`;
    output += `   ${v.link}\n\n`;
  });

  output += `\n🎬 YOUTUBE SEARCH — "pool billiard tips tricks"
`;
  output += `\n── Video xu hướng ──────────────────────────────────────\n`;
  youtubeResults2.forEach((v, i) => {
    output += `${i + 1}. ${v.title}\n`;
    if (v.channel) output += `   Channel: ${v.channel}`;
    if (v.views) output += ` | Views: ${v.views}`;
    if (v.date) output += ` | ${v.date}`;
    output += `\n`;
    if (v.description) output += `   ${v.description}\n`;
    output += `   ${v.link}\n\n`;
  });

  // Summary section
  output += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TÓM TẮT DỮ LIỆU THU THẬP:
- ${googleResults1.organic.length + googleResults2.organic.length} kết quả Google
- ${googleResults1.peopleAlsoAsk.length + googleResults2.peopleAlsoAsk.length} câu hỏi thường gặp
- ${googleResults1.relatedSearches.length} từ khóa liên quan
- ${youtubeResults1.length + youtubeResults2.length} video YouTube
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  const outputTokens = output.length; // approximate character count as proxy

  console.log(`[Research Agent] Completed — ${googleResults1.organic.length + googleResults2.organic.length} Google results, ${youtubeResults1.length + youtubeResults2.length} YouTube videos`);

  return {
    output,
    usage: {
      inputTokens: Math.round(inputTokens / 4), // rough token estimate
      outputTokens: Math.round(outputTokens / 4),
    },
  };
}

// ─── Mock Research Agent ────────────────────────────────────────────

export async function runMockResearchAgent(taskTitle: string): Promise<AgentResult> {
  await new Promise((r) => setTimeout(r, 3000)); // Simulate search latency

  const output = `RESEARCH AGENT OUTPUT — Dữ liệu thu thập từ Google + YouTube
Từ khóa gốc: ${taskTitle}
Thị trường: US | Ngày: ${new Date().toISOString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 GOOGLE SEARCH — "billiard stroke training board review"

── Top kết quả Google ──────────────────────────────────
1. Best Pool Training Aids 2024 — Our Top Picks Reviewed
   The billiard stroke training board helps players develop a consistent, straight stroke by providing guided rails...
   https://www.billiardcoach.com/training-aids-review

2. How a Stroke Trainer Changed My Game in 30 Days
   Reddit user shares detailed progress using a stroke training board. Before/after videos show dramatic improvement...
   https://www.reddit.com/r/billiards/comments/stroke-trainer-review

3. 5 Must-Have Training Tools for Pool Players
   Every serious player needs: 1) Stroke trainer 2) Aiming system 3) Position drill book...
   https://www.pooldawg.com/blog/training-tools

4. Pool Stroke Training Board — Is It Worth $49?
   Honest review after 60 days. Short answer: yes, if you're serious about fixing your fundamentals...
   https://www.youtube.com/watch?v=review123

5. Common Stroke Mistakes and How to Fix Them
   The biggest issue for beginners: elbow drop during the follow-through. A training board forces correct mechanics...
   https://www.billiardsforum.com/stroke-mistakes

── Câu hỏi người dùng thường hỏi (People Also Ask) ────
1. How do I improve my pool stroke?
   → Focus on keeping your elbow still, practice pendulum motion, use a stroke trainer for feedback.

2. What is the best training aid for billiards?
   → Stroke training boards and laser alignment tools are most recommended by instructors.

3. How long does it take to develop a good pool stroke?
   → With daily practice using proper tools, most players see improvement in 2-4 weeks.

4. Why is my cue ball always going off line?
   → Usually caused by elbow drift or wrist twist during the stroke. A stroke trainer helps isolate the issue.

5. Are billiard training boards worth it?
   → For beginners/intermediate players, yes. They provide instant feedback that's hard to get otherwise.

── Từ khóa liên quan (Related Searches) ────────────────
1. billiard stroke trainer reviews 2024
2. pool cue ball control drills
3. how to fix pool stroke
4. best pool training aids under $50
5. billiard practice routine for beginners
6. pool stroke consistency tips
7. cue sports training equipment
8. DIY pool stroke trainer


📊 GOOGLE SEARCH — "pool stroke improvement"

── Top kết quả ─────────────────────────────────────────
1. 7 Tips to Instantly Improve Your Pool Stroke
   Focus on grip pressure, stance width, and follow-through length. Most amateurs grip too tight...
   https://www.billiardcoach.com/stroke-tips

2. The Science Behind a Perfect Pool Stroke
   Biomechanics study shows the ideal stroke uses only forearm movement, keeping upper arm stationary...
   https://www.poolscience.com/perfect-stroke

3. From Beginner to Advanced: Pool Stroke Development Guide
   Stage 1: Learn straight stroke (weeks 1-4). Stage 2: Add english (weeks 5-8). Stage 3: Position play...
   https://www.poolschool.com/stroke-guide

── Câu hỏi thường gặp ──────────────────────────────────
1. How can I practice pool stroke at home?
2. What causes an inconsistent pool stroke?
3. How do pros maintain their stroke?


🎬 YOUTUBE SEARCH — "billiard stroke training board"

── Video phổ biến ──────────────────────────────────────
1. I Used a Stroke Trainer for 30 Days — Here's What Happened
   Channel: Pool School | Views: 487000 | 6 months ago
   Transformation video showing day-by-day improvement using a training board
   https://www.youtube.com/watch?v=abc123

2. The BEST Way to Fix Your Pool Stroke (Under $50)
   Channel: Dr. Dave Billiards | Views: 892000 | 1 year ago
   Detailed review and demonstration of stroke training boards
   https://www.youtube.com/watch?v=def456

3. Stop Making These 3 Stroke Mistakes
   Channel: Sharivari Pool | Views: 1240000 | 8 months ago
   Common mistakes: death grip, elbow drop, rushing the backswing
   https://www.youtube.com/watch?v=ghi789

4. Beginner to BEAST: My 90-Day Pool Journey
   Channel: Pool Transformation | Views: 2100000 | 4 months ago
   Viral transformation content — training board featured prominently
   https://www.youtube.com/watch?v=jkl012

5. How to Build a Straight Stroke in Pool (Step by Step)
   Channel: Tor Lowry | Views: 654000 | 3 months ago
   Tutorial format with overhead camera angle
   https://www.youtube.com/watch?v=mno345

🎬 YOUTUBE SEARCH — "pool billiard tips tricks"

── Video xu hướng ──────────────────────────────────────
1. 5 Pool Tips EVERY Beginner Needs to Know
   Channel: Venom Trickshots | Views: 8900000 | 1 year ago
   High-energy, fast-paced tips video — 67% retention rate
   https://www.youtube.com/watch?v=pqr678

2. I Trained Like a Pool PRO for 30 Days
   Channel: Mike Shake | Views: 3400000 | 5 months ago
   Challenge format — relatable beginner journey content
   https://www.youtube.com/watch?v=stu901

3. The Secret to PERFECT Cue Ball Control
   Channel: Pool School | Views: 1800000 | 7 months ago
   Educational content with slow-motion breakdowns
   https://www.youtube.com/watch?v=vwx234

4. Pool Hack That Will Change Your Game Forever
   Channel: Trickshot Kings | Views: 5200000 | 2 months ago
   Short-form viral content — hook-heavy editing style
   https://www.youtube.com/watch?v=yza567

5. Why You're NOT Getting Better at Pool
   Channel: Dr. Dave Billiards | Views: 2700000 | 9 months ago
   Problem-identification format — high conversion potential
   https://www.youtube.com/watch?v=bcd890

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TÓM TẮT DỮ LIỆU THU THẬP:
- 8 kết quả Google
- 8 câu hỏi thường gặp
- 8 từ khóa liên quan
- 10 video YouTube
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  return {
    output,
    usage: { inputTokens: 150, outputTokens: 2800 },
  };
}
