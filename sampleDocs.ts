import type { DocItem } from '../types';

export function mergeBuiltinDocs(saved: DocItem[]): DocItem[] {
  const keptUserDocs = saved.filter((d) => !d.builtin);
  return [...SAMPLE_DOCS, ...keptUserDocs];
}

export const SAMPLE_DOCS: DocItem[] = [
  {
    id: 'd-toan-1',
    title: 'Mệnh đề và Tập hợp',
    subject: 'toan',
    note: 'Ôn các khái niệm mệnh đề, mệnh đề kéo theo, các phép toán tập hợp (giao, hợp, hiệu, bù).',
    createdAt: Date.now() - 100000,
    builtin: true,
    content: `## 1. Mệnh đề
Mệnh đề là một câu khẳng định mà ta có thể xác định được đúng hoặc sai, nhưng không thể vừa đúng vừa sai.
- Mệnh đề phủ định của P kí hiệu ¬P.
- Mệnh đề kéo theo "Nếu P thì Q" (P ⇒ Q): chỉ sai khi P đúng và Q sai.
- Mệnh đề tương đương: P ⇔ Q khi P ⇒ Q và Q ⇒ P cùng đúng.

## 2. Các phép toán trên tập hợp
- Hợp: A ∪ B = {x | x ∈ A hoặc x ∈ B}
- Giao: A ∩ B = {x | x ∈ A và x ∈ B}
- Hiệu: A \\ B = {x | x ∈ A và x ∉ B}
- Bù: C_U A = {x ∈ U | x ∉ A} (với A ⊂ U)

## 3. Công thức đếm phần tử
**n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**

## 4. Ví dụ minh họa
Lớp 10A có 30 học sinh, trong đó 18 em thích Toán, 15 em thích Văn, 7 em thích cả hai môn. Hỏi có bao nhiêu em không thích môn nào?
**Lời giải:**
- n(A ∪ B) = 18 + 15 − 7 = 26 em.
- Số em không thích môn nào: 30 − 26 = **4 em**.`,
  },
  {
    id: 'd-toan-2',
    title: 'Hàm số bậc hai',
    subject: 'toan',
    note: 'Đồ thị parabol, đỉnh, trục đối xứng, dấu tam thức bậc hai.',
    createdAt: Date.now() - 99000,
    builtin: true,
    content: `## 1. Định nghĩa & Đồ thị parabol
Hàm số bậc hai có dạng **y = ax² + bx + c (a ≠ 0)**.
- Tọa độ đỉnh: **I(−b/2a ; −Δ/4a)** với **Δ = b² − 4ac**.
- Trục đối xứng: x = −b/2a.
- a > 0: bề lõm hướng lên, đạt giá trị nhỏ nhất y_min = −Δ/4a tại x = −b/2a.
- a < 0: bề lõm hướng xuống, đạt giá trị lớn nhất y_max = −Δ/4a tại x = −b/2a.

## 2. Định lí Vi-ét (khi Δ ≥ 0)
**x₁ + x₂ = −b/a  và  x₁ · x₂ = c/a**

## 3. Ví dụ minh họa
Tìm đỉnh parabol và giá trị nhỏ nhất của hàm số y = x² − 4x + 3.
**Lời giải:**
- Δ = (−4)² − 4·1·3 = 4.
- Tọa độ đỉnh: x = 4/2 = 2, y = −4/4 = −1 ⇒ **I(2; −1)** và **y_min = −1**.`,
  },
  {
    id: 'd-toan-3',
    title: 'Bất phương trình bậc hai',
    subject: 'toan',
    note: 'Bảng xét dấu tam thức bậc hai, giải bất phương trình bằng đồ thị.',
    createdAt: Date.now() - 98000,
    builtin: true,
    content: `## 1. Quy tắc xét dấu tam thức f(x) = ax² + bx + c (a ≠ 0)
- **Δ < 0:** f(x) luôn cùng dấu với a với mọi x ∈ ℝ.
- **Δ = 0:** f(x) cùng dấu với a với mọi x ≠ −b/2a.
- **Δ > 0 (hai nghiệm x₁ < x₂):** "Trong trái, ngoài cùng" (trong khoảng (x₁; x₂) trái dấu với a, ngoài khoảng cùng dấu với a).

## 2. Ví dụ minh họa
Giải bất phương trình x² − 5x + 6 < 0.
**Lời giải:**
- Tam thức x² − 5x + 6 có a = 1 > 0 và hai nghiệm x₁ = 2, x₂ = 3.
- Áp dụng quy tắc "trong trái, ngoài cùng", f(x) < 0 khi 2 < x < 3.
- Tập nghiệm: **S = (2; 3)**.`,
  },
  {
    id: 'd-toan-4',
    title: 'Hệ thức lượng trong tam giác',
    subject: 'toan',
    note: 'Định lí côsin, định lí sin, các công thức tính diện tích tam giác và giải tam giác.',
    createdAt: Date.now() - 97500,
    builtin: true,
    content: `## 1. Định lí Côsin
Trong tam giác ABC với BC = a, CA = b, AB = c:
- **a² = b² + c² − 2bc · cos A**
- **b² = a² + c² − 2ac · cos B**
- **c² = a² + b² − 2ab · cos C**
Hệ quả tính góc: **cos A = (b² + c² − a²) / (2bc)**

## 2. Định lí Sin
**a / sin A = b / sin B = c / sin C = 2R** (R là bán kính đường tròn ngoại tiếp).

## 3. Các công thức tính diện tích tam giác
- **S = ½ a·h_a = ½ b·h_b = ½ c·h_c**
- **S = ½ ab·sin C = ½ bc·sin A = ½ ac·sin B**
- **S = (abc) / (4R)**
- **S = p · r** (p = (a + b + c)/2 là nửa chu vi, r là bán kính đường tròn nội tiếp)
- Công thức Heron: **S = √[p(p − a)(p − b)(p − c)]**

## 4. Ví dụ minh họa
Cho tam giác ABC có b = 8, c = 5 và góc A = 60°. Tính cạnh a và diện tích S.
**Lời giải:**
- Theo định lí côsin: a² = 8² + 5² − 2·8·5·cos 60° = 64 + 25 − 40 = 49 ⇒ **a = 7**.
- Diện tích tam giác: S = ½·8·5·sin 60° = 20 · (√3/2) = **10√3**.`,
  },
  {
    id: 'd-toan-5',
    title: 'Vectơ',
    subject: 'toan',
    note: 'Khái niệm vectơ, tổng hiệu hai vectơ, tích vectơ với một số, tích vô hướng.',
    createdAt: Date.now() - 97200,
    builtin: true,
    content: `## 1. Khái niệm cơ bản
- Vectơ là một đoạn thẳng có hướng (có điểm đầu và điểm cuối).
- Hai vectơ cùng phương: giá của chúng song song hoặc trùng nhau.
- Hai vectơ bằng nhau: cùng hướng và cùng độ dài (**|a⃗| = |b⃗|**).

## 2. Tổng và hiệu hai vectơ
- Quy tắc ba điểm: Với ba điểm A, B, C bất kì: **AB⃗ + BC⃗ = AC⃗**
- Quy tắc hình bình hành: Với hình bình hành ABCD: **AB⃗ + AD⃗ = AC⃗**
- Quy tắc hiệu: **OB⃗ − OA⃗ = AB⃗**
- Trung điểm I của AB: **IA⃗ + IB⃗ = 0⃗** ; Trọng tâm G của ΔABC: **GA⃗ + GB⃗ + GC⃗ = 0⃗**.

## 3. Tích của một số với một vectơ & Tích vô hướng
- Vectơ **k·a⃗** cùng hướng với a⃗ nếu k > 0, ngược hướng nếu k < 0, độ dài |k|·|a⃗|.
- Tích vô hướng: **a⃗ · b⃗ = |a⃗| · |b⃗| · cos(a⃗, b⃗)**.
- Hai vectơ vuông góc: **a⃗ ⊥ b⃗ ⇔ a⃗ · b⃗ = 0**.

## 4. Ví dụ minh họa
Cho tam giác đều ABC cạnh a. Tính độ dài tổng hai vectơ |AB⃗ + AC⃗| và tích vô hướng AB⃗ · AC⃗.
**Lời giải:**
- Gọi M là trung điểm BC, ta có AB⃗ + AC⃗ = 2AM⃗. Đường cao AM = a√3/2 ⇒ |AB⃗ + AC⃗| = 2·(a√3/2) = **a√3**.
- Tích vô hướng: AB⃗ · AC⃗ = a · a · cos 60° = **a²/2**.`,
  },
  {
    id: 'd-van-1',
    title: 'Thần thoại',
    subject: 'van',
    note: 'Đặc trưng thể loại thần thoại, phân tích Thần Trụ Trời, Nữ thần Mặt Trời.',
    createdAt: Date.now() - 97000,
    builtin: true,
    content: `## 1. Khái niệm
Thần thoại là loại truyện dân gian kể về các vị thần và các hiện tượng tự nhiên, xã hội, được người cổ đại lí giải bằng trí tưởng tượng kì vĩ vào thời kì mà khoa học chưa phát triển. Thần thoại ra đời từ nhu cầu hiểu và giải thích thế giới xung quanh (trời đất, sông núi, mưa gió, mặt trời...) của con người thời cổ đại.

## 2. Đặc trưng thể loại
- **Nhân vật:** thường là thần linh hoặc người anh hùng thân thần, có tầm vóc kì vĩ, sức mạnh phi thường.
- **Cốt truyện:** đơn giản, thường kể về công việc sáng tạo thế giới hoặc lí giải nguồn gốc sự vật, hiện tượng.
- **Không gian và thời gian:** phiếm chỉ, mang tính vũ trụ nguyên sơ ("thời Bình Định vương", "ngày xửa ngày xưa"...).
- **Giá trị nội dung:** thể hiện nhận thức, cách lí giải thế giới và khát vọng chinh phục tự nhiên của người cổ đại.

## 3. Tác phẩm tiêu biểu trong SGK
- **Thần Trụ Trời**: kể về thần Trụ Trời nâng bầu trời cao, tạo nên hình dạng bầu trời vòm và hồ Ba Bể ngày nay. Thể hiện trí tưởng tượng kì vĩ và cách giải thích nguồn gốc vũ trụ.
- **Nữ thần Mặt Trời**: cô con gái vua Hùng đi tìm ánh sáng, biến thành Mặt Trời. Thể hiện khát vọng về ánh sáng và chiến thắng bóng tối.

## 4. Ví dụ minh họa (phân tích chi tiết)
Đề bài: Phân tích chi tiết "Thần Trụ Trời mỗi lần vẫy tay là bầu trời lại nâng lên một tầng" có ý nghĩa gì?
**Lời giải phân tích:**
- Đây là chi tiết dùng nghệ thuật **cường điệu** (phóng đại) — một thủ pháp đặc trưng của thần thoại.
- Chi tiết này **lí giải** hiện tượng tự nhiên: tại sao bầu trời có hình vòm cao rộng trên đầu chúng ta.
- Đồng thời, nó thể hiện **sức mạnh phi thường** của thần — hình tượng nhân hóa của khát vọng chinh phục bầu trời.
- Kết luận: chi tiết vừa mang tính "giải thích tự nhiên", vừa thể hiện vẻ đẹp trí tưởng tượng của người Việt cổ.`,
  },
  {
    id: 'd-van-2',
    title: 'Sử thi',
    subject: 'van',
    note: 'Đặc trưng sử thi, Đăm Săn – bài học về người anh hùng cộng đồng.',
    createdAt: Date.now() - 96000,
    builtin: true,
    content: `## 1. Khái niệm
Sử thi là những tác phẩm thơ kể chuyện có quy mô to lớn, khắc họa những hình tượng nghệ sĩ kì vĩ về nhân vật anh hùng gắn với những sự kiện trọng đại của cộng đồng (chiến tranh, dựng làng, chống thiên tai...) trong thời kì cổ đại.

## 2. Đặc trưng thể loại
- **Cốt truyện:** thường bắt đầu bằng những khó khăn của cộng đồng (mất mùa, chiến tranh, người anh hùng bị sỉ nhục...), sau đó là các nhiệm kì của anh hùng để cứu cộng đồng.
- **Nhân vật:** người anh hùng lí tưởng của cộng đồng, có tầm vóc và sức mạnh phi thường, gắn bó máu thịt với làng bản. Nhân vật đại diện cho sức mạnh và lí tưởng của cả cộng đồng, không cá nhân hóa.
- **Ngôn ngữ:** tráng lệ, trang trọng, giàu chất trữ tình; nghệ thuật điệp, so sánh, cường điệu, phóng đại.
- **Kết cấu:** nhiều nhiệm kì (lần lần thêm thắt), quy mô câu chuyện rộng lớn.

## 3. Sử thi "Đăm Săn" (Ê-đê)
- **Nguồn gốc:** sử thi dân gian của người Ê-đê (Tây Nguyên), được kể bằng thơ và lời nói vần điệu.
- **Đoạn trích "Chiến thắng Mtao Mxây":** kể về cuộc chiến giữa Đăm Săn và Mtao Mxây (chúa tể bộ tộc Mtao) tranh H'Bhi Năm và bảo vệ làng buôn.
- **Hình tượng Đăm Săn:** người anh hùng có sức mạnh phi thường, trọng danh dự, thủy chung, sẵn sàng hy sinh vì cộng đồng. Vẻ đẹp của Đăm Săn chính là vẻ đẹp lí tưởng của cả buôn làng.
- **Nghệ thuật:** tả cảnh chiến đấu với hình ảnh phóng đại kì vĩ ("đất rung lên từ mặt đến đáy"), lời ca trang trọng, giàu nhịp điệu.

## 4. Ví dụ minh họa (phân tích đoạn trích)
Đề bài: Phân tích giá trị của các hình ảnh phóng đại trong đoạn tả trận đánh giữa Đăm Săn và Mtao Mxây.
**Lời giải phân tích:**
- Các hình ảnh "khiên chắn vẫy vùng", "tung tăng trên đầu trời", "đất rung lên từ mặt đến đáy" là **phóng đại** — thủ pháp đặc trưng của sử thi.
- Hiệu quả nghệ thuật: khắc họa **tầm vóc kì vĩ** của người anh hùng, nâng cao sự kiện chiến đấu lên tầm vũ trụ, thể hiện quy mô lớn của sử thi.
- Ý nghĩa nội dung: chiến thắng không chỉ của cá nhân Đăm Săn mà là **chiến thắng của cả cộng đồng Ê-đê** — qua đó, hình tượng anh hùng trở thành biểu tượng sức mạnh và niềm tự hào của buôn làng.`,
  },
  {
    id: 'd-van-3',
    title: 'Cổ tích',
    subject: 'van',
    note: 'Phân tích Thạch Sanh, Tấm Cám – kết cấu và ý nghĩa xã hội.',
    createdAt: Date.now() - 95000,
    builtin: true,
    content: `## 1. Khái niệm
Truyện cổ tích là loại truyện dân gian có yếu tố kì ảo, kể về cuộc đời và những cuộc phiêu lưu của nhân vật, thể hiện ước mơ về công lí, niềm tin "ở hiền gặp lành" và khát vọng tự giải phóng của nhân dân lao động.

## 2. Đặc trưng thể loại
- **Yếu tố kì ảo:** nhân vật, sự vật, sự việc mang tính phi thường (vật báu, phép thuật, loài vật biết nói...). Yếu tố kì ảo luôn gắn với ước mơ và quan niệm của nhân dân.
- **Kết cấu:** theo mô hình "trạng thái ban đầu (cái thiếu/cái xấu thắng thế) → hành trình thử thách → trạng thái kết (cái tốt/công lí thắng thế)".
- **Nhân vật:** chia làm hai phe rõ ràng, đại diện cho thiện – ác, đẹp – xấu; nhân vật chính thường khiêm tốn, hiền lành nhưng được "phù trợ" và đền đáp xứng đáng.
- **Kết thúc:** luôn hướng về công lí, cái thiện thắng cái ác.

## 3. Hai nhóm cổ tích tiêu biểu
- **Cổ tích thần kì (Thạch Sanh):** chàng dũng sĩ có công trừ đại bàng, giết chằn tinh, đánh thắng Sơn Tinh – Thủy Tinh. Ca ngợi người dũng cảm, tài giỏi, hồn hậu; phê phán kẻ gian xảo, chiếm công người khác (hoàng tử Thỏ Lại). Chi tiết cây đàn và cây cung là vật kì ảo gắn Thạch Sanh với tri thức và tài năng của cộng đồng.
- **Cổ tích tải cuộc sống (Tấm Cám):** cuộc đấu tranh giành lại sự sống và hạnh phúc của cô Tấm trước sự bạc đãi của mẹ con Cám. Thể hiện ước mơ công lí "ở hiền gặp lành, ở ác gặp ác" và ước mơ vượt qua cảnh bần hàn.

## 4. Ví dụ minh họa (phân tích chi tiết kì ảo)
Đề bài: Chi tiết cây đàn và cây cung trong "Thạch Sanh" có ý nghĩa gì?
**Lời giải phân tích:**
- Đàn và cung là **vật kì ảo** — sản phẩm của nghề rèn và nghề nặn diễn tấu nổi tiếng, đại diện cho tri thức và tài năng của cộng đồng.
- Chi tiết các vật báu "tự tìm đến" Thạch Sanh đúng lúc cần thể hiện niềm tin của nhân dân: **công lí và tài năng luôn được phù trợ**, cái thiện cuối cùng sẽ thắng.
- Với cây cung, Thạch Sanh bắn đại bàng cứu công chúa; với cây đàn, tiếng đàn đánh thức công chúa và đánh thắng quân ngoại xâm. Hai vật báu khẳng định: giá trị của con người nằm ở **tài năng và tấm lòng**, không phải ở lời nói dối.
- Kết luận: chi tiết kì ảo vừa tạo sức hấp dẫn, vừa gửi gắm ước mơ về công lí được đền đáp xứng đáng.`,
  },
  {
    id: 'd-anh-1',
    title: 'Unit 1: Family Life',
    subject: 'anh',
    note: 'Từ vựng về gia đình, thì hiện tại đơn và hiện tại tiếp diễn.',
    createdAt: Date.now() - 94000,
    builtin: true,
    content: `## 1. Vocabulary – Chủ đề gia đình
- household (n): hộ gia đình | housework (n): việc nhà
- breadwinner (n): người trụ cột | homemaker (n): người nội trợ
- chore (n): việc vặt trong nhà | grocery (n): thực phẩm, đồ tạp hóa
- heavy lifting (n): việc khuân vác nặng | responsibility (n): trách nhiệm

## 2. Grammar: Present Simple vs. Present Continuous
- **Present Simple (S + V(s/es)):** Diễn tả thói quen, sự thật hiển nhiên (always, usually, every day...).
- **Present Continuous (S + am/is/are + V-ing):** Diễn tả hành động đang diễn ra tại thời điểm nói (now, at the moment, Look!).

## 3. Ví dụ minh họa
"Look! The children (water) ______ the plants in the garden."
**Lời giải:** Có dấu hiệu "Look!" ⇒ dùng hiện tại tiếp diễn ⇒ **are watering**.`,
  },
  {
    id: 'd-anh-2',
    title: 'Unit 2: Humans and the Environment',
    subject: 'anh',
    note: 'Từ vựng bảo vệ môi trường, thì tương lai với will / be going to và câu bị động.',
    createdAt: Date.now() - 93000,
    builtin: true,
    content: `## 1. Vocabulary – Môi trường & Lối sống xanh
- carbon footprint (n): dấu chân cacbon | eco-friendly (adj): thân thiện với môi trường
- global warming (n): sự nóng lên toàn cầu | climate change (n): biến đổi khí hậu
- renewable energy (n): năng lượng tái tạo | organic (adj): hữu cơ
- recycle (v): tái chế | cut down on (phr.v): cắt giảm

## 2. Grammar: Will vs. Be going to & Passive Voice
- **Will + V:** Quyết định tức thời lúc nói hoặc dự đoán không có căn cứ rõ ràng.
- **Be going to + V:** Kế hoạch đã định sẵn hoặc dự đoán có bằng chứng hiện tại.
- **Passive Voice (Câu bị động):** **S + be + V3/ed (+ by O)**

## 3. Ví dụ minh họa
Chuyển sang câu bị động: "Students clean the school yard every Saturday."
**Lời giải:** **The school yard is cleaned by students every Saturday.**`,
  },
  {
    id: 'd-anh-3',
    title: 'Unit 3: Music',
    subject: 'anh',
    note: 'Từ vựng âm nhạc, câu ghép (Compound sentences) và động từ nguyên mẫu (to-V / V).',
    createdAt: Date.now() - 92800,
    builtin: true,
    content: `## 1. Vocabulary – Chủ đề Âm nhạc
- audience (n): khán giả | judge (n): giám khảo
- perform (v): biểu diễn | performance (n): màn trình diễn
- single (n): đĩa đơn | album (n): tuyển tập bài hát
- talented (adj): có tài năng | musical instrument (n): nhạc cụ

## 2. Grammar: Compound Sentences & Infinitives
- **Compound sentences (Câu ghép):** Nối hai mệnh đề độc lập bằng liên từ **FANBOYS** (*for, and, nor, but, or, yet, so*).
- **To-infinitive (to + V):** Sau các động từ *decide, plan, hope, promise, want, agree...*
- **Bare infinitive (V nguyên mẫu không to):** Sau động từ khuyết thiếu (*can, will, should...*) và *make, let, hear, see + O + V*.

## 3. Ví dụ minh họa
Chia động từ: "Her parents didn't let her (attend) ______ the late concert."
**Lời giải:** Cấu trúc *let + O + V (nguyên mẫu không to)* ⇒ **attend**.`,
  },
  {
    id: 'd-anh-4',
    title: 'Unit 4: For a Better Community',
    subject: 'anh',
    note: 'Từ vựng hoạt động tình nguyện, thì quá khứ đơn và quá khứ tiếp diễn với when / while.',
    createdAt: Date.now() - 92500,
    builtin: true,
    content: `## 1. Vocabulary – Hoạt động cộng đồng
- volunteer (n/v): tình nguyện viên / tình nguyện | voluntary (adj): tự nguyện
- donate (v): quyên góp | donation (n): khoản quyên góp
- charity (n): tổ chức từ thiện | community service (n): dịch vụ cộng đồng
- benefit (v/n): mang lại lợi ích | orphaned (adj): mồ côi

## 2. Grammar: Past Simple vs. Past Continuous
- **Past Simple (S + V2/ed):** Hành động đã xảy ra và chấm dứt hoàn toàn trong quá khứ.
- **Past Continuous (S + was/were + V-ing):** Hành động đang diễn ra tại một thời điểm xác định trong quá khứ.
- **Kết hợp với when / while:** Một hành động đang diễn ra (Quá khứ tiếp diễn) thì hành động khác xen vào (Quá khứ đơn).

## 3. Ví dụ minh họa
Chia động từ: "While we (collect) ______ old clothes for charity, it suddenly started to rain."
**Lời giải:** Hành động đang diễn ra sau *While* chia quá khứ tiếp diễn ⇒ **were collecting**.`,
  },
  {
    id: 'd-ly-4',
    title: 'Bài 4: Độ dịch chuyển và quãng đường đi được',
    subject: 'ly',
    note: 'Phân biệt quãng đường (s) và độ dịch chuyển (d), tổng hợp độ dịch chuyển.',
    createdAt: Date.now() - 92000,
    builtin: true,
    content: `## 1. Khái niệm
Khi vật chuyển động, vị trí của vật thay đổi theo thời gian. Ta cần phân biệt hai đại lượng mô tả sự thay đổi vị trí đó: quãng đường và độ dịch chuyển.
- **Quãng đường đi được (s):** độ dài của con đường (quỹ đạo) mà vật đã vạch ra trong chuyển động. Đây là đại lượng **vô hướng**, chỉ có độ lớn, luôn dương (s > 0), tính bằng mét (m).
- **Độ dịch chuyển (d⃗):** là đại lượng **vectơ** có phương, chiều và độ lớn, được xác định bằng đoạn thẳng nối từ vị trí đầu đến vị trí cuối của vật, hướng từ điểm đầu đến điểm cuối.

## 2. Quan hệ giữa quãng đường và độ dịch chuyển
- Khi vật chuyển động thẳng **không đổi chiều** (đi thẳng một chiều): độ dịch chuyển có độ lớn **bằng quãng đường (d = s)**.
- Khi vật chuyển động thẳng **có đổi chiều** hoặc đi theo quỹ đạo cong: độ lớn độ dịch chuyển **nhỏ hơn quãng đường (d < s)**.
- Độ dịch chuyển được tổng hợp theo **quy tắc hình bình hành** hoặc quy tắc đa giác của vectơ.

## 3. Ví dụ minh họa
Một người đi bộ thẳng về phía Đông 400 m, sau đó rẽ vuông góc đi về phía Bắc 300 m. Tính quãng đường và độ lớn độ dịch chuyển của người đó.
**Lời giải:**
- Quãng đường là tổng chiều dài đường đi: s = 400 + 300 = **700 m**.
- Độ dịch chuyển là đoạn thẳng nối vị trí đầu đến vị trí cuối, tạo thành cạnh huyền của tam giác vuông hai cạnh 400 m và 300 m:
- d = √(400² + 300²) = √(160000 + 90000) = √250000 = **500 m**, hướng Đông Bắc.
- Nhận xét: d = 500 m < s = 700 m vì người đó đã đổi chiều.`,
  },
  {
    id: 'd-ly-5',
    title: 'Bài 5: Tốc độ và vận tốc',
    subject: 'ly',
    note: 'Tốc độ trung bình, tốc độ tức thời, vận tốc trung bình và công thức cộng vận tốc.',
    createdAt: Date.now() - 91500,
    builtin: true,
    content: `## 1. Khái niệm
- **Tốc độ** là đại lượng vật lí cho biết **nhanh chậm** của chuyển động, bằng quãng đường đi được trong một đơn vị thời gian. Tốc độ là đại lượng vô hướng, luôn dương.
- **Vận tốc** là đại lượng vật lí cho biết **nhanh chậm và hướng** của chuyển động. Vận tốc là vectơ, có phương và chiều trùng với chiều chuyển động.

## 2. Tốc độ trung bình
Khi vật chuyển động không đều, ta dùng tốc độ trung bình:
- **v_tb = s / t** (s là tổng quãng đường, t là tổng thời gian đi hết quãng đường đó).
- Đơn vị: m/s hoặc km/h (1 m/s = 3,6 km/h).
- Tốc độ tức thời là tốc độ của vật tại một thời điểm nhất định (kim đồng hồ xe máy chỉ tốc độ tức thời).

## 3. Vận tốc trung bình
- **v⃗_tb = d⃗ / t** (d⃗ là độ dịch chuyển): là vectơ cùng hướng với độ dịch chuyển.
- Lưu ý: vì d có thể nhỏ hơn s, vận tốc trung bình (độ lớn) có thể nhỏ hơn tốc độ trung bình.

## 4. Công thức cộng vận tốc
Khi vật chuyển động trong hai hệ quy chiếu (VD: ca nô trên dòng nước):
**v⃗_tuyệt_đối = v⃗_tương_đối + v⃗_miễn_chuyển**
Hay: **v⃗₁₃ = v⃗₁₂ + v⃗₂₃** (vận tốc của 1 so với 3 = vận tốc của 1 so với 2 cộng vận tốc của 2 so với 3).

## 5. Ví dụ minh họa
Một ca nô chạy xuôi dòng với vận tốc so với nước là 15 km/h, vận tốc dòng nước so với bờ là 3 km/h. Tính vận tốc ca nô so với bờ.
**Lời giải:**
- Áp dụng công thức cộng vận tốc: v⃗_canô/bờ = v⃗_canô/nước + v⃗_nước/bờ.
- Vì ca nô đi xuôi dòng nên hai vận tốc cùng chiều:
- v = 15 + 3 = **18 km/h** (so với bờ).
- Nếu ca nô đi ngược dòng: v = 15 − 3 = 12 km/h.`,
  },
  {
    id: 'd-ly-7',
    title: 'Bài 7: Đồ thị độ dịch chuyển - thời gian',
    subject: 'ly',
    note: 'Cách vẽ và đọc đồ thị (d - t) của chuyển động thẳng đều, xác định vận tốc từ độ dốc.',
    createdAt: Date.now() - 91000,
    builtin: true,
    content: `## 1. Khái niệm
Đồ thị độ dịch chuyển – thời gian (đồ thị d–t) là đường biểu diễn mối quan hệ giữa độ dịch chuyển d của vật với thời gian t. Đây là công cụ hữu hiệu để phân tích chuyển động mà không cần tính toán chi tiết từng bước.

## 2. Đặc điểm đồ thị (d – t) của chuyển động thẳng đều
- Đồ thị là một **đường thẳng xiên góc** (vì d = v·t, d tỉ lệ thuận với t).
- **Đường đi lên từ trái sang phải:** vật đi theo chiều dương (v > 0).
- **Đường đi xuống:** vật đi theo chiều âm (v < 0) — đã đổi chiều chuyển động.
- **Đường nằm ngang (song song trục t):** vật đứng yên (v = 0, d không đổi).
- **Độ dốc (hệ số góc) của đồ thị** cho biết độ lớn vận tốc: càng dốc, vận tốc càng lớn.

## 3. Cách tính vận tốc từ đồ thị
Chọn hai điểm bất kì (t₁, d₁) và (t₂, d₂) trên đường thẳng:
**v = (d₂ − d₁) / (t₂ − t₁)**
Tức là vận tốc bằng độ dốc của đường biểu diễn.

## 4. Ví dụ minh họa
Trên đồ thị (d – t) của một xe đạp, tại thời điểm t₁ = 2 s xe có độ dịch chuyển d₁ = 10 m; tại t₂ = 6 s xe có d₂ = 30 m. Xe chuyển động thẳng đều. Tính vận tốc của xe.
**Lời giải:**
- Áp dụng công thức: v = (d₂ − d₁) / (t₂ − t₁).
- v = (30 − 10) / (6 − 2) = 20 / 4 = **5 m/s**.
- Nhận xét: đồ thị là đường thẳng đi lên nên xe chuyển động thẳng đều theo chiều dương với vận tốc 5 m/s.`,
  },
  {
    id: 'd-ly-8',
    title: 'Bài 8: Chuyển động biến đổi. Gia tốc',
    subject: 'ly',
    note: 'Khái niệm chuyển động biến đổi, công thức và ý nghĩa vật lí của gia tốc.',
    createdAt: Date.now() - 90500,
    builtin: true,
    content: `## 1. Chuyển động biến đổi
Chuyển động biến đổi là chuyển động trong đó **vận tốc của vật thay đổi theo thời gian** (tăng hoặc giảm). Nếu vận tốc thay đổi đều đặn (gia tốc không đổi) ta có chuyển động biến đổi đều.

## 2. Gia tốc (a⃗)
- **Định nghĩa:** Gia tốc là đại lượng đặc trưng cho **sự biến thiên nhanh hay chậm của vận tốc**.
- **Công thức:** **a⃗ = Δv⃗ / Δt = (v⃗ − v⃗₀) / (t − t₀)**
- Trong đó: v⃗₀ là vận tốc đầu (tại t₀), v⃗ là vận tốc cuối (tại t), Δv⃗ = v⃗ − v⃗₀ là độ biến thiên vận tốc.
- **Đơn vị:** mét trên giây bình phương (m/s²).
- Gia tốc là **vectơ**, cùng hướng với vectơ biến thiên vận tốc Δv⃗.

## 3. Ý nghĩa của dấu gia tốc
So sánh dấu của a với dấu của v:
- **a · v > 0** (cùng dấu): vận tốc tăng dần về độ lớn ⇒ chuyển động **nhanh dần**.
- **a · v < 0** (trái dấu): vận tốc giảm dần về độ lớn ⇒ chuyển động **chậm dần**.

## 4. Ví dụ minh họa
Một xe máy đang chạy với vận tốc 2 m/s tăng tốc đều đến 10 m/s trong 4 giây. Tính gia tốc của xe.
**Lời giải:**
- Áp dụng công thức: a = (v − v₀) / (t − t₀).
- a = (10 − 2) / 4 = 8 / 4 = **2 m/s²**.
- Nhận xét: mỗi giây trôi qua, vận tốc xe tăng thêm 2 m/s. Vì a và v cùng dấu (dương) nên xe chuyển động **nhanh dần**.`,
  },
  {
    id: 'd-ly-9',
    title: 'Bài 9: Chuyển động thẳng biến đổi đều',
    subject: 'ly',
    note: 'Hệ thống 4 công thức vàng của chuyển động thẳng nhanh dần đều và chậm dần đều.',
    createdAt: Date.now() - 90000,
    builtin: true,
    content: `## 1. Khái niệm
- **Chuyển động thẳng biến đổi đều** là chuyển động thẳng có gia tốc **a = hằng số** (không đổi theo thời gian).
- **Nhanh dần đều:** a cùng dấu với v (v tăng đều).
- **Chậm dần đều:** a trái dấu với v (v giảm đều).

## 2. Hệ thống công thức cần nhớ
1. **Công thức vận tốc:** **v = v₀ + a·t**
2. **Công thức độ dịch chuyển:** **d = v₀·t + ½ a·t²**
3. **Công thức liên hệ (độc lập thời gian):** **v² − v₀² = 2·a·d**
4. **Vận tốc trung bình:** **v_tb = (v₀ + v) / 2** ⇒ d = v_tb · t
Lưu ý: quy chiếu dương là chiều chuyển động; khi vật chậm dần thì a mang dấu âm.

## 3. Mẹo chọn công thức
- Đề cho a, t, tìm v ⇒ dùng công thức (1).
- Đề cho a, t, tìm d ⇒ dùng công thức (2).
- Đề KHÔNG nhắc đến thời gian ⇒ dùng công thức (3).
- Tính quãng đường đến khi dừng (v = 0) ⇒ kết hợp (3) rất tiện.

## 4. Ví dụ minh họa
Đoàn tàu đang chạy với vận tốc 15 m/s thì người lái hãm phanh. Từ đó, đoàn tàu chậm dần đều với gia tốc a = −0,5 m/s² cho đến khi dừng hẳn. Tính quãng đường tàu đi được kể từ khi hãm phanh.
**Lời giải:**
- Tóm tắt: v₀ = 15 m/s; v = 0 (dừng hẳn); a = −0,5 m/s². Cần tìm d.
- Vì đề không nhắc đến thời gian, chọn công thức liên hệ: v² − v₀² = 2·a·d.
- Thay số: 0² − 15² = 2·(−0,5)·d ⇒ −225 = −d ⇒ **d = 225 m**.
- Kết luận: đoàn tàu đi thêm 225 m nữa mới dừng hẳn sau khi hãm phanh.`,
  },
  {
    id: 'd-ly-10',
    title: 'Bài 10: Sự rơi tự do',
    subject: 'ly',
    note: 'Đặc điểm của sự rơi tự do, gia tốc rơi tự do g và các công thức tính toán.',
    createdAt: Date.now() - 89500,
    builtin: true,
    content: `## 1. Khái niệm
- **Sự rơi tự do** là sự rơi của vật **chỉ chịu tác dụng của trọng lực** (bỏ qua lực cản của không khí).
- **Gia tốc rơi tự do (g):** mọi vật rơi tự do đều có cùng gia tốc g, không phụ thuộc khối lượng hay chất liệu của vật.
- Giá trị: **g ≈ 9,8 m/s²**, trong bài toán thường lấy **g = 10 m/s²**. Phương thẳng đứng, chiều từ trên xuống dưới.

## 2. Đặc điểm chuyển động rơi tự do
Sự rơi tự do là **chuyển động thẳng nhanh dần đều** với:
- Vận tốc đầu v₀ = 0 (thả tay không đẩy).
- Gia tốc a = g.

## 3. Hệ thức của sự rơi tự do
Từ các công thức chuyển động thẳng nhanh dần đều (v₀ = 0, a = g), ta có:
- **Vận tốc tức thời:** **v = g · t**
- **Độ cao rơi được:** **h = ½ g · t²**
- **Thời gian rơi từ độ cao h:** **t = √(2h / g)**
- **Vận tốc chạm đất:** **v = √(2gh)**

## 4. Ví dụ minh họa
Thả một vật rơi tự do từ độ cao 45 m so với mặt đất. Lấy g = 10 m/s², bỏ qua lực cản không khí. Tính thời gian vật rơi và vận tốc của vật khi chạm đất.
**Lời giải:**
- Tính thời gian rơi từ công thức h = ½ g·t²:
- 45 = ½ · 10 · t² = 5t² ⇒ t² = 9 ⇒ **t = 3 s**.
- Vận tốc khi chạm đất: v = g·t = 10 · 3 = **30 m/s** (kiểm tra: v = √(2·10·45) = √900 = 30 m/s — đúng).
- Kết luận: vật rơi mất 3 s và chạm đất với vận tốc 30 m/s.`,
  },
  {
    id: 'd-hoa-1',
    title: 'Cấu tạo nguyên tử',
    subject: 'hoa',
    note: 'Thành phần nguyên tử, số hiệu nguyên tử, đồng vị, cấu hình electron.',
    createdAt: Date.now() - 89000,
    builtin: true,
    content: `## 1. Khái niệm
Nguyên tử là hạt nhỏ nhất của nguyên tố hóa học, gồm **hạt nhân** (ở giữa, mang điện dương, chiếm gần như toàn bộ khối lượng) và **vỏ nguyên tử** (các electron chuyển động quanh hạt nhân, mang điện âm).

## 2. Các hạt vi_PCIE trong nguyên tử
- **Proton (p):** mang điện +1, khối lượng ≈ 1 (đơn vị amu), nằm trong hạt nhân.
- **Neutron (n):** không mang điện, khối lượng ≈ 1, nằm trong hạt nhân.
- **Electron (e):** mang điện −1, khối lượng rất nhỏ (≈ 1/1836), chuyển động quanh hạt nhân.

## 3. Số hiệu nguyên tử và số khối
- **Số hiệu nguyên tử Z** = số proton = số electron (nguyên tử trung hòa về điện).
- **Số khối A** = số proton + số neutron = **Z + N**.
- Kí hiệu nguyên tử: **ᴬ_Z X**.

## 4. Cấu hình electron
Các lớp electron đánh tên K, L, M, N, O, P, Q (từ trong ra ngoài).
- Số electron tối đa ở lớp thứ n: **2n²** (K: 2, L: 8, M: 18...).
- Lớp ngoài cùng tối đa 8 electron.
- Mỗi lớp con chứa tối đa: s (2e), p (6e), d (10e), f (14e).

## 5. Đồng vị
Các nguyên tử có **cùng số proton (Z)** nhưng **khác số neutron** (khác A). Ví dụ: ¹H, ²H, ³H đều là hidro.

## 6. Ví dụ minh họa
Viết cấu hình electron của nguyên tử Clo (Z = 17) và cho biết vị trí của Clo trong bảng tuần hoàn.
**Lời giải:**
- Clo có 17 electron, xếp lần lượt vào các lớp con:
- Cấu hình electron: **1s² 2s² 2p⁶ 3s² 3p⁵** (tổng 2 + 8 + 7 = 17).
- Số lớp electron = 3 ⇒ Clo ở **chu kì 3**.
- Số electron lớp ngoài cùng (3s² 3p⁵) = 7 ⇒ Clo ở **nhóm VIIA** (phi kim, halogen).`,
  },
  {
    id: 'd-hoa-2',
    title: 'Bảng tuần hoàn các nguyên tố hóa học',
    subject: 'hoa',
    note: 'Chu kì, nhóm, quy luật biến đổi tính kim loại, phi kim, bán kính nguyên tử.',
    createdAt: Date.now() - 88000,
    builtin: true,
    content: `## 1. Lịch sử và khái niệm
- Năm 1869, nhà hóa học Nga **D.I. Mencơlêev** công bố bảng tuần hoàn đầu tiên, sắp xếp các nguyên tố theo **khối lượng nguyên tử tăng dần**.
- Bảng tuần hoàn **hiện đại** sắp xếp các nguyên tố theo **số hiệu nguyên tử Z tăng dần**. Mỗi nguyên tố được đặt ở một ô, xếp thành 7 hàng ngang (chu kì) và 18 cột dọc (nhóm).

## 2. Cấu trúc bảng tuần hoàn
- **Chu kì:** hàng ngang. Chu kì n gồm các nguyên tố có **n lớp electron**.
- **Nhóm:** cột dọc. **Nhóm A (nhóm chính):** số electron lớp ngoài cùng = số thứ tự nhóm. **Nhóm B (nhóm phụ):** electron điền vào phân lớp d. **Nhóm VIIIA (khí hiếm):** lớp ngoài cùng 8 electron (He: 2), rất bền vững.

## 3. Quy luật biến đổi trong một chu kì (trái → phải)
- Số electron lớp ngoài cùng tăng dần từ 1 đến 8.
- **Tính kim loại giảm dần**, tính phi kim tăng dần.
- **Bán kính nguyên tử giảm dần** (hạt nhân hút electron mạnh hơn).
- Độ âm điện và năng lượng ion hóa **tăng dần**.

## 4. Quy luật biến đổi trong một nhóm (từ trên → xuống)
- Số lớp electron tăng dần ⇒ **bán kính nguyên tử tăng dần**.
- **Tính kim loại tăng dần**, tính phi kim giảm dần.

## 5. Ví dụ minh họa
So sánh tính kim loại và bán kính nguyên tử của Na (Z = 11) và Mg (Z = 12).
**Lời giải:**
- Na và Mg cùng ở **chu kì 3** (cùng 3 lớp electron), Na đứng **trước** Mg.
- Theo quy luật trong chu kì: tính kim loại giảm dần từ trái sang phải ⇒ **Na có tính kim loại mạnh hơn Mg**.
- Bán kính nguyên tử giảm dần ⇒ **bán kính Na lớn hơn bán kính Mg**.
- Kiểm chứng bằng cấu hình: Na: 1s²2s²2p⁶3s¹ (1e lớp ngoài); Mg: 1s²2s²2p⁶3s² (2e lớp ngoài).`,
  },
  {
    id: 'd-hoa-3',
    title: 'Liên kết hóa học',
    subject: 'hoa',
    note: 'Quy tắc octet, liên kết ion, liên kết cộng hóa trị, liên kết kim loại.',
    createdAt: Date.now() - 87000,
    builtin: true,
    content: `## 1. Khái niệm và quy tắc bát nhóm
**Liên kết hóa học** là lực hút giữa các nguyên tử (hoặc ion) trong phân tử và tinh thể, hình thành khi các nguyên tố tự liên kết với nhau để đạt cấu hình electron **bền vững**. Theo **quy tắc bát nhóm (octet)**, các nguyên tố có xu hướng tạo liên kết để lớp electron ngoài cùng có 8 electron (hoặc 2 với He) — giống cấu hình khí hiếm.

## 2. Liên kết ion
- **Sự hình thành:** nguyên tố **nhóm IA, IIA** (kim loại, độ âm điện thấp) **nhường** electron cho nguyên tố **nhóm VIA, VIIA** (phi kim, độ âm điện cao). Kim loại trở thành **cation (+)**, phi kim trở thành **anion (−)**; hai ion hút nhau bằng **lực tĩnh điện**.
- Ví dụ: NaCl, MgO, CaF₂.
- **Tính chất hợp chất ion:** rắn kết tinh, nhiệt độ nóng chảy và nhiệt độ sôi cao, dẫn điện khi tan chảy hoặc tan trong nước.

## 3. Liên kết cộng hóa trị
- **Sự hình thành:** các nguyên tố phi kim **dùng chung** các cặp electron với nhau.
- **Cộng hóa trị không phân cực:** giữa hai nguyên tử cùng loại (H₂, O₂, N₂, Cl₂) — cặp electron dùng chung nằm chính giữa.
- **Cộng hóa trị có phân cực:** giữa hai phi kim khác độ âm điện (HCl, H₂O, NH₃) — cặp electron dùng chung lệch về nguyên tử có độ âm điện lớn hơn.
- **Tính chất:** thường có nhiệt độ nóng chảy, nhiệt độ sôi thấp, kém dẫn điện.

## 4. Liên kết kim loại
- **Sự hình thành:** tương tác giữa các **cation kim loại** với các **electron hóa trị tự do** ("khí electron") di chuyển khắp tinh thể.
- Giải thích các tính chất chung của kim loại: **dẫn điện, dẫn nhiệt tốt, có ánh kim, dẻo**.

## 5. Cách xác định nhanh loại liên kết
- Kim loại + phi kim (chênh độ âm điện lớn) ⇒ **liên kết ion**.
- Phi kim + phi kim ⇒ **liên kết cộng hóa trị**.
- Kim loại + kim loại ⇒ **liên kết kim loại**.

## 6. Ví dụ minh họa
Xác định loại liên kết trong các chất sau: MgO, H₂O, Fe.
**Lời giải:**
- **MgO:** kim loại Mg (nhóm IIA) + phi kim O (nhóm VIA), chênh độ âm điện lớn ⇒ liên kết **ion**. Mg nhường 2 electron cho O, tạo cation Mg²⁺ và anion O²⁻.
- **H₂O:** hai phi kim H và O **dùng chung** cặp electron; vì độ âm điện của O lớn hơn H nên cặp electron lệch về phía O ⇒ liên kết **cộng hóa trị có phân cực**.
- **Fe:** chỉ gồm nguyên tử kim loại ⇒ liên kết **kim loại** (cation Feⁿ⁺ trong "khí electron").`,
  },
  {
    id: 'd-sinh-1',
    title: 'Các cấp độ tổ chức của thế giới sống',
    subject: 'sinh',
    note: 'Hệ thống cấp bậc tổ chức sống từ tế bào đến sinh quyển và các đặc điểm chung.',
    createdAt: Date.now() - 86000,
    builtin: true,
    content: `## 1. Khái niệm
Thế giới sống được tổ chức theo nhiều cấp độ, từ nhỏ đến lớn, từ đơn giản đến phức tạp. Mỗi cấp độ có những đặc điểm và quy luật riêng, đồng thời là cơ sở cho cấp độ cao hơn. Việc nắm được các cấp độ tổ chức giúp ta hiểu đời sống một cách hệ thống.

## 2. Sơ đồ các cấp độ tổ chức
**Phân tử (proteit, nucleic acid...) → Bào quan → Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể → Quần thể → Quần xã – Hệ sinh thái → Sinh quyển.**
Trong đó, **4 cấp độ tổ chức cơ bản** của thế giới sống là:
1. **Tế bào** — cấp độ cơ bản của sự sống.
2. **Cơ thể** — đơn vị của sinh sản và phát triển cá nhân.
3. **Quần thể** — đơn vị tiến hóa và sinh sản của loài.
4. **Quần xã – Hệ sinh thái** — đơn vị chức năng của sinh quyển.

## 3. Đặc điểm chung của các cấp độ tổ chức
- **Tổ chức theo nguyên tắc thứ bậc:** mỗi cấp độ có những đặc tính **nổi trội** (emergent properties) không có ở cấp độ thấp hơn. Ví dụ: tế bào có khả năng trao đổi chất riêng, nhưng cơ thể mới có khả năng phản xạ, học tập.
- **Hệ thống mở:** các cấp độ sống đều trao đổi chất và năng lượng liên tục với môi trường xung quanh.
- **Tự điều chỉnh:** duy trì ổn định nội môi (VD: nhiệt độ cơ thể, nồng độ đường trong máu...).
- **Tiến hóa:** các cấp độ tổ chức sống liên tục biến đổi và tiến hóa theo thời gian.

## 4. Ví dụ minh họa
Xác định các cấp độ tổ chức sống trong ví dụ sau: "Một rừng cây dừa ở ven biển, trong đó có những cây dừa riêng biệt".
**Lời giải phân tích:**
- **Cây dừa riêng biệt** ⇒ cấp độ **cơ thể** (đơn vị sinh sản, phát triển).
- **Tất cả những cây dừa trong rừng** (cùng loài, cùng khu vực) ⇒ cấp độ **quần thể** (đơn vị tiến hóa).
- **Rừng cây dừa** cùng với các loài động, thực vật khác và môi trường đất, nước, không khí ⇒ cấp độ **quần xã – hệ sinh thái**.
- Kết luận: mỗi cấp độ đều có đặc tính nổi trội riêng, cấp cao hơn bao hàm và là sự phát triển của cấp thấp hơn.`,
  },
  {
    id: 'd-sinh-2',
    title: 'Thành phần hóa học của tế bào',
    subject: 'sinh',
    note: 'Các nguyên tố hóa học, vai trò của nước và 4 đại phân tử sinh học.',
    createdAt: Date.now() - 85500,
    builtin: true,
    content: `## 1. Khái niệm
Tế bào được cấu tạo từ các nguyên tố hóa học, trong đó C, H, O, N là 4 nguyên tố chiếm khoảng **96% khối lượng** tế bào. Các nguyên tố này kết hợp tạo thành **nước** và các **hợp chất hữu cơ** (đại phân tử sinh học) là nền tảng của sự sống.

## 2. Nguyên tố hóa học trong tế bào
- **Nguyên tố đa lượng (> 0,01%):** C, H, O, N, P, S, Ca, K, Na, Cl, Mg... Trong đó **C, H, O, N chiếm ≈ 96%**.
- **Nguyên tố vi lượng (< 0,01%):** Fe, Zn, Cu, I, Mn... Mặc dù lượng rất ít, chúng rất quan trọng vì tham gia cấu tạo **enzim, hoocmôn** (VD: Fe trong hồng cầu, I trong thyroxin).

## 3. Nước và các hợp chất vô cơ
- **Nước (H₂O):** chiếm **65 – 90% khối lượng tế bào**, là hợp chất phổ biến nhất.
- Tính chất và vai trò: phân tử **phân cực** ⇒ là **dung môi hòa tan** tốt; nhiệt dung riêng cao ⇒ **điều hòa nhiệt độ**; là môi trường cho các phản ứng hóa học và phương tiện vận chuyển các chất trong cơ thể.
- **Các muối vô cơ:** tồn tại dạng ion (Na⁺, K⁺, Ca²⁺...), duy trì áp suất thẩm thấu, pH và tham gia cấu tạo (VD: Ca tạo xương).

## 4. Bốn đại phân tử sinh học
1. **Carbohydrate (Đường):** đơn phân là **glucose** (đường đơn); gồm đường đơn, đường đôi, đa đường (tinh bột, glycogen, xenlulôzơ). Vai trò: **cung cấp năng lượng** chủ yếu và cấu tạo (xenlulôzơ ở thành tế bào thực vật).
2. **Lipid (Chất béo):** kị nước; gồm mỡ (dự trữ năng lượng), **photpholipit** (cấu tạo màng sinh chất), stêrôit (VD: cholesterol, hoocmôn sinh dục).
3. **Protein:** đơn phân là **axit amin** (20 loại, 8 loại không tự tổng hợp được). Vai trò: **xúc tác enzim**, vận chuyển (hêmoglobin), bảo vệ (kháng thể), cấu tạo (collagen), điều hòa, co rút cơ...
4. **Nucleic Acid (DNA & RNA):** đơn phân là **nuclêôtit** (gồm đường, bazơ nitơ, nhóm photphat). Vai trò: **lưu giữ và truyền đạt thông tin di truyền**; DNA là vật chất di truyền, RNA tham gia tổng hợp protein.

## 5. Ví dụ minh họa
Vì sao người thiếu i-ốt (I) dễ bị bướu cổ?
**Lời giải phân tích:**
- I là **nguyên tố vi lượng** trong cơ thể.
- I tham gia cấu tạo **thyroxin** — hoocmôn do tuyến giáp tiết ra, điều hòa chuyển hóa chất.
- Khi thiếu I, tuyến giáp không tổng hợp đủ thyroxin ⇒ tuyến giáp phải hoạt động tăng cường, phình to ⇒ tạo thành **bướu cổ**.
- Kết luận: dù chiếm lượng rất nhỏ, nguyên tố vi lượng vẫn đóng vai trò không thể thiếu cho cơ thể.`,
  },
  {
    id: 'd-sinh-3',
    title: 'Cấu trúc tế bào nhân sơ và tế bào nhân thực',
    subject: 'sinh',
    note: 'So sánh cấu tạo tế bào nhân sơ (vi khuẩn) và tế bào nhân thực (động vật, thực vật).',
    createdAt: Date.now() - 85000,
    builtin: true,
    content: `## 1. Khái niệm
Dựa vào đặc điểm của nhân, người ta chia sinh vật thành hai nhóm:
- **Sinh vật nhân sơ (prokaryote):** chưa có nhân hoàn chỉnh, vật chất di truyền tập trung ở vùng nhân. Ví dụ: vi khuẩn, vi khuẩn cổ.
- **Sinh vật nhân thực (eukaryote):** có nhân hoàn chỉnh, được bao bọc bởi màng nhân. Ví dụ: động vật, thực vật, nấm.

## 2. Cấu trúc tế bào nhân sơ (Vi khuẩn)
- **Kích thước:** nhỏ (1 – 5 μm), tỉ lệ diện tích/thể tích (S/V) lớn ⇒ trao đổi chất nhanh, sinh sản nhanh (chia đôi khoảng 20 phút).
- **Cấu tạo gồm:**
  - **Thành tế bào** (chứa peptidoglican): bảo vệ, giữ hình dạng ổn định.
  - **Màng sinh chất:** điều tiết các chất ra vào tế bào.
  - **Tế bào chất:** chứa **ribôxôm** (70S, tự do — nơi tổng hợp protein); **chưa có bào quan có màng** (không có ti thể, lục lạp...).
  - **Vùng nhân (nucleoid):** chứa **DNA dạng vòng**, **không có màng nhân** bao bọc; có thể có plasmid (DNA nhỏ phụ).

## 3. Cấu trúc tế bào nhân thực (Động vật, Thực vật, Nấm)
- **Kích thước:** lớn hơn (10 – 100 μm), cấu tạo phức tạp hơn.
- **Cấu tạo gồm:**
  - **Nhân hoàn chỉnh:** có **màng nhân** bao bọc, chứa DNA liên kết với protein (thành nhiễm sắc thể) — nơi lưu giữ thông tin di truyền.
  - **Hệ thống bào quan có màng** (là đặc trưng nổi bật của tế bào nhân thực):
    - **Ti thể:** nơi hô hấp tế bào, **tạo ATP** (năng lượng).
    - **Lục lạp** (chỉ có ở thực vật): nơi **quang hợp**, chứa diệp lục.
    - **Lưới nội chất** (trơn và hạt): vận chuyển chất, tổng hợp lipid và protein.
    - **Bộ máy Gôngi (Golgi):** phân loại, đóng gói và vận chuyển các sản phẩm tiết.
  - **Ribôxôm (80S):** nơi tổng hợp protein (có ở cả nhân sơ và nhân thực).
  - **Thành tế bào** (thực vật: xenlulôzơ; nấm: chitin) và **không có** ở động vật.

## 4. Bảng so sánh nhanh
| Tiêu chí | Tế bào nhân sơ | Tế bào nhân thực |
| --- | --- | --- |
| Màng nhân | Không có | Có |
| DNA | Dạng vòng, trần | Liên kết protein, trong nhiễm sắc thể |
| Bào quan có màng | Không có | Có (ti thể, lục lạp...) |
| Ribôxôm | 70S | 80S |
| Kích thước | Nhỏ (1–5 μm) | Lớn (10–100 μm) |

## 5. Ví dụ minh họa
Vì sao vi khuẩn sinh sản nhanh hơn nhiều so với tế bào động vật?
**Lời giải phân tích:**
- Vi khuẩn có kích thước **rất nhỏ** ⇒ tỉ lệ diện tích bề mặt/thể tích (S/V) **lớn** ⇒ các chất trao đổi khuếch tán nhanh đến mọi bộ phận của tế bào.
- Cấu tạo **đơn giản**: không có màng nhân, không có hệ bào quan có màng ⇒ quá trình nhân đôi DNA và phân đôi tế bào diễn ra nhanh, ít bước trung gian.
- Kết quả: vi khuẩn có thể **chia đôi chỉ sau khoảng 20 phút**, trong khi tế bào động vật cần nhiều giờ để hoàn thành chu kì tế bào.`,
  },
];
