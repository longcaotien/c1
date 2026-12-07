import type { AlgPage } from '../components/AlgRenderer';

/* =====================================================================
   CHƯƠNG 0 — INTRODUCTION (Giới thiệu) · sách Algorithms, Jeff Erickson
   Bản dịch tiếng Việt ĐẦY ĐỦ trang in 1–19 (không cắt bớt, kèm chú thích)
   ===================================================================== */
export const ALG_PAGES_0: AlgPage[] = [
  /* ---------------- TRANG 1 ---------------- */
  {
    n: 1,
    blocks: [
      {
        k: 'quote',
        t: 'Hinc incipit algorismus. Haec algorismus ars praesens dicitur in qua talibus indorum fruimur bis quinque figuris 0. 9. 8. 7. 6. 5. 4. 3. 2. 1.\n(Đây là nơi algorism bắt đầu. Algorism là nghệ thuật hiện tại, trong đó ta hưởng dụng mười chữ số của người Ấn Độ: 0. 9. 8. 7. 6. 5. 4. 3. 2. 1.)',
        by: 'Tu sĩ Alexander de Villa Dei, Carmen de Algorismo (khoảng 1220)',
      },
      {
        k: 'quote',
        t: 'Bạn có lý khi đòi hỏi người nghệ sĩ phải dấn thân vào tác phẩm của mình một cách có ý thức, nhưng bạn đang nhầm lẫn hai thứ khác nhau: giải quyết vấn đề và đặt vấn đề cho đúng.',
        by: 'Anton Chekhov, thư gửi A. S. Suvorin (27 tháng 10, 1888)',
      },
      {
        k: 'quote',
        t: 'Ta càng tự hạ mình xuống thành máy móc trong những việc thấp kém, thì càng giải phóng được nhiều sức lực để dùng vào những việc cao hơn.',
        by: 'Anna C. Brackett, The Technique of Rest (1892)',
      },
      {
        k: 'quote',
        t: 'Và đây, tôi ngồi đây lúc 2 giờ 30 phút sáng viết về kỹ thuật, bất chấp một niềm tin mãnh liệt rằng khoảnh khắc một người bắt đầu nói về kỹ thuật chính là bằng chứng người ấy vừa cạn kiệt ý tưởng.',
        by: 'Raymond Chandler, thư gửi Erle Stanley Gardner (5 tháng 5, 1939)',
      },
      {
        k: 'quote',
        t: 'Người tốt không cần luật lệ. Hôm nay không phải là ngày để tìm hiểu vì sao tôi có quá nhiều luật lệ.',
        by: 'The Doctor [Matt Smith], “A Good Man Goes to War”, Doctor Who (2011)',
      },
      { k: 'h1', t: 'Chương 0 — Giới thiệu (Introduction)' },
      { k: 'h2', t: '0.1 Thuật toán là gì? (What is an algorithm?)' },
      {
        k: 'p',
        t: 'Một **thuật toán (algorithm)** là một dãy hữu hạn các chỉ dẫn sơ cấp *tường minh, chính xác, không mơ hồ, có thể thực thi được bằng máy móc*, thường nhằm đạt một mục đích cụ thể. Ví dụ, đây là một thuật toán để hát bài ca phiền toái “99 Bottles of Beer on the Wall”, với giá trị 99 tuỳ ý:',
      },
      {
        k: 'code',
        lang: 'pseudo',
        t: `BottlesOfBeer(n):
  for i ← n down to 1
    hát “i chai bia trên tường, i chai bia,”
    hát “Hạ một chai, chuyền tay nhau, i − 1 chai bia trên tường.”
  hát “Không còn chai bia nào trên tường, không còn chai bia nào,”
  hát “Ra cửa hàng, mua thêm nữa, n chai bia trên tường.”`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — BottlesOfBeer',
        t: `def bottles_of_beer(n: int) -> None:
    for i in range(n, 0, -1):
        print(f"{i} chai bia trên tường, {i} chai bia,")
        print(f"Hạ một chai, chuyền tay nhau, {i - 1} chai bia trên tường.")
    print("Không còn chai bia nào trên tường, không còn chai bia nào,")
    print(f"Ra cửa hàng, mua thêm nữa, {n} chai bia trên tường.")`,
      },
      {
        k: 'p',
        t: 'Từ “algorithm” *không* bắt nguồn, như những người sợ thuật toán chuộng cổ điển có thể đoán, từ gốc Hy Lạp arithmos (άριθµός), nghĩa là “số”, và algos',
      },
    ],
  },
  /* ---------------- TRANG 2 ---------------- */
  {
    n: 2,
    blocks: [
      {
        k: 'p',
        t: '(ἄλγος), nghĩa là “đau đớn”. Đúng hơn, nó là một dạng biến thể của tên nhà toán học Ba Tư thế kỷ thứ 9 Mu.hammad ibn Mūsā al-Khwārizmī.¹ Al-Khwārizmī có lẽ được biết đến nhiều nhất với tư cách tác giả của luận thuyết Al-Kitāb al-mukhtas.ar fī h¯isāb al-ğabr wa’l-muqābala,² mà từ đó từ hiện đại *algebra* (đại số) bắt nguồn. Trong một luận thuyết khác, al-Khwārizmī mô tả hệ thập phân hiện đại để viết và thao tác các con số — đặc biệt là việc dùng một vòng tròn nhỏ hay *s.ifr* để biểu diễn một lượng thiếu vắng — hệ thống đã được phát triển ở Ấn Độ nhiều thế kỷ trước đó. Các phương pháp mô tả trong Al-Kitāb, dùng chữ số viết hoặc đá đếm, trở nên được biết đến trong tiếng Anh với tên *algorism* hoặc *augrym*, và các chữ số của nó trở nên được biết đến trong tiếng Anh với tên *ciphers*.',
      },
      {
        k: 'p',
        t: 'Mặc dù cả ký pháp theo vị trí lẫn các tác phẩm của al-Khwārizmī đã được một số học giả châu Âu biết đến, hệ chữ số “Hindu–Ả Rập” được phổ biến ở châu Âu nhờ nhà toán học kiêm thương gia người Ý thời trung cổ Leonardo thành Pisa, thường được biết đến với tên Fibonacci. Một phần nhờ cuốn sách năm 1202 của ông, Liber Abaci,³ chữ số viết bắt đầu thay thế bàn tính (khi ấy gọi là abacus) và phép tính bằng ngón tay⁴ với tư cách nền tảng ưa thích để tính toán⁵ ở châu Âu trong thế kỷ 13 — không phải vì chữ số thập phân viết ra dễ học hay dễ dùng hơn, mà vì chúng cung cấp một *vết kiểm toán*. Các chữ số (ciphers) chỉ trở nên phổ biến ở Tây Âu cùng với sự ra đời của kỹ thuật in chữ rời, và thực sự có mặt khắp nơi chỉ sau khi giấy rẻ trở nên dồi dào vào đầu thế kỷ 19.',
      },
      {
        k: 'p',
        t: 'Cuối cùng, từ algorism tiến hoá thành algorithm hiện đại, qua từ nguyên dân gian từ tiếng Hy Lạp arithmos (và có lẽ cả algos đã nhắc ở trên).⁶',
      },
      {
        k: 'fn',
        n: '1',
        t: '“Mohammad, cha của Abdullah, con của Moses, người xứ Kwārizm”. Kwārizm là một thành phố cổ, nay gọi là Khiva, thuộc tỉnh Khorezm của Uzbekistan.',
      },
      { k: 'fn', n: '2', t: '“Cuốn sách tóm lược về phép tính bằng cách hoàn thiện và cân bằng”.' },
      {
        k: 'fn',
        n: '3',
        t: 'Dù rất hấp dẫn để dịch tựa đề Liber Abaci thành “Cuốn sách về bàn tính”, một bản dịch chính xác hơn là “Cuốn sách về tính toán”. Cả trước và sau Fibonacci, từ abaco trong tiếng Ý được dùng để chỉ mọi thứ liên quan đến tính toán bằng số — thiết bị, phương pháp, trường học, sách vở, v.v. — gần giống cách “computer science” được dùng ngày nay trong tiếng Anh, hay như cụm từ tiếng Trung chỉ “operations research” dịch sát nghĩa là “môn học dùng que đếm”.',
      },
      { k: 'fn', n: '4', t: 'Tính toán bằng ngón tay!' },
      {
        k: 'fn',
        n: '5',
        t: 'Từ calculate bắt nguồn từ từ Latin calculus, nghĩa là “hòn đá nhỏ”, chỉ những viên đá trên bàn tính, hay như Chaucer gọi chúng, những hòn đá augrym. Năm 440 TCN, Herodotus viết trong cuốn Histories (II.36) rằng “Người Hy Lạp viết và tính toán (λογίζεσθαι ψήφοις, nghĩa đen “tính bằng sỏi”) từ trái sang phải; người Ai Cập làm ngược lại. Thế nhưng họ nói rằng cách viết của họ hướng về bên phải, và cách của người Hy Lạp hướng về bên trái.” (Herodotus lạ lùng thay giữ im lặng về việc người Ai Cập ăn quả trứng từ đầu nào trước.)',
      },
      {
        k: 'fn',
        n: '6',
        t: 'Một số nguồn trung cổ khẳng định tiền tố Hy Lạp “algo-” nghĩa là “nghệ thuật” hoặc “lời mở đầu”. Những nguồn khác khẳng định thuật toán được phát minh bởi một triết gia Hy Lạp, hoặc một vị vua Ấn Độ, hoặc có lẽ một vị vua Tây Ban Nha, tên là “Algus” hoặc “Algor” hoặc “Argus”. Một vài người, có thể kể cả Dante Alighieri, thậm chí đồng nhất nhà phát minh với người thợ đóng thuyền huyền thoại của Hy Lạp và là gốc của từ argonaut. Không rõ liệu có nào trong những khẳng định đáng cười này nhằm chính xác về lịch sử, hay chỉ để dễ nhớ.',
      },
    ],
  },
  /* ---------------- TRANG 3 ---------------- */
  {
    n: 3,
    blocks: [
      {
        k: 'p',
        t: 'Như vậy, cho đến rất gần đây, từ algorithm chỉ dùng riêng để chỉ các kỹ thuật cơ học cho số học theo vị trí dùng chữ số “Ả Rập”. Những người được huấn luyện thực thi nhanh và đáng tin cậy các thủ tục này được gọi là các *algorist* hoặc *computator*, hay đơn giản hơn, các *computer* (máy tính).',
      },
      { k: 'h2', t: '0.2 Phép nhân (Multiplication)' },
      {
        k: 'p',
        t: 'Mặc dù mới là đối tượng nghiên cứu học thuật chính thức trong vài thập kỷ, các thuật toán đã đồng hành cùng chúng ta từ bình minh của văn minh. Những mô tả về tính toán số học từng bước nằm trong số các ví dụ sớm nhất của ngôn ngữ viết của nhân loại, có từ rất lâu trước các trình bày của Fibonacci và al-Khwārizmī, hay thậm chí trước cả ký pháp theo vị trí mà họ phổ biến.',
      },
      { k: 'h3', t: 'Phép nhân dạng lưới (Lattice Multiplication)' },
      {
        k: 'p',
        t: 'Phương pháp quen thuộc nhất để nhân các số lớn, ít nhất là với học sinh Mỹ, là **thuật toán dạng lưới (lattice algorithm)**. Thuật toán này được Fibonacci phổ biến trong Liber Abaci, mà ông học từ các nguồn Ả Rập trong đó có al-Khwārizmī, người đến lượt mình học từ các nguồn Ấn Độ trong đó có luận thuyết thế kỷ thứ 7 Brāhmasphut.asiddhānta của Brahmagupta, mà ông có thể đã học từ các nguồn Trung Hoa. Những mô tả cổ nhất còn sót lại của thuật toán xuất hiện trong The Mathematical Classic of Sunzi (Toán kinh Tôn Tử), viết tại Trung Hoa giữa thế kỷ 3 và thế kỷ 5, và trong các chú giải của Eutocius thành Ascalon về cuốn Measurement of the Circle (Đo hình tròn) của Archimedes, viết khoảng năm 500 SCN, nhưng có bằng chứng cho thấy thuật toán đã được biết đến từ sớm hơn nhiều. Eutocius ghi công phương pháp này cho một luận thuyết đã thất lạc của Apollonius thành Perga, sống khoảng năm 300 TCN, nhan đề Okytokion (᾿Ωκυτόκιον).⁷ Người Sumer đã ghi các bảng nhân trên phiến đất sét từ sớm nhất là năm 2600 TCN, gợi ý rằng họ có thể đã dùng thuật toán dạng lưới.⁸',
      },
      {
        k: 'p',
        t: 'Thuật toán dạng lưới giả định các số đầu vào được biểu diễn thành các chuỗi chữ số tường minh; ở đây tôi giả định ta làm việc trong hệ cơ số mười, nhưng thuật toán tổng quát hoá ngay lập tức sang mọi cơ số khác. Để đơn giản ký hiệu,⁹',
      },
      {
        k: 'fn',
        n: '7',
        t: 'Nghĩa đen là “thuốc giúp sinh nở nhanh và dễ dàng”! Pappus thành Alexandria đã tái hiện một vài đoạn trích của Okytokion khoảng 200 năm trước Eutocius, nhưng mô tả của ông về thuật toán nhân dạng lưới (nếu ông đưa ra) cũng đã thất lạc.',
      },
      {
        k: 'fn',
        n: '8',
        t: 'Có dồi dào bằng chứng rằng người Sumer cổ đại tính toán chính xác với các con số cực lớn dùng hệ chữ số theo vị trí cơ số 60 của họ, nhưng tôi không biết đến bất kỳ ghi chép còn sót nào về phương pháp thực sự họ dùng. Ngoài các bảng nhân và bảng nghịch đảo chuẩn, người ta đã tìm thấy các bảng liệt kê bình phương của các số nguyên từ 1 đến 59, khiến một số nhà sử học toán phỏng đoán rằng người Babylon đã nhân bằng một đẳng thức dạng xy = ((x + y)² − x² − y²)/2. Nhưng mánh này chỉ hoạt động khi x + y < 60; lịch sử giữ im lặng về cách người Babylon có thể đã tính x² khi x ≥ 60.',
      },
      {
        k: 'fn',
        n: '9',
        t: 'nhưng với nguy cơ châm ngòi mối thù truyền kiếp giữa Hy Lạp và Ai Cập, hay giữa Lilliput và Blefuscu, hay giữa Mac và PC, hay giữa những người nghĩ số không là số tự nhiên và những người sai',
      },
    ],
  },
  /* ---------------- TRANG 4 ---------------- */
  {
    n: 4,
    blocks: [
      {
        k: 'p',
        t: 'đầu vào gồm một cặp mảng X[0 .. m−1] và Y[0 .. n−1], biểu diễn các số',
      },
      {
        k: 'eq',
        t: 'x = Σᵢ₌₀…ₘ₋₁ X[i] · 10ⁱ   và   y = Σⱼ₌₀…ₙ₋₁ Y[j] · 10ʲ,',
      },
      {
        k: 'p',
        t: 'và tương tự, đầu ra gồm một mảng đơn Z[0 .. m+n−1], biểu diễn tích',
      },
      { k: 'eq', t: 'z = x · y = Σₖ₌₀…ₘ₊ₙ₋₁ Z[k] · 10ᵏ.' },
      {
        k: 'p',
        t: 'Thuật toán dùng phép cộng và phép nhân một chữ số làm các thao tác nguyên thuỷ. Phép cộng có thể thực hiện bằng một vòng for đơn giản. Trong thực tế, phép nhân một chữ số được thực hiện bằng một bảng tra, hoặc được khắc trên phiến đất sét, vẽ trên thanh gỗ hay tre, viết trên giấy, lưu trong bộ nhớ chỉ đọc, hoặc được computator học thuộc lòng. Toàn bộ thuật toán dạng lưới có thể tóm tắt bằng công thức',
      },
      { k: 'eq', t: 'x · y = Σᵢ₌₀…ₘ₋₁ Σⱼ₌₀…ₙ₋₁ X[i] · Y[j] · 10ⁱ⁺ʲ.' },
      {
        k: 'p',
        t: 'Các biến thể khác nhau của thuật toán dạng lưới đánh giá các tích riêng phần X[i] · Y[j] · 10ⁱ⁺ʲ theo các thứ tự khác nhau và dùng các chiến lược khác nhau để tính tổng của chúng. Ví dụ, trong Liber Abaco, Fibonacci mô tả một biến thể xét mn tích riêng phần theo thứ tự tăng dần của trọng số, như trong mã giả hiện đại dưới đây.',
      },
      {
        k: 'code',
        lang: 'pseudo',
        t: `FibonacciMultiply(X[0 .. m − 1], Y[0 .. n − 1]):
  hold ← 0
  for k ← 0 to n + m − 1
    for mọi i và j sao cho i + j = k
      hold ← hold + X[i] · Y[j]
    Z[k] ← hold mod 10
    hold ← ⌊hold / 10⌋
  return Z[0 .. m + n − 1]`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — FibonacciMultiply',
        t: `def fibonacci_multiply(X, Y):          # X[0..m-1], Y[0..n-1]: các chữ số
    m, n = len(X), len(Y)
    Z = [0] * (m + n)
    hold = 0
    for k in range(m + n):              # mọi i, j với i + j = k
        for i in range(max(0, k - n + 1), min(k, m - 1) + 1):
            hold += X[i] * Y[k - i]
        Z[k] = hold % 10
        hold //= 10
    return Z`,
      },
      {
        k: 'p',
        t: 'Thuật toán của Fibonacci thường được thực thi bằng cách lưu tất cả các tích riêng phần trong một bảng hai chiều (thường gọi là “tableau”, “grate” hay “lattice”) rồi cộng dọc theo các đường chéo cùng với các nhớ thích hợp, như minh hoạ bên phải Hình 0.1. Học sinh tiểu học Mỹ được dạy nhân một thừa số (số bị nhân, “multiplicand”) với từng chữ số của thừa số kia (số nhân, “multiplier”), viết ra tất cả các tích số-bị-nhân-với-chữ-số trước khi cộng chúng lại, như minh hoạ bên trái Hình 0.1. Đây cũng là phương pháp Eutocius mô tả, mặc dù ông hợp lý hơn khi xét các chữ số của số nhân từ trái sang phải, như thể hiện',
      },
    ],
  },
  /* ---------------- TRANG 5 ---------------- */
  {
    n: 5,
    blocks: [
      {
        k: 'p',
        t: 'ở Hình 0.2. Cả hai biến thể này (và một vài biến thể khác) được mô tả và minh hoạ cạnh nhau trong cuốn sách giáo khoa khuyết danh năm 1458 L’Arte dell’Abbaco, còn gọi là Treviso Arithmetic, cuốn sách toán in đầu tiên ở phương Tây.',
      },
      {
        k: 'fig',
        id: 'fig0_1',
        cap: '**Hình 0.1.** Tính 934 × 314 = 293276 bằng phép nhân “dài” (kèm kiểm tra lỗi bằng cách bỏ các số 9) và phép nhân “dạng lưới”, từ L’Arte dell’Abbaco (1458). (Xem Image Credits ở cuối sách.)',
      },
      {
        k: 'fig',
        id: 'fig0_2',
        cap: '**Hình 0.2.** Phép tính thế kỷ thứ 6 của Eutocius cho 1178⅛ × 1178⅛ = 1373877 ¹⁄₆₄, trong chú giải của ông về Measurement of the Circle của Archimedes; bản vẽ lại ở đây theo bảng chuyển sang ký hiệu hiện đại (phải) của Johan Heiberg (1891), với ba ngoặc nhọn nhóm các tích riêng phần. (Xem Image Credits ở cuối sách.)',
      },
      {
        k: 'p',
        t: 'Tất cả các biến thể này của thuật toán dạng lưới — và các biến thể tương tự khác được Sunzi, al-Khwārizmī, Fibonacci, L’Arte dell’Abbaco và nhiều nguồn khác mô tả — đều tính tích của một số m chữ số bất kỳ với một số n chữ số bất kỳ trong thời gian **O(mn)**; thời gian chạy của mọi biến thể bị chi phối bởi số phép nhân một chữ số.',
      },
      { k: 'h3', t: 'Duplation và Mediation (Nhân đôi và Chia đôi)' },
      {
        k: 'p',
        t: 'Thuật toán dạng lưới không phải thuật toán nhân cổ nhất mà ta có bằng chứng ghi chép trực tiếp. Một thuật toán thậm chí còn cổ hơn và có thể nói là đơn giản hơn, không dựa trên ký pháp theo vị trí, đôi khi được gọi là *phép nhân nông dân Nga*, *phép nhân nông dân Ethiopia*, hay gọn là **phép nhân nông dân (peasant multiplication)**.',
      },
    ],
  },
  /* ---------------- TRANG 6 ---------------- */
  {
    n: 6,
    blocks: [
      {
        k: 'p',
        t: 'Một biến thể của thuật toán này được người chép thư Ai Cập Ahmes chép vào giấy cói Rhind khoảng năm 1650 TCN, từ một văn bản mà ông khẳng định khi ấy đã khoảng 350 năm tuổi.¹⁰ Thuật toán này vẫn được dạy ở các trường tiểu học Đông Âu vào cuối thế kỷ 20; nó cũng thường được dùng bởi các máy tính số sơ khai không cài phép nhân số nguyên trực tiếp trong phần cứng.',
      },
      {
        k: 'p',
        t: 'Thuật toán nhân nông dân quy tác vụ khó là nhân các số tuỳ ý về một chuỗi bốn thao tác đơn giản hơn: (1) xác định tính chẵn lẻ (chẵn hay lẻ), (2) phép cộng, (3) **duplation** (nhân đôi một số), và (4) **mediation** (chia đôi một số, làm tròn xuống).',
      },
      {
        k: 'fig',
        id: 'fig0_3',
        cap: '**Hình 0.3.** Phép nhân bằng duplation và mediation: mã giả bên trái và vết thực thi 123 × 456 = 56088 bên phải (chỉ cộng y vào prod khi x lẻ).',
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — PeasantMultiply',
        t: `def peasant_multiply(x: int, y: int) -> int:
    prod = 0
    while x > 0:
        if x % 2 == 1:          # x lẻ
            prod += y
        x //= 2                 # mediation: ⌊x/2⌋
        y += y                  # duplation: y + y
    return prod`,
      },
      {
        k: 'p',
        t: 'Tính đúng đắn của thuật toán này suy ra bằng quy nạp từ đẳng thức truy hồi sau, đúng với mọi số nguyên không âm x và y:',
      },
      {
        k: 'eq',
        t: 'x · y = ⎧ 0 nếu x = 0;  ⌊x/2⌋ · (y + y) nếu x chẵn;  ⌊x/2⌋ · (y + y) + y nếu x lẻ ⎨⎩',
      },
      { k: 'p', t: 'Có thể nói, chính hệ thức truy hồi này *là* thuật toán nhân nông dân!' },
      {
        k: 'p',
        t: 'Như đã viết, PeasantMultiply thực hiện O(log x) thao tác chẵn lẻ, cộng và mediation, nhưng ta có thể cải thiện cận này thành O(log min{x, y}) bằng cách tráo hai đối số khi x > y. Giả sử các số được biểu diễn bằng bất kỳ ký pháp theo vị trí hợp lý nào (như nhị phân, thập phân, lục thập phân Babylon, thập nhị phân Ai Cập, số La Mã, que đếm Trung Hoa, vị trí hạt trên bàn tính, v.v.), mỗi thao tác cần nhiều nhất O(log(x·y)) = O(log max{x, y}) thao tác một chữ số, nên tổng thời gian chạy của thuật toán là O(log min{x, y} · log max{x, y}) = O(log x · log y).',
      },
      {
        k: 'p',
        t: 'Nói cách khác, thuật toán này cần thời gian **O(mn)** để nhân một số m chữ số với một số n chữ số; sai khác các hằng số, đây cùng thời gian chạy',
      },
      {
        k: 'fn',
        n: '10',
        t: 'Phiên bản thuật toán thực sự dùng ở Ai Cập cổ đại không dùng mediation hay chẵn lẻ, nhưng có dùng phép so sánh. Để tránh chia đôi, thuật toán tiền tính hai bảng bằng cách nhân đôi lặp lại: một bảng chứa mọi luỹ thừa của 2 không vượt quá x, bảng kia chứa chính các luỹ thừa của 2 ấy nhân với y. Các luỹ thừa của 2 có tổng bằng x sau đó được tìm bằng trừ tham lam, và các mục tương ứng ở bảng kia được cộng lại với nhau để tạo thành tích.',
      },
    ],
  },
  /* ---------------- TRANG 7 ---------------- */
  {
    n: 7,
    blocks: [
      {
        k: 'p',
        t: 'với thuật toán dạng lưới. Thuật toán này đòi hỏi (một hằng số lần!) nhiều giấy mực hơn để thực thi bằng tay so với thuật toán dạng lưới, nhưng các thao tác nguyên thuỷ cần thiết có thể nói là dễ hơn cho con người thực hiện. Thật vậy, hai thuật toán tương đương khi các số được biểu diễn trong hệ nhị phân.',
      },
      { k: 'h3', t: 'Compa và thước thẳng (Compass and Straightedge)' },
      {
        k: 'p',
        t: 'Các nhà hình học Hy Lạp cổ điển đồng nhất các con số (chính xác hơn, các *đại lượng*) với các đoạn thẳng có độ dài thích hợp, mà họ thao tác bằng hai công cụ cơ học đơn giản — **compa** và **thước thẳng** — các phiên bản của chúng đã được những người đo đạc đất đai, kiến trúc sư và thợ thủ công khác dùng phổ biến từ nhiều thế kỷ trước. Chỉ dùng hai công cụ này, các học giả này đã quy một số phép dựng hình phức tạp về các thao tác nguyên thuỷ sau, bắt đầu từ một hoặc nhiều điểm mốc đã nhận diện.',
      },
      {
        k: 'ul',
        items: [
          'Vẽ đường thẳng duy nhất đi qua hai điểm phân biệt đã nhận diện.',
          'Vẽ đường tròn duy nhất có tâm tại một điểm đã nhận diện và đi qua một điểm khác.',
          'Nhận diện giao điểm (nếu có) của hai đường thẳng.',
          'Nhận diện các giao điểm (nếu có) của một đường thẳng và một đường tròn.',
          'Nhận diện các giao điểm (nếu có) của hai đường tròn.',
        ],
      },
      {
        k: 'p',
        t: 'Trong thực tế, học sinh hình học Hy Lạp gần như chắc chắn vẽ các phép dựng của họ trên một abax (ἄβαξ), một cái bảng phủ bụi hoặc cát.¹¹ Nhiều thế kỷ trước đó, những người đo đạc Ai Cập đã thực hiện nhiều phép dựng tương tự dùng dây thừng để xác định các đường thẳng và đường tròn trên mặt đất.¹² Tuy nhiên, Euclid và các nhà hình học Hy Lạp khác trình bày các phép dựng compa–thước thẳng như những trừu tượng toán học chính xác — điểm là điểm lý tưởng; đường thẳng là đường thẳng lý tưởng; và đường tròn là đường tròn lý tưởng.',
      },
      {
        k: 'p',
        t: 'Hình 0.4 cho thấy một thuật toán, được mô tả trong cuốn Elements (Cơ bản) của Euclid khoảng 2500 năm trước, để nhân hoặc chia hai đại lượng. Đầu vào gồm bốn điểm phân biệt A, B, C, D, và mục tiêu là dựng một điểm Z sao cho |AZ| = |AC||AD|/|AB|. Đặc biệt, nếu ta định nghĩa |AB| là đơn vị độ dài của mình, thì thuật toán tính tích của |AC| và |AD|.',
      },
      {
        k: 'p',
        t: 'Hãy để ý rằng Euclid trước tiên định nghĩa một thao tác nguyên thuỷ mới RightAngle bằng cách (theo cách nói của lập trình viên hiện đại) viết một chương trình con. Tính đúng đắn của thuật toán suy ra từ nhận xét rằng các tam giác ACE và AZF',
      },
      {
        k: 'fn',
        n: '11',
        t: 'Các chữ số viết từ 1 đến 9 đã được biết đến ở châu Âu ít nhất hai thế kỷ trước Liber Abaci của Fibonacci với tên “gobar numerals”, từ chữ Ả Rập ghubār nghĩa là bụi, rốt cuộc chỉ tập quán Ấn Độ thực hiện tính toán trên các bảng phủ cát. Từ Hy Lạp ἄβαξ là gốc của từ Latin abacus, mà ban đầu cũng chỉ một bảng cát.',
      },
      {
        k: 'fn',
        n: '12',
        t: 'Còn nhớ “geometry” (hình học) nghĩa là gì chứ? Democritus về sau nhắc đến những người đo đạc Ai Cập này, hơi mỉa mai, là arpedonaptai (ἀρπεδονάπται), nghĩa là “những người căng dây”.',
      },
    ],
  },
  /* ---------------- TRANG 8 ---------------- */
  {
    n: 8,
    blocks: [
      { k: 'fig', id: 'fig0_4', cap: '**Hình 0.4.** Phép nhân bằng compa và thước thẳng: mã giả bên trái, dựng hình bên phải (Z = giao của γ với Line(A, C); |AZ| = |AC||AD|/|AB|).' },
      {
        k: 'p',
        t: 'đồng dạng. Dòng thứ hai và thứ ba của thuật toán chính là mơ hồ, vì α cắt mọi đường tròn tâm A tại hai điểm phân biệt, nhưng thuật toán thực sự đúng bất kể chọn giao điểm nào cho E và F.',
      },
      {
        k: 'p',
        t: 'Thuật toán của Euclid quy bài toán nhân hai đại lượng (độ dài) về một chuỗi các thao tác compa-và-thước-thẳng nguyên thuỷ. Các thao tác này khó cài đặt chính xác trên một máy tính số hiện đại, nhưng thuật toán của Euclid vốn *không được thiết kế* cho một máy tính số. Nó được thiết kế cho Nhà Hình Học Lý Tưởng Platonic, cầm Compa Lý Tưởng Platonic và Thước Thẳng Lý Tưởng Platonic, người có thể thực thi mỗi thao tác hoàn hảo trong thời gian hằng số *theo định nghĩa*. Trong mô hình tính toán này, MultiplyOrDivide chạy trong thời gian O(1)!',
      },
      { k: 'h2', t: '0.3 Phân bổ ghế Hạ viện (Congressional Apportionment)' },
      {
        k: 'p',
        t: 'Đây là một ví dụ thực tế khác về một thuật toán có tầm quan trọng chính trị đáng kể. Điều I, Mục 2 của Hiến pháp Hoa Kỳ yêu cầu rằng',
      },
      {
        k: 'boxquote',
        t: 'Các Dân biểu và các Thuế trực thu sẽ được phân bổ giữa các Tiểu bang có thể được gồm trong Liên bang này, theo tỷ lệ với Dân số tương ứng của họ…. Số Dân biểu sẽ không vượt quá một người cho mỗi ba mươi Nghìn người, nhưng mỗi Tiểu bang sẽ có ít Nhất một Dân biểu…. — bản dịch tiếng Việt của nhóm dịch',
      },
      {
        k: 'p',
        t: 'Vì chỉ có một số hữu hạn ghế trong Hạ viện, đại diện tỷ lệ chính xác đòi hỏi hoặc các dân biểu dùng chung hoặc các dân biểu phân số, cả hai đều không hợp pháp. Kết quả là, trong nhiều thập kỷ tiếp theo, nhiều thuật toán phân bổ khác nhau đã được đề xuất và sử dụng để làm tròn nghiệm phân số lý tưởng một cách công bằng. Thuật toán thực sự được dùng ngày nay, gọi là **phương pháp Huntington–Hill** hay **phương pháp tỷ lệ bằng nhau**, lần đầu được',
      },
    ],
  },
  /* ---------------- TRANG 9 ---------------- */
  {
    n: 9,
    blocks: [
      {
        k: 'p',
        t: 'nhà thống kê Joseph Hill của Cục Điều tra Dân số đề xuất năm 1911, được nhà toán học Edward Huntington của Harvard tinh chỉnh năm 1920, được đưa vào luật liên bang (2 U.S.C. §2a) năm 1941, và sống sót sau một thách thức tại Tối cao Pháp viện năm 1992.¹³',
      },
      {
        k: 'p',
        t: 'Phương pháp Huntington–Hill cấp các dân biểu cho các tiểu bang lần lượt từng ghế. Trước tiên, trong một giai đoạn tiền xử lý, mỗi tiểu bang được cấp một dân biểu. Sau đó trong mỗi lần lặp của vòng lặp chính, dân biểu kế tiếp được gán cho tiểu bang có *ưu tiên (priority)* cao nhất. Ưu tiên của mỗi tiểu bang được định nghĩa là P/√(r(r+1)), trong đó P là dân số của tiểu bang và r là số dân biểu đã cấp cho tiểu bang đó.',
      },
      {
        k: 'p',
        t: 'Thuật toán được mô tả bằng mã giả ở Hình 0.5. Đầu vào gồm một mảng Pop[1 .. n] lưu dân số của n tiểu bang và một số nguyên R bằng tổng số dân biểu. (Hiện tại, ở Hoa Kỳ, n = 50 và R = 435.) Mảng đầu ra Rep[1 .. n] ghi lại số dân biểu cấp cho mỗi tiểu bang.',
      },
      {
        k: 'code',
        title: 'Hình 0.5 — Thuật toán phân bổ ghế Huntington–Hill',
        lang: 'pseudo',
        t: `ApportionCongress(Pop[1 .. n], R):
  PQ ← NewPriorityQueue
  for i ← 1 to n
    Rep[i] ← 1
    Insert(PQ, i, Pop[i]/√2)
  R ← R − n
  for i ← n + 1 to R
    s ← ExtractMax(PQ)
    Rep[s] ← Rep[s] + 1
    priority ← Pop[s]/√(Rep[s](Rep[s] + 1))
    Insert(PQ, s, priority)
  return Rep[1 .. n]`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — ApportionCongress (heapq)',
        t: `import heapq, math

def apportion_congress(Pop, R):
    n = len(Pop)
    Rep = [1] * n
    # hàng đợi ưu tiên cực đại mô phỏng bằng dấu âm
    pq = [(-Pop[i] / math.sqrt(2), i) for i in range(n)]
    heapq.heapify(pq)
    for _ in range(n + 1, R + 1):
        _, s = heapq.heappop(pq)          # ExtractMax
        Rep[s] += 1
        heapq.heappush(pq, (-Pop[s] / math.sqrt(Rep[s] * (Rep[s] + 1)), s))
    return Rep`,
      },
      {
        k: 'p',
        t: 'Cài đặt này của Huntington–Hill dùng một hàng đợi ưu tiên hỗ trợ các thao tác NewPriorityQueue, Insert, và ExtractMax. (Tất nhiên, luật thực tế không nói gì về hàng đợi ưu tiên.) Đầu ra của thuật toán, và do đó tính đúng đắn của nó, không phụ thuộc chút nào vào cách hàng đợi ưu tiên này được cài đặt. Cục Điều tra Dân số dùng một mảng đã sắp xếp, lưu trong một cột đơn của một bảng tính Excel, được tính lại từ đầu',
      },
      {
        k: 'fn',
        n: '13',
        t: 'Phủ quyết một phán quyết trước đó của một toà án quận liên bang, Tối cao Pháp viện nhất trí phán quyết rằng mọi phương pháp phân bổ được Quốc hội thông qua với thiện chí đều hợp hiến (United States Department of Commerce v. Montana). Thuật toán phân bổ hạ viện hiện hành được mô tả chi tiết đến rợn người tại trang web của U.S. Census Department http://www.census.gov/topics/public-sector/congressional-apportionment.html. Một lịch sử hay về bài toán phân bổ có tại http://www.thirty-thousand.org/pages/Apportionment.htm. Một báo cáo của Congressional Research Service mô tả các phương pháp phân bổ khác nhau có tại http://www.fas.org/sgp/crs/misc/R41382.pdf.',
      },
    ],
  },
  /* ---------------- TRANG 10 ---------------- */
  {
    n: 10,
    blocks: [
      {
        k: 'p',
        t: 'ở mỗi lần lặp. Bạn (đáng lẽ đã) học một cài đặt hiệu quả hơn trong lớp cấu trúc dữ liệu đại học của mình.',
      },
      {
        k: 'p',
        t: 'Các thuật toán phân bổ tương tự được dùng trong các cuộc bầu cử nghị viện đa đảng trên khắp thế giới, nơi số ghế cấp cho mỗi đảng được cho là tỷ lệ với số phiếu đảng đó nhận. Hai phương pháp phổ biến nhất là **phương pháp D’Hondt**¹⁴ và **phương pháp Webster–Sainte-Laguë**,¹⁵ lần lượt dùng các ưu tiên P/(r + 1) và P/(2r + 1) thay cho biểu thức căn bậc hai trong Huntington–Hill. Phương pháp Huntington–Hill về cơ bản là độc nhất với Hạ viện Hoa Kỳ, một phần nhờ yêu cầu hiến pháp rằng mỗi tiểu bang phải được cấp ít nhất một dân biểu.',
      },
      { k: 'h2', t: '0.4 Một ví dụ tồi (A Bad Example)' },
      {
        k: 'p',
        t: 'Như một ví dụ điển hình về một dãy chỉ dẫn thực ra *không phải* một thuật toán, hãy xét “thuật toán của Martin”:¹⁶',
      },
      {
        k: 'code',
        lang: 'pseudo',
        t: `BeAMillionaireAndNeverPayTaxes():
  Kiếm một triệu đô la.
  If người thu thuế đến cửa nhà bạn và nói “Ông chưa bao giờ nộp thuế!”
    nói “Tôi quên mất.”`,
      },
      {
        k: 'p',
        t: 'Khá đơn giản, ngoại trừ bước đầu tiên; bước đó mới gay go làm sao. Một nhóm các CEO tỷ phú, các nhà đầu tư mạo hiểm Thung lũng Silicon, hoặc các tay môi giới địa ốc thành phố New York có thể coi đây là một thuật toán, vì với họ bước đầu tiên vừa không mơ hồ vừa tầm thường,¹⁷ nhưng với phần còn lại chúng ta, những kẻ nghèo khổ đáng thương, thủ tục của Martin quá mơ hồ để được coi là một thuật toán thực sự. Mặt khác, đây là một ví dụ hoàn hảo về một **phép quy gọn (reduction)** — nó quy bài toán trở thành triệu phú và không bao giờ nộp thuế về bài toán “dễ hơn” là kiếm một triệu đô la. Ta sẽ gặp các phép quy gọn hết lần này đến lần khác trong môn học này. Như hàng trăm doanh nhân và chính khách đã chứng minh, nếu bạn biết cách giải bài toán dễ hơn, một phép quy gọn cho bạn biết cách giải bài toán khó hơn.',
      },
      {
        k: 'p',
        t: 'Thuật toán của Martin, giống một vài ví dụ trước của chúng ta, không phải loại thuật toán mà các nhà khoa học máy tính quen nghĩ tới, vì nó',
      },
      {
        k: 'fn',
        n: '14',
        t: 'được Thomas Jefferson phát triển năm 1792, dùng cho phân bổ Hạ viện Hoa Kỳ từ 1792 đến 1832, được nhà toán học Bỉ Victor D’Hondt khám phá lại năm 1878, và được nhà vật lý Thuỵ Sĩ Eduard Hagenbach-Bischoff tinh chỉnh năm 1888.',
      },
      {
        k: 'fn',
        n: '15',
        t: 'được Daniel Webster phát triển năm 1832, dùng cho phân bổ Hạ viện Hoa Kỳ từ 1842 đến 1911, được nhà toán học Pháp André Sainte-Laguë khám phá lại năm 1910, và được nhà vật lý Đức Hans Schepers khám phá lại lần nữa năm 1980.',
      },
      {
        k: 'fn',
        n: '16',
        t: 'Steve Martin, “You Can Be A Millionaire”, Saturday Night Live, 21 tháng 1, 1978. Cũng xuất hiện trong Comedy Is Not Pretty, Warner Bros. Records, 1979.',
      },
      { k: 'fn', n: '17', t: 'Something something secure quantum blockchain deep-learning something.' },
    ],
  },
  /* ---------------- TRANG 11 ---------------- */
  {
    n: 11,
    blocks: [
      {
        k: 'p',
        t: 'được phát biểu bằng những thao tác khó cho máy tính thực hiện. Cuốn sách này tập trung (gần như!) độc quyền vào các thuật toán có thể cài đặt một cách hợp lý trên một máy tính số chuẩn mực. Mỗi bước trong các thuật toán này hoặc được các ngôn ngữ lập trình phổ biến hỗ trợ trực tiếp (như số học, phép gán, vòng lặp, hoặc đệ quy) hoặc là điều bạn đã học cách làm (như sắp xếp, tìm kiếm nhị phân, duyệt cây, hoặc hát “n Bottles of Beer on the Wall”).',
      },
      { k: 'h2', t: '0.5 Mô tả thuật toán (Describing Algorithms)' },
      {
        k: 'p',
        t: 'Các kỹ năng cần để thiết kế và phân tích thuật toán một cách hiệu quả vướng chặt vào các kỹ năng cần để mô tả thuật toán một cách hiệu quả. Ít nhất là trong các lớp học của tôi, một mô tả đầy đủ của bất kỳ thuật toán nào có bốn thành phần:',
      },
      {
        k: 'ul',
        items: [
          '**What (Cái gì):** một đặc tả chính xác của bài toán mà thuật toán giải.',
          '**How (Nh thế nào):** một mô tả chính xác của bản thân thuật toán.',
          '**Why (Vì sao):** một chứng minh rằng thuật toán giải bài toán mà nó phải giải.',
          '**How fast (Nhanh cỡ nào):** một phân tích thời gian chạy của thuật toán.',
        ],
      },
      {
        k: 'p',
        t: 'Không cần thiết (thậm chí không nên) phát triển bốn thành phần này theo đúng thứ tự đó. Đặc tả bài toán, mô tả thuật toán, chứng minh đúng đắn, và phân tích thời gian thường tiến hoá đồng thời, với sự phát triển của mỗi thành phần cung cấp thông tin cho sự phát triển của các thành phần khác. Ví dụ, ta có thể cần tinh chỉnh mô tả bài toán để hỗ trợ một thuật toán nhanh hơn, hoặc sửa thuật toán để xử lý một trường hợp ranh mãnh trong chứng minh đúng đắn. Dầu vậy, trình bày các thành phần này riêng rẽ thường rõ ràng nhất cho người đọc.',
      },
      {
        k: 'p',
        t: 'Như với mọi bài viết, điều quan trọng là hướng mô tả của bạn tới đúng độc giả; tôi khuyến nghị viết cho một lập trình viên competent nhưng hoài nghi, người không thông minh bằng bạn. Hãy nghĩ đến chính bạn sáu tháng trước. Khi bạn phát triển bất kỳ thuật toán mới nào, bạn sẽ tự nhiên tích luỹ nhiều trực giác về bài toán và về cách thuật toán của bạn giải nó, và suy luận không hình thức của bạn sẽ được dẫn dắt bởi trực giác đó. Nhưng bất kỳ ai đọc thuật toán của bạn về sau, hoặc đoạn mã bạn suy ra từ nó, sẽ không chia sẻ trực giác hay kinh nghiệm của bạn. Compiler của bạn cũng không. Chính bạn sáu tháng sau cũng không. Tất cả những gì họ có là mô tả viết của bạn.',
      },
      {
        k: 'p',
        t: 'Ngay cả khi bạn không bao giờ phải giải thích thuật toán của mình cho ai khác, vẫn quan trọng phải phát triển chúng với một độc giả trong đầu. Cố gắng truyền đạt rõ ràng buộc bạn phải suy nghĩ rõ ràng hơn. Đặc biệt, viết cho một độc giả novice, người sẽ diễn giải lời bạn đúng y như đã viết, buộc bạn phải làm việc cặn kẽ từng chi tiết nhỏ, bất kể các ý tưởng mức cao của bạn lúc này có vẻ “hiển nhiên” hay “trực giác” đến đâu. Tương tự, viết cho một độc giả hoài nghi buộc bạn',
      },
    ],
  },
  /* ---------------- TRANG 12 ---------------- */
  {
    n: 12,
    blocks: [
      {
        k: 'p',
        t: 'phải phát triển các lập luận vững chắc cho tính đúng đắn và tính hiệu quả, thay vì tin vào trực giác hay trí thông minh của bạn.¹⁸',
      },
      {
        k: 'p',
        t: 'Tôi không thể nhấn mạnh điểm này đủ nhiều: **Công việc chính yếu của bạn với tư cách người thiết kế thuật toán là dạy người khác cách thuật toán của bạn hoạt động và vì sao.** Nếu bạn không thể truyền đạt các ý tưởng của mình cho những con người khác, chúng cũng như không tồn tại. Sản xuất mã thực thi đúng đắn và hiệu quả là một mục tiêu quan trọng nhưng thứ yếu. Thuyết phục bản thân, các giáo sư, các (ứng viên) chủ lao động, các đồng nghiệp, hoặc các sinh viên của bạn rằng bạn thông minh thì cùng lắm là mục tiêu thứ ba xa vời.',
      },
      { k: 'h3', t: 'Đặc tả bài toán (Specifying the Problem)' },
      {
        k: 'p',
        t: 'Trước khi ta thậm chí có thể bắt đầu phát triển một thuật toán mới, ta phải thống nhất về việc thuật toán của ta phải giải bài toán gì. Tương tự, trước khi ta thậm chí có thể bắt đầu mô tả một thuật toán, ta phải mô tả bài toán mà thuật toán phải giải.',
      },
      {
        k: 'p',
        t: 'Các bài toán thuật toán thường được trình bày bằng tiếng Anh chuẩn, theo các đối tượng thực tế, chứ không theo các đối tượng toán học hình thức. Việc của chúng ta, những người thiết kế thuật toán, là phát biểu lại các bài toán này theo các đối tượng toán học trừu tượng — số, mảng, danh sách, đồ thị, cây, v.v. — mà ta có thể suy luận hình thức về chúng. Ta cũng phải xác định xem phát biểu bài toán có mang ẩn giả định nào không, và phát biểu các giả định đó một cách tường minh. (Ví dụ, trong bài hát “n Bottles of Beer on the Wall”, n luôn là một số nguyên không âm.¹⁹)',
      },
      {
        k: 'p',
        t: 'Ta có thể cần tinh lọc đặc tả của mình khi phát triển thuật toán. Ví dụ, thuật toán của ta có thể yêu cầu một biểu diễn đầu vào cụ thể, hoặc tạo ra một biểu diễn đầu ra cụ thể, mà mô tả bài toán không hình thức ban đầu bỏ ngỏ. Hoặc thuật toán của ta có thể thực ra giải một bài toán tổng quát hơn bài ta ban đầu được yêu cầu giải. (Đây là một đặc điểm thường gặp của các thuật toán đệ quy.)',
      },
      {
        k: 'p',
        t: 'Đặc tả nên gồm vừa đủ chi tiết để người khác có thể dùng thuật toán của ta như một hộp đen, mà không biết thuật toán thực sự hoạt động ra sao hay vì sao. Đặc biệt, ta phải mô tả kiểu và ý nghĩa của từng tham số đầu vào, và chính xác cách đầu ra cuối cùng phụ thuộc vào các tham số đầu vào. Mặt khác, đặc tả của ta nên cố ý ẩn mọi chi tiết không cần thiết để dùng thuật toán như một hộp đen. *Hãy để điều không quan trọng thực sự trôi qua.*',
      },
      {
        k: 'p',
        t: 'Ví dụ, các thuật toán dạng lưới và nhân-đôi-chia-đôi đều giải cùng một bài toán: cho hai số nguyên không âm x và y, mỗi số được biểu diễn',
      },
      { k: 'fn', n: '18', t: 'Đặc biệt, tôi giả định rằng bạn là một người hoài nghi novice!' },
      {
        k: 'fn',
        n: '19',
        t: 'Tôi chưa từng nghe ai hát “√2 Bottles of Beer on the Wall.” Thỉnh thoảng tôi nghe các nhà lý thuyết tập hợp hát “ℵ₀ chai bia trên tường”, nhưng vì lý do nào đó họ luôn bỏ cuộc trước khi bài hát kết thúc.',
      },
    ],
  },
  /* ---------------- TRANG 13 ---------------- */
  {
    n: 13,
    blocks: [
      {
        k: 'p',
        t: 'như một mảng chữ số, hãy tính tích x · y, cũng được biểu diễn như một mảng chữ số. Với người dùng các thuật toán này, lựa chọn thuật toán nào là hoàn toàn không liên quan. Mặt khác, thuật toán thước-thẳng-và-compa Hy Lạp giải một bài toán khác, vì các giá trị đầu vào và đầu ra được biểu diễn bằng các đoạn thẳng thay vì các mảng chữ số.',
      },
      { k: 'h3', t: 'Mô tả thuật toán (Describing the Algorithm)' },
      {
        k: 'p',
        t: 'Chương trình máy tính là các biểu diễn cụ thể của thuật toán, nhưng thuật toán không phải là chương trình. Đúng hơn, thuật toán là các thủ tục cơ học trừu tượng có thể được cài đặt trong bất kỳ ngôn ngữ lập trình nào hỗ trợ các thao tác nguyên thuỷ nền tảng. Các chi tiết cú pháp dị biệt của ngôn ngữ lập trình ưa thích của bạn là hoàn toàn không liên quan; tập trung vào chúng sẽ chỉ làm bạn (và độc giả của bạn) xao nhãng khỏi điều thực sự đang diễn ra.²⁰ Một mô tả thuật toán tốt gần với điều ta nên viết trong các comment của một chương trình thực hơn là bản thân mã. *Mã là một phương tiện nghèo nàn để kể chuyện.*',
      },
      {
        k: 'p',
        t: 'Mặt khác, một mô tả văn xuôi tiếng Anh trơn cũng thường không phải ý tốt. Các thuật toán có nhiều cấu trúc thành ngữ — đặc biệt là các rẽ nhánh, vòng lặp, lời gọi hàm, và đệ quy — mà rất dễ bị văn xuôi không cấu trúc che khuất. Tiếng Anh khẩu ngữ đầy mơ hồ và sắc thái nghĩa, nhưng thuật toán phải được mô tả không mơ hồ nhất có thể. *Văn xuôi là một phương tiện nghèo nàn cho sự chính xác.*',
      },
      {
        k: 'p',
        t: 'Theo ý kiến của tôi, cách rõ ràng nhất để trình bày một thuật toán là dùng một kết hợp **mã giả và tiếng Anh có cấu trúc**. Mã giả dùng cấu trúc của các ngôn ngữ lập trình hình thức và của toán học để chia thuật toán thành các bước nguyên thuỷ; bản thân các bước nguyên thuỷ có thể viết bằng ký hiệu toán học, tiếng Anh thuần, hoặc một hỗn hợp thích hợp của cả hai, tuỳ điều gì rõ ràng nhất. Mã giả viết tốt bộc lộ cấu trúc nội tại của thuật toán nhưng ẩn các chi tiết cài đặt không liên quan, khiến thuật toán dễ hiểu, dễ phân tích, dễ gỡ lỗi và dễ cài đặt hơn.',
      },
      {
        k: 'p',
        t: 'Bất cứ khi nào ta mô tả một thuật toán, mô tả của ta nên gồm mọi chi tiết cần thiết để đặc tả đầy đủ thuật toán, chứng minh tính đúng đắn của nó, và phân tích',
      },
      {
        k: 'fn',
        n: '20',
        t: 'Đây, tất nhiên, là một vấn đề niềm tin tôn giáo. Các nhà ngôn ngữ học tranh luận không ngừng về giả thuyết Sapir-Whorf, phát biểu (ít nhiều) rằng con người chỉ suy nghĩ trong các phạm trù mà ngôn ngữ của họ áp đặt. Theo một công thức cực đoan của nguyên lý này, một số khái niệm trong một ngôn ngữ đơn giản là không thể được người nói các ngôn ngữ khác hiểu, không chỉ vì tiến bộ công nghệ — làm sao dịch “jump the shark” hay “Fortnite streamer” sang tiếng Aramaic? — mà vì các khác biệt cấu trúc nội tại giữa các ngôn ngữ và văn hoá. Để có một cái nhìn hoài nghi hơn, xem The Language Instinct của Steven Pinker. Ý tưởng này admittedly có chút sức mạnh khi áp dụng cho các paradygm lập trình khác nhau. (Y combinator là gì nhỉ? Templates hoạt động ra sao? Abstract Factory là gì?) May thay, các khác biệt đó quá tinh tế để có bất kỳ ảnh hưởng nào đến nội dung cuốn sách này. Để có một phản ví dụ thuyết phục, xem luận án/chuyên khảo Functional Data Structures của Chris Okasaki và các hậu duệ gần đây hơn của nó.',
      },
    ],
  },
  /* ---------------- TRANG 14 ---------------- */
  {
    n: 14,
    blocks: [
      {
        k: 'p',
        t: 'thời gian chạy của nó. Đồng thời, nó nên loại trừ mọi chi tiết không cần thiết để đặc tả đầy đủ thuật toán, chứng minh tính đúng đắn của nó, và phân tích thời gian chạy của nó. *(Trượt.)* Ở mức thực tế hơn, mô tả của ta nên cho phép một lập trình viên competent nhưng hoài nghi, người chưa đọc cuốn sách này, nhanh chóng và đúng đắn cài đặt thuật toán trong ngôn ngữ lập trình ưa thích của họ, mà không cần hiểu vì sao nó hoạt động.',
      },
      {
        k: 'p',
        t: 'Tôi không muốn làm bạn chán với các quy tắc tôi theo khi viết mã giả, nhưng tôi phải cảnh báo một thói quen đặc biệt tai hại. **Đừng bao giờ mô tả các thao tác lặp lại một cách không hình thức**, kiểu “Làm [cái này] trước, rồi làm [cái kia] thứ hai, và cứ thế.” hay “Lặp quá trình này cho đến khi [điều gì đó]”. Như bất kỳ ai từng làm một trong những bài kiểm tra bực mình “Cái gì tiếp theo trong dãy này?” đã biết, mô tả vài bước đầu của một thuật toán nói lên rất ít hoặc không gì về điều xảy ra ở các bước sau. Nếu thuật toán của bạn có một vòng lặp, hãy viết nó như một vòng lặp, và mô tả tường minh điều xảy ra trong một lần lặp tuỳ ý. Tương tự, nếu thuật toán của bạn đệ quy, hãy viết nó đệ quy, và mô tả tường minh các biên giới trường hợp và điều xảy ra trong mỗi trường hợp.',
      },
      { k: 'h2', t: '0.6 Phân tích thuật toán (Analyzing Algorithms)' },
      {
        k: 'p',
        t: 'Chỉ viết ra một thuật toán và nói “Hãy xem!” là chưa đủ. Ta còn phải thuyết phục độc giả của mình (và bản thân!) rằng thuật toán thực sự làm điều nó phải làm, và rằng nó làm điều đó một cách hiệu quả.',
      },
      { k: 'h3', t: 'Tính đúng đắn (Correctness)' },
      {
        k: 'p',
        t: 'Trong một số bối cảnh ứng dụng, chương trình hành xử đúng phần lớn thời gian, trên mọi đầu vào “hợp lý”, là chấp nhận được. Không trong cuốn sách này; ta yêu cầu các thuật toán *luôn* đúng, với *mọi* đầu vào có thể. Hơn nữa, ta phải chứng minh rằng các thuật toán của mình đúng; tin vào bản năng, hoặc thử vài ca kiểm thử, là chưa đủ. Đôi khi tính đúng đắn thực sự hiển nhiên, đặc biệt với các thuật toán bạn đã thấy ở các khoá trước. Mặt khác, “hiển nhiên” quá thường là đồng nghĩa của “sai”. Phần lớn các thuật toán ta bàn trong khoá này cần công sức thực sự để chứng minh đúng. Đặc biệt, các chứng minh đúng đắn thường liên quan quy nạp. **Ta thích quy nạp. Quy nạp là bạn ta.**²¹',
      },
      {
        k: 'p',
        t: 'Tất nhiên, trước khi ta có thể chứng minh hình thức rằng thuật toán của mình làm điều nó phải làm, ta phải mô tả hình thức điều nó phải làm!',
      },
      { k: 'h3', t: 'Thời gian chạy (Running Time)' },
      {
        k: 'p',
        t: 'Cách phổ biến nhất để xếp hạng các thuật toán khác nhau cho cùng một bài toán là theo tốc độ chạy của chúng. Lý tưởng nhất, ta muốn thuật toán nhanh nhất có thể cho bất kỳ',
      },
      { k: 'fn', n: '21', t: 'Nếu quy nạp không phải bạn của bạn, bạn sẽ gặp khó với cuốn sách này.' },
    ],
  },
  /* ---------------- TRANG 15 ---------------- */
  {
    n: 15,
    blocks: [
      {
        k: 'p',
        t: 'bài toán cụ thể nào. Trong nhiều bối cảnh ứng dụng, chương trình chạy hiệu quả phần lớn thời gian, trên mọi đầu vào “hợp lý”, là chấp nhận được. Không trong lớp này; ta yêu cầu các thuật toán luôn chạy hiệu quả, ngay cả trong trường hợp xấu nhất.',
      },
      {
        k: 'p',
        t: 'Nhưng ta đo thời gian chạy bằng cách nào? Như một ví dụ cụ thể, hát bài BottlesOfBeer(n) mất bao lâu? Điều này hiển nhiên là một hàm của giá trị đầu vào n, nhưng nó cũng phụ thuộc vào tốc độ hát của bạn. Một số ca sĩ có thể mất mười giây để hát một phiên; những người khác có thể mất hai mươi giây. Công nghệ còn mở rộng khả năng hơn nữa. Đọc bài hát qua điện báo dùng mã Morse có thể mất trọn một phút mỗi phiên. Tải một mp3 qua Web có thể mất một phần mười giây mỗi phiên. Nhân bản mp3 trong bộ nhớ chính của máy tính có thể chỉ mất vài microgiây mỗi phiên.',
      },
      {
        k: 'p',
        t: 'Điều quan trọng ở đây là thời gian hát thay đổi thế nào khi n tăng. Hát BottlesOfBeer(2n) cần khoảng gấp đôi thời gian hát BottlesOfBeer(n), bất kể công nghệ nào đang được dùng. Điều này được phản ánh trong thời gian hát tiệm cận Θ(n).',
      },
      {
        k: 'p',
        t: 'Ta có thể đo thời gian bằng cách đếm số lần thuật toán thực thi một chỉ dẫn nào đó hoặc đạt một cột mốc nào đó trong “mã”. Ví dụ, ta có thể nhận thấy từ “beer” được hát ba lần trong mọi phiên của BottlesOfBeer, nên số lần bạn hát “beer” là một chỉ báo tốt cho tổng thời gian hát. Với câu hỏi này, ta có thể đưa ra một câu trả lời chính xác: BottlesOfBeer(n) nhắc đến beer chính xác 3n + 3 lần.',
      },
      {
        k: 'p',
        t: 'Tiện thể, có rất nhiều bài hát khác có thời gian hát bậc hai. Bài này có lẽ quen thuộc với phần lớn người nói tiếng Anh:',
      },
      {
        k: 'code',
        lang: 'pseudo',
        t: `NDaysOfChristmas(gifts[2 .. n]):
  for i ← 1 to n
    hát “Ngày thứ i của Giáng sinh, tình yêu đích thực của tôi tặng tôi”
    for j ← i down to 2
      hát “j gifts[j]”
    if i > 1
      hát “và”
    hát “một con chim đa đa trong cây lê.”`,
      },
      {
        k: 'p',
        t: 'Đầu vào của NDaysOfChristmas là một danh sách n − 1 món quà, biểu diễn ở đây như một mảng. Khá dễ chứng tỏ thời gian hát là Θ(n²); đặc biệt, ca sĩ nhắc tên một món quà Σᵢ₌₁…ₙ i = n(n + 1)/2 lần (tính cả con chim đa đa trong cây lê). Cũng dễ thấy rằng trong n ngày Giáng sinh đầu tiên, tình yêu đích thực của tôi đã tặng tôi chính xác Σᵢ₌₁…ₙ Σⱼ₌₁…ᵢ j = n(n + 1)(n + 2)/6 = Θ(n³) món quà.',
      },
      {
        k: 'p',
        t: 'Các bài hát thời gian bậc hai khác gồm “Old MacDonald Had a Farm”, “There Was an Old Lady Who Swallowed a Fly”, “Hole in the Bottom of the Sea”, “Green Grow the Rushes O”, “The Rattlin’ Bog”, “The Court Of King Caractacus”, “The Barley-Mow”, “If I Were Not Upon the Stage”, “Star Trekkin’ ”, “Ist das nicht',
      },
    ],
  },
  /* ---------------- TRANG 16 ---------------- */
  {
    n: 16,
    blocks: [
      {
        k: 'p',
        t: 'ein Schnitzelbank?”,²² “Il Pulcino Pio”, “Minkurinn í hænsnakofanum”, “Echad Mi Yodea”, và “Το κοκοράκι”. Để có thêm ví dụ, hãy tham khảo đứa trẻ mẫu giáo ưa thích của bạn.',
      },
      {
        k: 'code',
        lang: 'french',
        title: 'Mã giả tiếng Pháp — Alouette',
        t: `Alouette(lapart[1 .. n]):
  Chantez « Alouette, gentille alouette, alouette, je te plumerais. »
  pour tout i de 1 á n
    Chantez « Je te plumerais lapart[i]. Je te plumerais lapart[i]. »
    pour tout j de i − 1 á bas á 1
      Chantez « Et lapart[j] ! Et lapart[j] ! »
  Chantez « Alouette, alouette, ooooooo! »
  Chantez « Alouette, gentille allouette, alouette, je te plumerais. »`,
      },
      {
        k: 'p',
        t: 'Một vài bài hát có thời gian hát kỳ lạ hơn nữa. Một ví dụ khá hiện đại là “The TELNET Song” của Guy Steele, bài mà thực sự mất thời gian Θ(2ⁿ) để hát n phiên đầu; Steele khuyến nghị n = 4. Cuối cùng, có một số bài hát không bao giờ kết thúc.²³',
      },
      {
        k: 'p',
        t: 'Ngoại trừ “The TELNET Song”, tất cả các bài hát này là các thuật toán lặp, diễn đạt như một tập nhỏ các vòng lặp lồng nhau, nên thời gian hát của chúng có thể tính dùng các tổng lồng nhau. Thời gian chạy của một thuật toán đệ quy được diễn đạt dễ dàng hơn như một hệ thức truy hồi. Ví dụ, thuật toán nhân nông dân có thể diễn đạt đệ quy như sau:',
      },
      {
        k: 'eq',
        t: 'x · y = ⎧ 0 nếu x = 0;  ⌊x/2⌋ · (y + y) nếu x chẵn;  ⌊x/2⌋ · (y + y) + y nếu x lẻ ⎨⎩',
      },
      {
        k: 'p',
        t: 'Cho T(x, y) ký hiệu số thao tác chẵn lẻ, cộng, và mediation cần để tính x · y. Hàm này thoả bất đẳng thức truy hồi T(x, y) ≤ T(⌊x/2⌋, 2y) + 2 với trường hợp cơ sở T(0, y) = 0. Các kỹ thuật mô tả trong chương tiếp theo kéo theo cận trên T(x, y) = O(log x).',
      },
      {
        k: 'p',
        t: 'Đôi khi thời gian chạy của một thuật toán phụ thuộc vào một cài đặt cụ thể của một cấu trúc dữ liệu hoặc chương trình con nền tảng nào đó. Ví dụ, thuật toán phân bổ Huntington–Hill ApportionCongress chạy trong thời gian O(N + R·I + (R − n)·E), trong đó N ký hiệu thời gian chạy của NewPriorityQueue, I ký hiệu thời gian chạy của Insert, và E ký hiệu thời gian chạy của ExtractMax. Dưới giả định hợp lý rằng R ≥ 2n (trung bình, mỗi tiểu bang nhận ít nhất hai dân biểu), ta có thể đơn giản cận này thành O(N + R(I + E)). Thời gian chạy chính xác phụ thuộc vào cài đặt của hàng đợi ưu tiên nền tảng. Cục Điều tra Dân số cài hàng đợi ưu tiên',
      },
      { k: 'fn', n: '22', t: 'Ja, das ist Otto von Schnitzelpusskrankengescheitmeyer!' },
      { k: 'fn', n: '23', t: 'They just go on and on, my friend. (Họ cứ tiếp diễn mãi thôi, bạn của tôi ạ.)' },
    ],
  },
  /* ---------------- TRANG 17 ---------------- */
  {
    n: 17,
    blocks: [
      {
        k: 'p',
        t: 'như một mảng không sắp xếp, cho ta N = I = Θ(1) và E = Θ(n), nên cài đặt ApportionCongress của Cục Điều tra Dân số chạy trong thời gian O(Rn). Tuy nhiên, nếu ta cài hàng đợi ưu tiên như một binary heap hoặc một mảng thứ tự heap, ta có N = Θ(1) và I = E = O(log n), nên toàn bộ thuật toán chạy trong thời gian O(R log n).',
      },
      {
        k: 'p',
        t: 'Cuối cùng, đôi khi ta quan tâm đến các tài nguyên tính toán khác ngoài thời gian, như không gian, số lần tung đồng xu, số cache hoặc page fault, số thông điệp liên tiến trình, hoặc số món quà tình yêu đích thực của tôi đã tặng tôi. Các tài nguyên này có thể phân tích dùng cùng các kỹ thuật dùng để phân tích thời gian chạy. Ví dụ, phép nhân dạng lưới hai số n chữ số cần không gian O(n²) nếu ta viết ra mọi tích riêng phần trước khi cộng chúng, nhưng chỉ O(n) nếu ta cộng chúng ngay khi tính.',
      },
      { k: 'h2', t: 'Bài tập (Exercises)' },
      {
        k: 'ex',
        n: '0',
        t: 'Mô tả và phân tích một thuật toán hiệu quả xác định, cho một thế hợp lệ của các quân cờ chuẩn trên một bàn cờ chuẩn, người chơi nào sẽ thắng ván cờ từ thế xuất phát đã cho nếu cả hai người chơi đều chơi hoàn hảo. [Gợi ý: Có một lời giải tầm thường một dòng!]',
      },
      {
        k: 'ex',
        n: '1',
        t: '(a) Nhận diện (hoặc viết) một bài hát cần thời gian Θ(n³) để hát n phiên đầu.\n(b) Nhận diện (hoặc viết) một bài hát cần thời gian Θ(n log n) để hát n phiên đầu.\n(c) Nhận diện (hoặc viết) một bài hát cần một lượng thời gian kỳ lạ nào khác để hát n phiên đầu.',
      },
      {
        k: 'ex',
        n: '2',
        t: 'Độc giả cẩn thận có thể phàn nàn rằng phân tích của chúng ta về các bài hát như “n Bottles of Beer on the Wall” hay “The n Days of Christmas” là quá đơn giản, vì các số lớn mất nhiều thời gian hát hơn các số nhỏ. Tổng quát hơn, vì chỉ có hữu hạn từ có một độ dài cho trước, các tập từ lớn hơn tất yếu chứa các từ dài hơn.²⁴ Ta có thể ước lượng thời gian hát chính xác hơn bằng cách đếm số âm tiết được hát, thay vì số từ.\n(a) Hát số nguyên n mất bao lâu?\n(b) Hát “n Bottles of Beer on the Wall” mất bao lâu?\n(c) Hát “The n Days of Christmas” mất bao lâu?\nNhư thường lệ, diễn đạt các câu trả lời của bạn dưới dạng O(f(n)) với một hàm f nào đó.',
      },
      {
        k: 'fn',
        n: '24',
        t: 'Ja, das ist das Subatomarteilchenbeschleunigungsnaturmäßigkeitsuntersuchungsmaschine!',
      },
    ],
  },
  /* ---------------- TRANG 18 ---------------- */
  {
    n: 18,
    blocks: [
      {
        k: 'ex',
        n: '3',
        t: 'Bài hát uống luỹ tiến “The Barley Mow” đã được hát khắp Quần đảo Anh trong nhiều thế kỷ. Bài hát có nhiều biến thể; Hình 0.6 chứa lời giả (pseudolyrics) cho một phiên bản truyền thống được hát ở Devon và Cornwall, trong đó vessel[i] là tên một bình chứa 2ⁱ ounce bia.²⁵',
      },
      {
        k: 'code',
        title: 'Hình 0.6 — “The Barley Mow”',
        lang: 'pseudo',
        t: `BarleyMow(n):
  “Here’s a health to the barley-mow, my brave boys,”
  “Here’s a health to the barley-mow!”
  “We’ll drink it out of the jolly brown bowl,”
  “Here’s a health to the barley-mow!”
  “Here’s a health to the barley-mow, my brave boys,”
  “Here’s a health to the barley-mow!”
  for i ← 1 to n
    “We’ll drink it out of the vessel[i], boys,”
    “Here’s a health to the barley-mow!”
    for j ← i downto 1
      “The vessel[j],”
      “And the jolly brown bowl!”
    “Here’s a health to the barley-mow!”
  “Here’s a health to the barley-mow, my brave boys,”
  “Here’s a health to the barley-mow!”`,
      },
      {
        k: 'ex',
        n: '3 (tt)',
        t: '(a) Giả sử mỗi tên vessel[i] là một từ đơn, và bạn có thể hát bốn từ mỗi giây. Bạn mất bao lâu để hát BarleyMow(n)? (Cho một cận tiệm cận chặt.)\n(b) Nếu bạn muốn hát bài này với các giá trị n lớn tuỳ ý, bạn sẽ phải tự bịa tên bình của mình. Để tránh lặp, các tên này phải dài dần khi n tăng. Giả sử vessel[n] có Θ(log n) âm tiết, và bạn hát sáu âm tiết mỗi giây. Giờ bạn mất bao lâu để hát BarleyMow(n)? (Cho một cận tiệm cận chặt.)',
      },
      {
        k: 'fn',
        n: '25',
        t: 'Trong thực tế, bài hát dùng một tập con của các bình sau; nipperkin, quarter-gill, half-a-gill, gill, quarter-pint, half-a-pint, pint, quart, pottle, gallon, half-anker, anker, firkin, half-barrel/kilderkin, barrel, hogshead, pipe/butt, tun, well, river, và ocean. Với một vài ngoại lệ (đặc biệt ở cuối), mọi bình trong danh sách này có gấp đôi thể tích bình liền trước. Các phiên bản Ireland và Scotland của bài hát có lời hơi khác, và họ thường chuyển sang người (barmaid, landlord, drayer, v.v.) sau “gallon”. Một phiên bản sớm của bài hát nhan đề “Give us once a drink” xuất hiện trong vở Jack Drum’s Entertainment (or the Comedie of Pasquill and Katherine) do John Marston viết khoảng năm 1600. (“Giue vs once a drinke for and the black bole. Sing gentle Butler bally moy!”) Có một số bất đồng về việc Marston có viết “high Dutch Song” riêng cho vở kịch hay không, liệu “bally moy” là một nghe nhầm (mondegreen) của “barley mow” hay ngược lại, hay thực ra chúng có cùng một bài hát hay không. Những thảo luận này nên diễn ra bên n chai bia.',
      },
    ],
  },
  /* ---------------- TRANG 19 ---------------- */
  {
    n: 19,
    blocks: [
      {
        k: 'ex',
        n: '3 (tt)',
        t: '(c) Giả sử mỗi lần bạn nhắc tên một bình, bạn thực sự uống lượng bia tương ứng: một ounce cho jolly brown bowl, và 2ⁱ ounce cho mỗi vessel[i]. Giả định cho mục đích bài toán này rằng bạn ít nhất 21 tuổi, bạn sẽ uống chính xác bao nhiêu ounce bia nếu bạn hát BarleyMow(n)? (Cho một câu trả lời chính xác, không chỉ một cận tiệm cận.)',
      },
      {
        k: 'ex',
        n: '4',
        t: 'Nhắc lại rằng đầu vào của thuật toán Huntington–Hill ApportionCongress là một mảng P[1 .. n], trong đó P[i] là dân số tiểu bang thứ i, và một số nguyên R, tổng số dân biểu cần phân bổ. Đầu ra là một mảng r[1 .. n], trong đó r[i] là số dân biểu thuật toán phân bổ cho tiểu bang thứ i.\nCho P = Σᵢ₌₁…ₙ P[i] ký hiệu tổng dân số của cả nước, và cho r*ᵢ = R · P[i]/P ký hiệu số dân biểu lý tưởng của tiểu bang thứ i.\n(a) Chứng minh rằng r[i] ≥ ⌊r*ᵢ⌋ với mọi i.\n(b) Mô tả và phân tích một thuật toán tính chính xác cùng kết quả phân bổ hạ viện như ApportionCongress trong thời gian O(n log n). (Nhắc lại rằng thời gian chạy của ApportionCongress phụ thuộc R, mà R có thể lớn hơn n tuỳ ý.)\n(c) Nếu dân số một tiểu bang nhỏ so với các tiểu bang khác, số lý tưởng r*ᵢ dân biểu của nó có thể gần bằng không; do đó các tiểu bang tí hon bị over-represented (đại diện quá mức) bởi quá trình phân bổ Huntington–Hill. Đáng ngạc nhiên, điều này cũng có thể đúng với các tiểu bang rất lớn. Cho α = (1 + √2)/2 ≈ 1.20711. Chứng minh rằng với mọi ϵ > 0, tồn tại một đầu vào của ApportionCongress với maxᵢ P[i] = P[1], sao cho r[1] > (α − ϵ)·r*₁.\n(d) Bạn có thể cải thiện hằng số α ở câu trước không?',
      },
    ],
  },
];
