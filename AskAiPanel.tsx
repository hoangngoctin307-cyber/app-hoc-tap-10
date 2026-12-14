import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, BookOpen, Lightbulb, Settings, KeyRound, Loader2, Cpu, Cloud } from 'lucide-react';
import type { SubjectKey } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../subjects';
import SubjectIcon from './SubjectIcon';
import { getGeminiKey, setGeminiKey, askGemini, type ChatTurn } from '../utils/gemini';

interface Msg {
  role: 'user' | 'bot';
  text: string;
  refs?: string[];
  source?: 'local' | 'gemini';
}

interface KnowledgeEntry {
  keywords: string[];
  subject: SubjectKey;
  answer: string;
  refs: string[];
}

const KNOWLEDGE: KnowledgeEntry[] = [
  // Toán
  {
    keywords: ['mệnh đề', 'menh de', 'phủ định', 'phu dinh', 'kéo theo', 'keo theo', 'tương đương', 'tuong duong'],
    subject: 'toan',
    answer:
      'Mệnh đề là câu khẳng định xác định được đúng hoặc sai. Các phép toán quan trọng:\n• Phủ định: ¬P (P đúng thì ¬P sai)\n• Kéo theo: "P ⇒ Q" chỉ sai khi P đúng và Q sai\n• Tương đương: P ⇔ Q khi cả hai chiều cùng đúng\n\nMẹo: để nhanh, thử từng trường hợp P/Q đúng-sai để kiểm tra.',
    refs: ['Mệnh đề và Tập hợp'],
  },
  {
    keywords: ['tập hợp', 'tap hop', 'giao', 'hợp', 'hop', 'bù', 'bu', 'hiệu', 'hieu', 'phần tử', 'phan tu'],
    subject: 'toan',
    answer:
      'Các phép toán tập hợp:\n• Hợp A ∪ B: thuộc A HOẶC B\n• Giao A ∩ B: thuộc CẢ A và B\n• Hiệu A \\ B: thuộc A nhưng không thuộc B\n• Bù C_U A: trong U, không thuộc A\n\nCông thức đếm: **n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**',
    refs: ['Mệnh đề và Tập hợp'],
  },
  {
    keywords: ['hàm số bậc hai', 'ham so bac hai', 'parabol', 'đỉnh', 'dinh', 'vi-ét', 'viet', 'tam thức', 'tam thuc'],
    subject: 'toan',
    answer:
      'Hàm số bậc hai y = ax² + bx + c (a ≠ 0):\n• Δ = b² − 4ac\n• Đỉnh: I(−b/2a; −Δ/4a), trục đối xứng x = −b/2a\n• Δ > 0: 2 nghiệm; Δ = 0: nghiệm kép; Δ < 0: vô nghiệm\n• Vi-ét: x₁ + x₂ = −b/a, x₁·x₂ = c/a\n\nMẹo nhớ: "trong cùng dấu b, ngoài cùng dấu a" cho bài toán xét dấu.',
    refs: ['Hàm số bậc hai', 'Bất phương trình bậc hai'],
  },
  {
    keywords: ['hệ thức lượng', 'he thuc luong', 'côsin', 'cosin', 'cos', 'sin', 'diện tích tam giác', 'dien tich tam giac', 'heron'],
    subject: 'toan',
    answer:
      'Hệ thức lượng trong tam giác:\n• Định lí Côsin: a² = b² + c² − 2bc·cos A\n• Định lí Sin: a/sin A = 2R\n• Diện tích: S = ½ab·sin C = (abc)/(4R) = p·r\n• Heron: S = √[p(p−a)(p−b)(p−c)] với p = nửa chu vi',
    refs: ['Hệ thức lượng trong tam giác'],
  },
  {
    keywords: ['vectơ', 'vecto', 'vector', 'tích vô hướng', 'tich vo huong'],
    subject: 'toan',
    answer:
      'Vectơ cơ bản:\n• Quy tắc ba điểm: AB⃗ + BC⃗ = AC⃗\n• Quy tắc hình bình hành: AB⃗ + AD⃗ = AC⃗\n• Tích vô hướng: a⃗·b⃗ = |a⃗|·|b⃗|·cos(θ)\n• Vuông góc ⇔ a⃗·b⃗ = 0\n\nMẹo: trung điểm I của AB thì IA⃗ + IB⃗ = 0⃗.',
    refs: ['Vectơ'],
  },
  // Lí
  {
    keywords: ['gia tốc', 'gia toc', 'chuyển động biến đổi', 'chuyen dong bien doi'],
    subject: 'ly',
    answer:
      'Gia tốc a đặc trưng cho sự biến thiên nhanh/chậm của vận tốc:\n• Công thức: a = (v − v₀)/t (m/s²)\n• a cùng dấu v: nhanh dần; trái dấu: chậm dần\n\n4 công thức vàng (chuyển động thẳng đều):\n1. v = v₀ + at\n2. d = v₀t + ½at²\n3. v² − v₀² = 2ad\n4. v_tb = (v₀ + v)/2',
    refs: ['Bài 8: Chuyển động biến đổi. Gia tốc', 'Bài 9: Chuyển động thẳng biến đổi đều'],
  },
  {
    keywords: ['rơi tự do', 'roi tu do', 'rơi', 'roi', 'g'],
    subject: 'ly',
    answer:
      'Rơi tự do: v₀ = 0, chỉ chịu trọng lực, a = g ≈ 9,8 m/s² (thường lấy 10).\n• v = g·t\n• h = ½g·t²\n• t = √(2h/g)\n• v chạm đất = √(2gh)\n\nQuan trọng: mọi vật rơi như nhau, không phụ thuộc khối lượng (bỏ qua lực cản không khí).',
    refs: ['Bài 10: Sự rơi tự do'],
  },
  {
    keywords: ['quãng đường', 'quang duong', 'độ dịch chuyển', 'do dich chuyen', 'tốc độ', 'toc do', 'vận tốc', 'van toc'],
    subject: 'ly',
    answer:
      'Phân biệt:\n• Quãng đường (s): vô hướng, luôn dương, là độ dài quỹ đạo\n• Độ dịch chuyển (d⃗): vectơ từ vị trí đầu đến vị trí cuối; đi thẳng không đổi chiều thì d = s\n• Tốc độ: v_tb = s/t (vô hướng)\n• Vận tốc: v⃗_tb = d⃗/t (vectơ)\n• Cộng vận tốc: v⃗₁₃ = v⃗₁₂ + v⃗₂₃',
    refs: ['Bài 4: Độ dịch chuyển và quãng đường đi được', 'Bài 5: Tốc độ và vận tốc'],
  },
  {
    keywords: ['newton', 'lực', 'luc', 'ma sát', 'ma sat', 'động lực học', 'dong luc hoc'],
    subject: 'ly',
    answer:
      'Ba định luật Newton:\n• I: Không có lực (hoặc tổng lực = 0) ⇒ giữ nguyên trạng thái\n• II: F = m·a\n• III: F_AB = −F_BA (lực và phản lực)\n\nMa sát trượt: F_ms = μ·N (μ là hệ số ma sát, N là lực áp). Trọng lượng P = m·g.',
    refs: ['Động lực học chất điểm'],
  },
  {
    keywords: ['cân bằng', 'can bang', 'mômen', 'momen', 'đòn bẩy', 'don bay'],
    subject: 'ly',
    answer:
      'Mômen lực: M = F·d (d là cánh tay đòn, đơn vị N·m).\n\nĐiều kiện cân bằng vật rắn:\n• ΣF = 0 (không tịnh tiến)\n• ΣM = 0 (không quay) — tổng mômen ngược kim đồng hồ = tổng mômen theo kim đồng hồ\n\nDạng cân bằng: bền (lắc treo), không bền (bút đứng), trung hòa (quả cầu).',
    refs: ['Cân bằng và mômen lực'],
  },
  // Hóa
  {
    keywords: ['nguyên tử', 'nguyen tu', 'proton', 'neutron', 'electron', 'số hiệu', 'so hieu', 'số khối', 'so khoi', 'cấu hình', 'cau hinh'],
    subject: 'hoa',
    answer:
      'Cấu tạo nguyên tử:\n• Hạt nhân: proton (+1) và neutron (0)\n• Vỏ: electron (−1)\n• Z = số proton = số electron; A = Z + N\n• Lớp thứ n chứa tối đa 2n² e⁻ (K:2, L:8, M:18)\n\nViết cấu hình: điền lần lượt 1s → 2s → 2p → 3s → 3p → 4s → 3d...',
    refs: ['Cấu tạo nguyên tử'],
  },
  {
    keywords: ['bảng tuần hoàn', 'bang tuan hoan', 'chu kì', 'chu ki', 'nhóm', 'nhom', 'kim loại', 'kim loai', 'phi kim', 'phi kim loại'],
    subject: 'hoa',
    answer:
      'Bảng tuần hoàn (hiện đại, theo Z tăng dần):\n• 7 chu kì (hàng ngang) — chu kì n có n lớp electron\n• 18 nhóm (cột dọc) — nhóm A: e lớp ngoài = số thứ tự nhóm\n\nQuy luật:\n• Trong chu kì (trái→phải): bán kính giảm, kim loại giảm, phi kim tăng\n• Trong nhóm (trên→dưới): bán kính tăng, kim loại tăng',
    refs: ['Bảng tuần hoàn các nguyên tố hóa học'],
  },
  {
    keywords: ['liên kết', 'lien ket', 'ion', 'cộng hóa trị', 'cong hoa tri', 'kim loại liên kết', 'octet', 'bát nhóm', 'bat nhom'],
    subject: 'hoa',
    answer:
      'Ba loại liên kết chính:\n• Ion: kim loại nhường e cho phi kim (NaCl, MgO). Nóng chảy cao, dẫn điện khi tan\n• Cộng hóa trị: phi kim dùng chung e (H₂ không cực; HCl, H₂O có cực). Nóng chảy thấp\n• Kim loại: cation + "khí electron". Dẫn điện, ánh kim, dẻo\n\nMẹo: kim loại + phi kim ⇒ ion; phi kim + phi kim ⇒ cộng hóa trị.',
    refs: ['Liên kết hóa học'],
  },
  // Văn
  {
    keywords: ['thần thoại', 'than thoai', 'thần trụ trời', 'than tru troi', 'nữ thần mặt trời', 'nu than mat troi'],
    subject: 'van',
    answer:
      'Thần thoại: truyện dân gian kể về các vị thần, lí giải nguồn gốc vũ trụ bằng trí tưởng tượng kì vĩ.\n\nĐặc trưng:\n• Nhân vật: thần linh/anh hùng thân thần, sức mạnh phi thường\n• Nội dung: giải thích tự nhiên (trời đất, mặt trời, hồ nước...)\n• Thể hiện khát vọng chinh phục tự nhiên\n\nTác phẩm: Thần Trụ Trời (lí giải bầu trời vòm, hồ Ba Bể), Nữ thần Mặt Trời.',
    refs: ['Thần thoại'],
  },
  {
    keywords: ['sử thi', 'su thi', 'đăm săn', 'dam san', 'mtao mxây', 'mtao mxay'],
    subject: 'van',
    answer:
      'Sử thi: thơ kể chuyện quy mô lớn, ca ngợi anh hùng cộng đồng.\n\nĐặc trưng:\n• Cốt truyện nhiều nhiệm kì, sự kiện trọng đại của cộng đồng\n• Nhân vật: anh hùng lí tưởng, tầm vóc kì vĩ\n• Ngôn ngữ trang trọng, nghệ thuật phóng đại, điệp\n\n"Đăm Săn" (Ê-đê): chiến thắng Mtao Mxây bảo vệ làng buôn — hình ảnh "đất rung lên từ mặt đến đáy" thể hiện sức mạnh cộng đồng.',
    refs: ['Sử thi'],
  },
  {
    keywords: ['cổ tích', 'co tich', 'thạch sanh', 'thach sanh', 'tấm cám', 'tam cam', 'kì ảo', 'ki ao'],
    subject: 'van',
    answer:
      'Cổ tích: truyện dân gian có yếu tố kì ảo, thể hiện ước mơ công lí.\n\nKết cấu: bất hạnh/thử thách → yếu tố kì ảo giúp đỡ → công lí thắng thế.\n\n• Thạch Sanh: trừ đại bàng, chằn tinh — cây đàn và cây cung là vật kì ảo đại diện tài năng cộng đồng\n• Tấm Cám: "ở hiền gặp lành" — phản ánh ước mơ vượt nghèo, đấu tranh sinh tồn',
    refs: ['Cổ tích'],
  },
  // Anh
  {
    keywords: ['hiện tại', 'hien tai', 'present simple', 'present continuous', 'thì', 'thi'],
    subject: 'anh',
    answer:
      'Phân biệt các thì hiện tại:\n• Present Simple (S + V-s/es): thói quen, sự thật. Dấu hiệu: always, usually, every day\n• Present Continuous (S + am/is/are + V-ing): đang diễn ra lúc nói. Dấu hiệu: now, at the moment, Look!, Listen!\n\nMẹo: động từ trạng thái (like, know, understand) thường KHÔNG dùng thì tiếp diễn.',
    refs: ['Unit 1: Family Life'],
  },
  {
    keywords: ['quá khứ', 'qua khu', 'past simple', 'past continuous', 'when', 'while'],
    subject: 'anh',
    answer:
      'Phân biệt các thì quá khứ:\n• Past Simple (S + V2/ed): hành động chấm dứt trong quá khứ. Dấu hiệu: yesterday, last week, ago\n• Past Continuous (S + was/were + V-ing): đang diễn ra tại thời điểm trong quá khứ\n\nKết hợp: While + Past Continuous, Past Simple — hành động đang diễn ra thì hành động khác xen vào.',
    refs: ['Unit 4: For a Better Community'],
  },
  {
    keywords: ['bị động', 'bi dong', 'passive'],
    subject: 'anh',
    answer:
      'Câu bị động (Passive Voice): S + be + V3/ed (+ by O)\n\nVí dụ:\n• Hiện tại: Rice is grown in Vietnam.\n• Quá khứ: The house was built in 2020.\n• Tương lai: The book will be published next month.\n\nMẹo: động từ chính ở câu bị động luôn ở dạng V3/ed (past participle).',
    refs: ['Unit 2: Humans and the Environment'],
  },
  {
    keywords: ['infinitive', 'nguyên mẫu', 'nguyen mau', 'to v', 'bare'],
    subject: 'anh',
    answer:
      'Hai dạng động từ nguyên mẫu:\n• To-infinitive (to + V): sau decide, plan, hope, want, promise, agree...\n• Bare infinitive (V không to): sau động từ khuyết thiếu (can, will, should) và cấu trúc make/let/hear/see + O + V\n\nVí dụ: "I decided to study" / "She made me cry".',
    refs: ['Unit 3: Music'],
  },
  // Sinh
  {
    keywords: ['cấp độ tổ chức', 'cap do to chuc', 'quần thể', 'quan the', 'quần xã', 'quan xa', 'sinh quyển', 'sinh quyen'],
    subject: 'sinh',
    answer:
      'Các cấp độ tổ chức sống (nhỏ → lớn):\nPhân tử → Bào quan → Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể → Quần thể → Quần xã – Hệ sinh thái → Sinh quyển\n\n4 cấp độ cơ bản: Tế bào, Cơ thể, Quần thể, Quần xã – Hệ sinh thái.\nMỗi cấp có "đặc tính nổi trội" — cấp cao có tính chất mới không có ở cấp thấp.',
    refs: ['Các cấp độ tổ chức của thế giới sống'],
  },
  {
    keywords: ['carbohydrate', 'lipid', 'protein', 'nucleic', 'dna', 'rna', 'đại phân tử', 'dai phan tu', 'tế bào', 'te bao', 'enzim', 'enzym'],
    subject: 'sinh',
    answer:
      '4 đại phân tử sinh học:\n• Carbohydrate: đơn phân glucose — cung cấp năng lượng\n• Lipid: mỡ, photpholipit (màng), stêrôit — kị nước\n• Protein: đơn phân axit amin — enzim, vận chuyển, bảo vệ\n• Nucleic acid (DNA/RNA): đơn phân nuclêôtit — lưu giữ và truyền đạt thông tin di truyền\n\nTế bào nhân sơ: không có màng nhân, chỉ có ribôxôm. Nhân thực: có màng nhân, ti thể, lục lạp (thực vật)...',
    refs: ['Thành phần hóa học của tế bào', 'Cấu trúc tế bào nhân sơ và tế bào nhân thực'],
  },
];

const SUGGESTIONS = [
  'Định lí Vi-ét là gì?',
  'Công thức rơi tự do?',
  'Sử thi Đăm Săn kể gì?',
  'Phân biệt Present Simple và Continuous',
  'Cách tính diện tích tam giác?',
  'Bào quan nào tạo ATP?',
];

const FALLBACK_TOPICS =
  'Mình chưa tìm được kiến thức phù hợp cho câu này. Bạn thử hỏi theo các chủ đề sau nhé:\n• Toán: mệnh đề, tập hợp, hàm bậc hai, vectơ\n• Lí: gia tốc, rơi tự do, định luật Newton, mômen\n• Hóa: nguyên tử, bảng tuần hoàn, liên kết\n• Văn: thần thoại, sử thi, cổ tích\n• Anh: các thì, bị động, infinitive\n• Sinh: cấp độ tổ chức, đại phân tử, tế bào';

function findAnswer(query: string): KnowledgeEntry | null {
  const q = query.toLowerCase();
  let best: { entry: KnowledgeEntry; score: number } | null = null;
  for (const entry of KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += kw.length;
    }
    if (score > 0 && (!best || score > best.score)) best = { entry, score };
  }
  return best?.entry ?? null;
}

export default function AskAiPanel() {
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: 'bot',
      text: 'Chào bạn! Mình là trợ lý học tập của bạn. Hỏi mình về kiến thức lớp 10 (Toán, Lí, Hóa, Văn, Anh, Sinh) nhé — ví dụ: "Định lí Côsin là gì?" hoặc "Giải thích rơi tự do".',
      source: 'local',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [keyInput, setKeyInput] = useState('');
  const [hasKey, setHasKey] = useState(() => getGeminiKey() !== '');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [msgs, loading]);

  const saveKey = () => {
    setGeminiKey(keyInput);
    setHasKey(getGeminiKey() !== '');
    setKeyInput('');
    setShowSettings(false);
    setMsgs((m) => [
      ...m,
      {
        role: 'bot',
        source: 'local',
        text: hasKeyNow()
          ? 'Đã lưu khóa AI! Từ giờ mình sẽ trả lời mọi câu hỏi bằng AI thật — kể cả chủ đề ngoài sách giáo khoa. Thử hỏi thử nhé!'
          : 'Đã xóa khóa AI. Mình quay lại dùng kho kiến thức lớp 10 có sẵn trong app.',
      },
    ]);
  };

  const hasKeyNow = () => getGeminiKey() !== '';

  const ask = async (text: string) => {
    const q = text.trim();
    if (!q || loading) return;
    setInput('');
    const history: ChatTurn[] = msgs
      .filter((m) => m !== msgs[0]) // skip greeting
      .map((m) => ({ role: m.role, text: m.text }));
    setMsgs((m) => [...m, { role: 'user', text: q }]);
    setLoading(true);

    if (getGeminiKey()) {
      try {
        const reply = await askGemini(q, history);
        setMsgs((m) => [...m, { role: 'bot', text: reply, source: 'gemini' }]);
        setLoading(false);
        return;
      } catch (err) {
        const reason = err instanceof Error ? err.message : 'api-error';
        if (reason === 'bad-key') {
          setMsgs((m) => [
            ...m,
            {
              role: 'bot',
              source: 'local',
              text: 'Khóa AI không hợp lệ hoặc đã hết hạn. Bạn kiểm tra lại khóa trong mục Cài đặt (biểu tượng bánh răng) nhé. Tạm thời mình trả lời bằng kho kiến thức trong app:',
            },
          ]);
          // fall through to local lookup below
        } else if (reason === 'rate-limit') {
          setMsgs((m) => [
            ...m,
            {
              role: 'bot',
              source: 'local',
              text: 'AI đang quá tải hoặc bạn hỏi nhanh quá (vượt giới hạn miễn phí). Chờ một chút rồi hỏi lại nhé!',
            },
          ]);
          setLoading(false);
          return;
        } else {
          setMsgs((m) => [
            ...m,
            {
              role: 'bot',
              source: 'local',
              text: 'Không kết nối được AI (mạng hoặc máy chủ gặp sự cố). Tạm thời mình trả lời bằng kho kiến thức trong app:',
            },
          ]);
          // fall through to local lookup below
        }
      }
    }

    // Local knowledge-base fallback
    const entry = findAnswer(q);
    setTimeout(() => {
      setMsgs((m) => [
        ...m,
        entry
          ? { role: 'bot', text: entry.answer, refs: entry.refs, source: 'local' }
          : { role: 'bot', text: FALLBACK_TOPICS, source: 'local' },
      ]);
      setLoading(false);
    }, 450);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Bot size={22} className="text-violet-500" /> Hỏi AI
          </h1>
          <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1.5">
            {hasKey ? (
              <>
                <Cloud size={13} className="text-emerald-500" /> Đang dùng AI thật (Gemini) — hỏi được mọi chủ đề
              </>
            ) : (
              <>
                <Cpu size={13} className="text-slate-400" /> Kho kiến thức lớp 10 offline —{' '}
                <button onClick={() => setShowSettings(true)} className="underline hover:text-violet-600">
                  bật AI thật
                </button>
              </>
            )}
          </p>
        </div>
        <button
          onClick={() => setShowSettings((v) => !v)}
          className="btn-ghost shrink-0"
          aria-label="Cài đặt AI"
        >
          <Settings size={17} />
        </button>
      </div>

      {/* Settings panel */}
      {showSettings && (
        <div className="card p-4 sm:p-5 bg-gradient-to-br from-white to-violet-50/60 border border-violet-200">
          <div className="flex items-center gap-2 mb-2">
            <KeyRound size={16} className="text-violet-600" />
            <h2 className="font-semibold text-slate-900 text-sm">Kết nối AI thật (Google Gemini)</h2>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            Lấy khóa API miễn phí tại{' '}
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-600 underline font-medium"
            >
              aistudio.google.com/apikey
            </a>{' '}
            (đăng nhập Google, bấm "Create API key", sao chép). Dán vào đây để hỏi AI mọi chủ đề, giống ChatGPT.
            Khóa chỉ lưu trên máy bạn.
          </p>
          <div className="flex gap-2">
            <input
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveKey()}
              type="password"
              placeholder="Dán khóa API vào đây..."
              className="input-field"
              autoFocus
            />
            <button onClick={saveKey} className="btn-primary shrink-0" disabled={!keyInput.trim() && hasKey}>
              {keyInput.trim() ? 'Lưu' : 'Xóa khóa'}
            </button>
          </div>
        </div>
      )}

      {/* Suggestion chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => ask(s)}
            disabled={loading}
            className="chip shrink-0 bg-violet-50 text-violet-700 hover:bg-violet-100 transition disabled:opacity-50"
          >
            <Sparkles size={11} /> {s}
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div className="card p-4 sm:p-5 min-h-[420px] flex flex-col">
        <div className="flex-1 space-y-3 overflow-y-auto mb-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : ''}`}>
              {m.role === 'bot' && (
                <span
                  className={`grid place-items-center w-8 h-8 rounded-xl shrink-0 mt-0.5 ${
                    m.source === 'gemini' ? 'bg-emerald-100 text-emerald-600' : 'bg-violet-100 text-violet-600'
                  }`}
                >
                  {m.source === 'gemini' ? <Cloud size={16} /> : <Bot size={16} />}
                </span>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-sm'
                    : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-bl-sm'
                }`}
              >
                {m.text}
                {m.refs && m.refs.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-200 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <BookOpen size={11} /> Xem thêm:
                    </span>
                    {m.refs.map((r) => (
                      <span key={r} className="chip bg-indigo-50 text-indigo-700 text-[10px]">{r}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-2.5">
              <span className="grid place-items-center w-8 h-8 rounded-xl bg-violet-100 text-violet-600 shrink-0">
                <Loader2 size={16} className="animate-spin" />
              </span>
              <div className="rounded-2xl rounded-bl-sm px-4 py-3 text-sm bg-slate-50 text-slate-400 border border-slate-200">
                Đang suy nghĩ...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && ask(input)}
            placeholder={hasKey ? 'Hỏi AI bất cứ điều gì...' : 'Nhập câu hỏi của bạn...'}
            className="input-field"
            disabled={loading}
          />
          <button onClick={() => ask(input)} className="btn-primary shrink-0" disabled={!input.trim() || loading}>
            <Send size={18} />
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2 text-xs text-slate-400 px-1">
        <Lightbulb size={13} className="shrink-0 mt-0.5" />
        <p>
          {hasKey
            ? 'Mọi câu hỏi được gửi đến Google Gemini. Nhớ kiểm tra lại thông tin quan trọng trước khi dùng để làm bài nhé.'
            : 'Chưa bật AI thật: trợ lý trả lời từ kho kiến thức lớp 10 có sẵn. Bấm biểu tượng bánh răng để kết nối Gemini miễn phí.'}
        </p>
      </div>
    </div>
  );
}
