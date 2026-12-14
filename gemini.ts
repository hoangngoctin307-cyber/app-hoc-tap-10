const KEY_STORAGE = 'ht10_gemini_key';
const MODEL = 'gemini-2.0-flash';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

export function getGeminiKey(): string {
  return localStorage.getItem(KEY_STORAGE) ?? '';
}

export function setGeminiKey(key: string) {
  if (key.trim()) localStorage.setItem(KEY_STORAGE, key.trim());
  else localStorage.removeItem(KEY_STORAGE);
}

export interface ChatTurn {
  role: 'user' | 'bot';
  text: string;
}

const SYSTEM_PROMPT =
  'Bạn là trợ lý học tập thân thiện cho học sinh lớp 10 Việt Nam. ' +
  'Trả lời NGẮN GỌN, rõ ràng, bằng tiếng Việt, tập trung vào kiến thức chương trình lớp 10 ' +
  '(Toán, Ngữ văn, Tiếng Anh, Vật lí, Hóa học, Sinh học) nhưng vẫn trả lời được các chủ đề khác. ' +
  'Khi phù hợp hãy nêu công thức, ví dụ minh họa và mẹo nhớ. Không dùng markdown phức tạp, ' +
  'chỉ xuống dòng và gạch đầu dòng đơn giản.';

/** Calls Google Gemini. Returns reply text; throws on error (bad key, network...). */
export async function askGemini(question: string, history: ChatTurn[]): Promise<string> {
  const key = getGeminiKey();
  if (!key) throw new Error('missing-key');

  const contents = [
    ...history.slice(-8).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: question }] },
  ];

  const res = await fetch(`${ENDPOINT}?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: { temperature: 0.6, maxOutputTokens: 800 },
    }),
  });

  if (!res.ok) {
    if (res.status === 400 || res.status === 403) throw new Error('bad-key');
    if (res.status === 429) throw new Error('rate-limit');
    throw new Error('api-error');
  }

  const data = await res.json();
  const text: string | undefined =
    data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') || undefined;
  if (!text) throw new Error('empty-response');
  return text;
}
