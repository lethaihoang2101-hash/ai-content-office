/**
 * Mock Agent Runners
 *
 * These simulate AI agent calls with realistic billiard training content.
 * Replace runGptAgent, runClaudeAgent, runBossAgent with real API calls
 * when switching to live mode.
 */

import { AgentResult } from '../types/index.js';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// -------------------------------------------------------------------
// GPT Agent — Idea Room
// Generates 10 raw short-form content ideas for the billiard product
// -------------------------------------------------------------------
export async function runGptAgent(taskTitle: string): Promise<AgentResult> {
  await delay(4000); // Simulate API latency

  const output = `
GPT AGENT OUTPUT — Raw Content Ideas
Product: Billiard Stroke Training Board | Market: United States
Task: ${taskTitle}
Generated: ${new Date().toISOString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IDEA 01
Title: "The #1 Mistake Beginners Make at the Table"
Hook: Show a beginner completely losing cue ball control after a basic shot
Visual: Overhead shot of cue ball flying to wrong pocket — then fix with training board
Format: 30-second TikTok / Reel

IDEA 02
Title: "Why Your Stroke is Inconsistent (And the Simple Fix)"
Hook: "If your cue ball never ends up where you want it — this is why"
Visual: Side-by-side slow-mo — bad stroke vs. corrected stroke using the board
Format: 45-second Instagram Reel

IDEA 03
Title: "I Used This for 30 Days — Here's What Changed"
Hook: Day 1 vs. Day 30 table control transformation story
Visual: Montage of practice sessions with the stroke training board
Format: 60-second YouTube Short

IDEA 04
Title: "3 Drills That Will Fix Your Stroke in One Week"
Hook: "These are the exact drills your instructor never taught you"
Visual: Overhead camera showing each drill on the training board
Format: 60-second TikTok

IDEA 05
Title: "Stop Guessing — Train Like a Pro"
Hook: Pro player uses the same muscle memory training method
Visual: Training board side-by-side with actual pro practice footage
Format: 30-second Reel

IDEA 06
Title: "Cue Ball Control Is a Skill — Here's How to Build It"
Hook: "You don't get better by playing more. You get better by training right."
Visual: Close-up of the training board with stroke path lines
Format: 45-second TikTok

IDEA 07
Title: "The Secret Tool Every Serious Billiard Player Uses"
Hook: Reveal video — bag unzip, product reveal with clean lighting
Visual: Unboxing + immediate demonstration on pool table
Format: 30-second Instagram Reel

IDEA 08
Title: "Why Most Players Plateau at Intermediate Level"
Hook: Common training mistake that keeps players stuck
Visual: Diagram of stroke path errors — then board as the solution
Format: 60-second YouTube Short / TikTok

IDEA 09
Title: "How to Never Miss a Straight Shot Again"
Hook: "Straight shots should be automatic. Here's why they're not for most players."
Visual: Close-up training on the board — repetition drill sequence
Format: 30-second Reel

IDEA 10
Title: "The Best $49 Investment a Billiard Player Can Make"
Hook: Compare to expensive lessons — same result, fraction of the cost
Visual: Price comparison chart + product demo
Format: 30-second TikTok / Paid Ad Format
`.trim();

  return {
    output,
    usage: { inputTokens: 320, outputTokens: 1850 },
  };
}

// -------------------------------------------------------------------
// Claude Agent — Script Room
// Converts best ideas into short-form video scripts
// -------------------------------------------------------------------
export async function runClaudeAgent(gptOutput: string): Promise<AgentResult> {
  await delay(5000); // Simulate API latency

  const output = `
CLAUDE AGENT OUTPUT — Short-Form Video Scripts
Product: Billiard Stroke Training Board | Market: US
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SCRIPT 01 — "The #1 Mistake Beginners Make at the Table"
Duration: 30 seconds | Format: TikTok / Instagram Reel
─────────────────────────────────────────────────────────
HOOK (0-3s):
"This is why your cue ball never goes where you want it."
[Show cue ball rolling off to wrong side after shot]

BODY (3-22s):
"Most beginners think it's about power — it's not. It's about your stroke path.
If your elbow drifts even 2 inches, your cue ball is gone.
I started using the Billiard Stroke Training Board to drill a straight path every single day.
After two weeks, my position play completely changed."
[Show training board — then same shot with controlled cue ball]

CTA (22-30s):
"Link in bio — get the training board that fixed my stroke."
[Product on table. Clean lighting. Text overlay: 'Fix your stroke in 2 weeks']

─────────────────────────────────────────────────────────

SCRIPT 02 — "3 Drills That Fix Your Stroke in One Week"
Duration: 60 seconds | Format: TikTok / YouTube Short
─────────────────────────────────────────────────────────
HOOK (0-3s):
"Three drills. One week. Your stroke will never be the same."

BODY (3-50s):
"Drill 1: The Pendulum Lock — place the board, practice 20 straight strokes focusing only on elbow lock."
[Overhead shot — board in frame]
"Drill 2: The Ghost Ball Path — use the marked lines to trace ideal cue ball path after contact."
[Close-up of board markings + ball path]
"Drill 3: The Follow-Through Hold — freeze your cue at the contact point for 2 seconds. Build the muscle memory."
[Slow-mo shot of drill]
"Do each drill 15 minutes a day. That's it."

CTA (50-60s):
"The board I'm using is linked in my bio. Under $50. Worth every cent."

─────────────────────────────────────────────────────────

SCRIPT 03 — "30-Day Transformation Story"
Duration: 60 seconds | Format: YouTube Shorts / Instagram Reel
─────────────────────────────────────────────────────────
HOOK (0-4s):
"I could barely control the cue ball 30 days ago. Here's what happened."

BODY (4-50s):
"Day 1: I had no idea my stroke was this inconsistent until I filmed myself."
[Shaky, off-path stroke footage]
"Day 7: The training board showed me exactly where my stroke was breaking down."
[Training session footage]
"Day 14: First time in 3 years I ran a full rack in practice."
[Reaction shot]
"Day 30: This is what consistency looks like."
[Clean, controlled cue ball movement — multiple shots]

CTA (50-60s):
"The only thing I changed was this board. Link in bio."

─────────────────────────────────────────────────────────

SCRIPT 04 — "Why You're Plateauing (And the Fix)"
Duration: 45 seconds | Format: TikTok
─────────────────────────────────────────────────────────
HOOK (0-3s):
"You're not getting better because you're practicing the wrong way."

BODY (3-37s):
"Playing more games doesn't fix your stroke — it just reinforces your bad habits.
Real improvement comes from isolated stroke training.
That means drilling the mechanics before you ever touch a cue ball in a real game.
The Billiard Stroke Training Board gives you a guided path — your stroke either follows it or it doesn't. No guessing."
[Demo: board on table — stroke follows guided path]

CTA (37-45s):
"Stop plateauing. Start training. Link in bio."

─────────────────────────────────────────────────────────

SCRIPT 05 — "The $49 That Beat 10 Lessons"
Duration: 30 seconds | Format: TikTok / Paid Ad
─────────────────────────────────────────────────────────
HOOK (0-3s):
"I spent $400 on lessons. Then I spent $49 on this and learned more."

BODY (3-22s):
"Lessons are great — but you can't practice with your instructor at 10pm on a Tuesday.
This board lets you self-correct your stroke anytime, anywhere.
It gives you the same feedback a coach would — just without the hourly rate."
[Comparison: lesson setting vs. home practice with board]

CTA (22-30s):
"Get the training board. Link in bio. Your stroke will thank you."
`.trim();

  return {
    output,
    usage: { inputTokens: 2100, outputTokens: 2450 },
  };
}

// -------------------------------------------------------------------
// Boss Agent — Review Room
// Conversion-focused content strategist for the US market
// Output: 100% Vietnamese | Mindset: US buyer psychology
// -------------------------------------------------------------------
export async function runBossAgent(claudeOutput: string): Promise<AgentResult> {
  await delay(3500); // Simulate API latency

  const date = new Date().toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const output = `
KẾ HOẠCH NỘI DUNG — TỐI ƯU CHUYỂN ĐỔI (US MARKET)
Sản phẩm: Billiard Stroke Training Board
Thị trường: Mỹ | Ngày: ${date}
Boss Agent — Chiến lược gia chuyển đổi
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


VIDEO 1 — "The #1 Mistake Beginners Make at the Table"

- Ý tưởng chính: Chỉ ra lỗi stroke phổ biến nhất mà người chơi mới không tự nhận ra
- Hook: "This is why your cue ball never goes where you want it."
- Góc đánh: Chẩn đoán lỗi — khiến người xem tự hỏi "mình có đang mắc lỗi này không?"
- Pain point: Người chơi luyện rất nhiều nhưng cue ball vẫn không vào vị trí mong muốn. Họ đổ lỗi cho kỹ năng chung, không biết vấn đề nằm ở stroke path
- Trigger tâm lý: Self-doubt loop — "Mình chơi lâu rồi mà vẫn sai cái này sao?" Đây là trigger mạnh nhất với người Mỹ vì họ ghét cảm giác bỏ công sức mà không có kết quả rõ ràng
- Điều chỉnh đề xuất:
  Mở đầu không nên nói "this is why" — quá giải thích. Đổi thành hành động trực quan: quay overhead shot cue ball đi sai hướng, chèn text "You're doing this wrong. Every single time." Để hình ảnh tạo tò mò trước, lời nói đến sau.
  Phần body cần bỏ câu "most beginners think it's about power" — người xem chưa đủ tin để nghe bạn phản bác niềm tin của họ ở giây thứ 5. Thay bằng: zoom vào elbow drift 2 inch, dùng slow-mo + vẽ line đỏ lên video để người xem THẤY lỗi bằng mắt.
  CTA "link in bio" quá chung. Đổi thành: "This board shows you exactly where your stroke breaks. Link in bio." — gắn chức năng sản phẩm vào CTA.
- Lý do video này có thể bán được: Người chơi billiard tại Mỹ rất hay tự luyện một mình. Họ không có ai chỉ ra lỗi. Video này đóng vai "người chỉ lỗi" — tạo ra khoảnh khắc nhận ra vấn đề. Khi người ta vừa nhận ra mình sai, nhu cầu sửa lỗi cao nhất. Sản phẩm xuất hiện đúng lúc đó.


VIDEO 2 — "3 Drills That Fix Your Stroke in One Week"

- Ý tưởng chính: Cho 3 bài tập cụ thể dùng training board, hứa hẹn kết quả trong 1 tuần
- Hook: "Three drills. One week. Your stroke will never be the same."
- Góc đánh: Tutorial có deadline — tạo cảm giác "chỉ cần 1 tuần là khác"
- Pain point: Người chơi không biết tập cái gì khi luyện một mình. Họ ra bàn, đánh vài ván, rồi về. Không có quy trình. Không có bài tập có cấu trúc
- Trigger tâm lý: Fear of wasted effort — người Mỹ sẵn sàng bỏ thời gian nếu biết chắc sẽ có kết quả. "One week" là commitment đủ nhỏ để họ thử, đủ cụ thể để họ tin
- Điều chỉnh đề xuất:
  Drill 1 "Pendulum Lock" — tên hay nhưng cần visual rõ hơn. Quay cận cảnh elbow lock position, dùng split-screen: bên trái không lock, bên phải lock. Cho thấy sự khác biệt trước khi giải thích.
  Drill 3 "Follow-Through Hold" — freeze 2 giây quá trừu tượng khi chỉ nghe. Cần quay slow-mo thực tế, đặt ruler hoặc marker trên board để người xem thấy cue tip dừng đúng vị trí.
  Bỏ câu "Do each drill 15 minutes a day. That's it." — nghe dễ quá, mất credibility. Đổi thành: "15 minutes a day. Not easy. But your stroke will know the difference by day 4." Thêm chút resistance để tăng tin cậy.
  CTA "Under $50. Worth every cent." — đừng nói giá ở đây. Video tutorial không phải chỗ nói giá. Đổi thành: "The board I'm using is in my bio. It's the only tool that gives you instant feedback on your stroke path."
- Lý do video này có thể bán được: Video tutorial có save rate cao nhất trên TikTok và YouTube Shorts. Người xem save lại để tập theo. Mỗi lần mở lại xem là một lần nhìn thấy sản phẩm. Bán hàng không xảy ra ở lần xem đầu — xảy ra ở lần xem thứ 3, thứ 4 khi họ thấy mình thực sự cần board để làm đúng drill.


VIDEO 3 — "30-Day Transformation Story"

- Ý tưởng chính: Câu chuyện biến đổi cá nhân sau 30 ngày dùng training board
- Hook: "I could barely control the cue ball 30 days ago. Here's what happened."
- Góc đánh: Social proof qua trải nghiệm cá nhân — before/after
- Pain point: Người chơi intermediate bị kẹt ở một mức. Họ biết mình chưa giỏi nhưng không biết cách vượt qua. Cảm giác "stuck" rất phổ biến ở thị trường Mỹ vì họ có rất nhiều lựa chọn nhưng không biết cái nào thật sự hiệu quả
- Trigger tâm lý: Vicarious achievement — người Mỹ phản ứng mạnh với transformation content. Họ muốn tin rằng nếu người khác làm được thì mình cũng làm được. Điều kiện: câu chuyện phải đủ thật
- Điều chỉnh đề xuất:
  Day 1 footage phải thật sự xấu. Không được "giả xấu". Nếu footage quá sạch, người xem biết ngay là dàn dựng. Dùng camera angle nghiêng, ánh sáng bar pool thật, không chỉnh màu.
  Day 14 "first time in 3 years I ran a full rack" — câu này mạnh. Giữ nguyên. Nhưng cần thêm reaction thật, không phải reaction diễn. Nếu không có reaction thật thì bỏ reaction shot, chỉ để text overlay.
  Day 30 cần so sánh trực tiếp với Day 1 bằng cùng một shot, cùng bàn, cùng góc camera. Đây là yếu tố quyết định credibility.
  CTA "The only thing I changed was this board" — câu tốt. Giữ nguyên. Đây là kiểu CTA "elimination" rất hiệu quả: loại bỏ mọi biến số khác, chỉ còn sản phẩm.
- Lý do video này có thể bán được: Transformation content có conversion rate cao nhất trên paid ads. Người xem không mua vì logic — họ mua vì muốn kết quả giống người trong video. Video này không bán sản phẩm, nó bán kết quả. Đó là lý do nó chuyển đổi mạnh.


VIDEO 4 — "Why You're Plateauing (And the Fix)"

- Ý tưởng chính: Giải thích vì sao chơi nhiều mà không tiến bộ
- Hook: "You're not getting better because you're practicing the wrong way."
- Góc đánh: Phá vỡ niềm tin sai — "chơi nhiều = giỏi hơn" là sai
- Pain point: Người chơi intermediate tại Mỹ bỏ 3-5 tiếng/tuần ở pool hall nhưng trình độ đứng yên. Họ không hiểu tại sao. Cái họ thiếu không phải thời gian — là phương pháp
- Trigger tâm lý: Cognitive dissonance — "Mình bỏ nhiều thời gian mà không tiến bộ. Vậy mình đang làm sai cái gì?" Khi người ta đối mặt với mâu thuẫn giữa nỗ lực và kết quả, họ rất sẵn sàng thử giải pháp mới
- Điều chỉnh đề xuất:
  Hook hiện tại quá trực diện. "You're practicing the wrong way" khiến người xem defensive ngay lập tức. Đổi thành: "The more you play, the worse your stroke gets. Here's why." — cùng ý nhưng gây shock hơn, khiến người xem muốn biết lý do thay vì phản kháng.
  Câu "Real improvement comes from isolated stroke training" quá giống sách giáo khoa. Đổi thành: "Your stroke has bad habits. Playing more games just makes those habits stronger. You need to break them first." — ngôn ngữ conversation, không phải lecture.
  Bỏ câu "your stroke either follows it or it doesn't. No guessing." — đây là feature description, không phải benefit. Đổi thành: "You'll see exactly where your stroke breaks down. Most guys are shocked at how far off they are." Thêm yếu tố curiosity.
  CTA "Stop plateauing. Start training." quá generic. Đổi thành: "If you've been stuck at the same level for months, this is probably why. Board is in my bio."
- Lý do video này có thể bán được: Video này nhắm vào người chơi đã bỏ tiền vào bàn, vào cue, vào phụ kiện — nhưng chưa bỏ tiền vào training. Đây là segment có purchasing power và willingness to spend. Họ chỉ cần một lý do hợp lý để mua thêm một món. Video này cho họ lý do đó.


VIDEO 5 — "The $49 That Beat 10 Lessons"

- Ý tưởng chính: So sánh chi phí training board vs. thuê coach
- Hook: "I spent $400 on lessons. Then I spent $49 on this and learned more."
- Góc đánh: Value comparison — ROI rõ ràng
- Pain point: Học phí coach billiard tại Mỹ từ $40-80/giờ. Người chơi biết mình cần hướng dẫn nhưng không muốn trả tiền liên tục. Họ muốn giải pháp một lần, dùng mãi
- Trigger tâm lý: Loss aversion + smart buyer identity — người Mỹ không muốn cảm thấy mình đã trả nhiều tiền cho thứ kém hiệu quả. Khi thấy ai đó tiết kiệm được tiền mà kết quả tốt hơn, họ muốn làm theo ngay
- Điều chỉnh đề xuất:
  Hook hiện tại rất mạnh. Giữ nguyên 100%. "$400 vs $49" là con số cụ thể, dễ nhớ, tạo contrast ngay lập tức.
  Câu "you can't practice with your instructor at 10pm on a Tuesday" — rất tốt. Đây là insight thực tế. Giữ nguyên. Nó nói đúng thói quen chơi pool của người Mỹ: chơi đêm, chơi cuối tuần, lúc rảnh.
  Bỏ câu "same feedback a coach would" — overclaim. Không ai tin board cho feedback giống coach. Đổi thành: "It shows you one thing a coach would — whether your stroke is straight or not. That one thing fixed 80% of my game." Specific hơn, tin được hơn.
  Video này nên dùng làm paid ad creative. Cấu trúc hook-problem-solution-CTA rất chuẩn cho Facebook/Instagram ads.
- Lý do video này có thể bán được: Đây là video duy nhất nói thẳng về giá. Nó reframe sản phẩm từ "chi phí" thành "tiết kiệm". Người xem không thấy mình đang mua $49 — họ thấy mình đang tiết kiệm $350. Đây là framing hiệu quả nhất cho sản phẩm dưới $100 tại thị trường Mỹ.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOP VIDEO NÊN QUAY TRƯỚC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Video 1 — "The #1 Mistake Beginners Make"
   Lý do: Video này tạo awareness mạnh nhất. Nó không bán — nó khiến người xem nhận ra mình có vấn đề. Trong funnel content, đây là video mở cửa. Không có nhận thức về vấn đề thì không có nhu cầu mua. Video này tạo nhu cầu. Quay trước, đăng trước, để nó làm việc thu hút audience mới.

2. Video 2 — "3 Drills That Fix Your Stroke in One Week"
   Lý do: Sau khi Video 1 tạo nhận thức, Video 2 cho giải pháp cụ thể. Tutorial content có save rate cao nhất, nghĩa là người xem quay lại xem nhiều lần. Mỗi lần xem lại là một lần tiếp xúc với sản phẩm. Video này không bán trực tiếp — nó tạo familiarity. Người ta mua từ thứ họ đã thấy nhiều lần.

3. Video 5 — "The $49 That Beat 10 Lessons"
   Lý do: Đây là video close. Sau khi audience đã biết vấn đề (Video 1) và thấy giải pháp hoạt động (Video 2), Video 5 xóa rào cản cuối cùng: giá. Nó reframe giá thành khoản tiết kiệm. Dùng video này làm retargeting ad cho những người đã xem Video 1 và 2 nhưng chưa mua.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHIẾN LƯỢC TỔNG THỂ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Insight chính về khách hàng:
Người chơi billiard tại Mỹ tự luyện nhiều hơn học với coach. Họ ra pool hall 2-4 lần/tuần, chơi với bạn, tự tập. Nhưng họ không có hệ thống feedback. Họ không biết stroke mình sai ở đâu. Họ đổ lỗi cho "hôm nay chơi không tốt" thay vì nhận ra vấn đề nằm ở cơ bản. Đây là blind spot lớn nhất — và là cơ hội bán hàng lớn nhất.

Sai lầm phổ biến:
Hầu hết content bán training tool tại Mỹ đều nói về feature: "board này giúp bạn thẳng stroke". Không ai quan tâm. Người mua không mua feature — họ mua khoảnh khắc nhận ra mình đang sai. Content phải tạo ra khoảnh khắc đó trước, sản phẩm chỉ là thứ xuất hiện sau khi nhu cầu đã được kích hoạt.

Cách nội dung này dẫn đến nhu cầu mua:
Chuỗi tâm lý: tò mò (hook gây shock) -> nhận ra bản thân đang mắc lỗi (visual proof) -> muốn sửa ngay (urgency từ "one week", "30 days") -> thấy công cụ cụ thể để sửa (sản phẩm) -> thấy giá hợp lý so với alternative (value comparison). Mỗi video trong kế hoạch này đảm nhận một bước trong chuỗi đó. Không video nào đứng một mình — chúng hoạt động như một hệ thống.

Gợi ý hướng scale tiếp:
- Sau khi 3 video đầu có data, lấy video có retention rate cao nhất làm template, sản xuất 5-10 biến thể cùng góc đánh
- Dùng comment section của Video 1 để tìm pain point mới. Người xem Mỹ rất hay chia sẻ vấn đề trong comment khi họ cảm thấy video "nói đúng" về họ. Mỗi comment là một ý tưởng content mới
- Khi organic reach ổn định, chạy paid ads với Video 5 làm primary creative, retarget audience đã xem Video 1-2
- Tạo series "Stroke Fix" đánh số (Part 1, 2, 3...) để tạo thói quen theo dõi. Series content giữ audience quay lại, giảm cost per acquisition theo thời gian

TRẠNG THÁI: SẴN SÀNG THỰC THI
`.trim();

  return {
    output,
    usage: { inputTokens: 2800, outputTokens: 4200 },
  };
}
