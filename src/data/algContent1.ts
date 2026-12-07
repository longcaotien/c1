import type { AlgPage } from '../components/AlgRenderer';

/* =====================================================================
   CHƯƠNG 1 — RECURSION (Đệ quy) · sách Algorithms, Jeff Erickson
   Bản dịch tiếng Việt ĐẦY ĐỦ trang in 21–68 (bổ sung theo đợt)
   ===================================================================== */
export const ALG_PAGES_1: AlgPage[] = [
  /* ---------------- TRANG 21 ---------------- */
  {
    n: 21,
    blocks: [
      {
        k: 'quote',
        t: 'Việc điều khiển một lực lượng lớn cũng cùng nguyên tắc với việc điều khiển vài người: chỉ là vấn đề chia nhỏ quân số của họ.',
        by: 'Tôn Tử, The Art of War (khoảng 400 SCN), bản dịch Lionel Giles (1910)',
      },
      { k: 'quote', t: 'Cuộc đời ta bị băm vụn bởi những chi tiết…. Hãy đơn giản hóa, đơn giản hóa.', by: 'Henry David Thoreau, Walden (1854)' },
      {
        k: 'quote',
        t: 'Này, đừng hỏi tôi Voom là gì. Tôi sẽ chẳng bao giờ biết.\nNhưng, trời ơi! Phải nói rằng, nó dọn tuyết SẠCH lắm!',
        by: 'Dr. Seuss [Theodor Seuss Geisel], The Cat in the Hat Comes Back (1958)',
      },
      { k: 'quote', t: 'Làm việc khó trước. Việc dễ sẽ tự lo xong.', by: 'gán cho Dale Carnegie' },
      { k: 'h1', t: 'Chương 1 — Đệ quy (Recursion)' },
      { k: 'h2', t: '1.1 Phép quy gọn (Reductions)' },
      {
        k: 'p',
        t: '**Quy gọn (reduction)** là kỹ thuật phổ biến nhất dùng trong thiết kế thuật toán. Quy gọn bài toán X về bài toán Y nghĩa là viết một thuật toán cho X có dùng thuật toán cho Y như một *hộp đen* hay *chương trình con*. Điều cốt yếu là tính đúng đắn của thuật toán thu được cho X không được phụ thuộc theo bất kỳ cách nào vào cách thuật toán cho Y hoạt động. Điều duy nhất ta có thể giả định là hộp đen giải Y đúng đắn. Hoạt động bên trong hộp đen đơn giản là không phải việc của ta; chúng là vấn đề của người khác. Thường tốt nhất là nghĩ về hộp đen theo nghĩa đen như hoạt động thuần túy bằng phép màu.',
      },
      {
        k: 'p',
        t: 'Ví dụ, thuật toán nhân nông dân mô tả ở chương trước quy gọn bài toán nhân hai số nguyên dương tuỳ ý về ba bài toán đơn giản hơn: cộng, mediation (chia đôi), và kiểm tra chẵn lẻ. Thuật toán dựa trên một kiểu dữ liệu trừu tượng “số nguyên dương” hỗ trợ ba thao tác đó, nhưng tính đúng đắn của thuật toán nhân không',
      },
    ],
  },
  /* ---------------- TRANG 22 ---------------- */
  {
    n: 22,
    blocks: [
      {
        k: 'p',
        t: 'phụ thuộc vào biểu diễn dữ liệu chính xác (vạch đếm, thẻ đất sét, lục thập phân Babylon, quipu, que đếm, số La Mã, vị trí ngón tay, đá augrym, chữ số gobar, nhị phân, negabinary, mã Gray, tam phân cân bằng, phinary, tứ phân ảo, . . . ), hay vào các cài đặt chính xác của những thao tác đó.',
      },
      {
        k: 'p',
        t: 'Tất nhiên, thời gian chạy của thuật toán nhân phụ thuộc thời gian chạy của các thao tác cộng, mediation và chẵn lẻ, nhưng đó là một vấn đề riêng tách khỏi tính đúng đắn. Quan trọng nhất, ta có thể tạo một thuật toán nhân hiệu quả hơn chỉ bằng cách chuyển sang một biểu diễn số hiệu quả hơn (ví dụ từ vạch đếm sang ký pháp theo vị trí).',
      },
      {
        k: 'p',
        t: 'Tương tự, thuật toán Huntington–Hill quy gọn bài toán phân bổ Hạ viện về bài toán duy trì một hàng đợi ưu tiên hỗ trợ các thao tác Insert và ExtractMax. Kiểu dữ liệu trừu tượng “hàng đợi ưu tiên” là một hộp đen; tính đúng đắn của thuật toán phân bổ không phụ thuộc vào bất kỳ cấu trúc dữ liệu hàng đợi ưu tiên cụ thể nào. Tất nhiên, thời gian chạy của thuật toán phân bổ phụ thuộc thời gian chạy của các thuật toán Insert và ExtractMax, nhưng đó là vấn đề riêng tách khỏi tính đúng đắn của thuật toán. Vẻ đẹp của phép quy gọn là ta có thể tạo một thuật toán phân bổ hiệu quả hơn bằng cách đơn giản thay vào một cấu trúc dữ liệu hàng đợi ưu tiên mới. Hơn nữa, người thiết kế cấu trúc dữ liệu đó không cần biết hay quan tâm rằng nó sẽ được dùng để phân bổ Hạ viện.',
      },
      {
        k: 'p',
        t: 'Khi ta thiết kế thuật toán, ta có thể không biết chính xác các khối xây dựng cơ bản mình dùng được cài đặt ra sao, hoặc các thuật toán của mình có thể được dùng như những khối xây dựng để giải các bài toán thậm chí lớn hơn như thế nào. Sự thiếu hiểu biết đó gây khó chịu cho nhiều người mới học, nhưng nó vừa không thể tránh khỏi vừa cực kỳ hữu ích. Ngay cả khi bạn biết chính xác các thành phần của mình hoạt động ra sao, giả vờ như không biết thường cực kỳ hữu ích.',
      },
      { k: 'h2', t: '1.2 Đơn giản hóa và Ủy thác (Simplify and Delegate)' },
      { k: 'p', t: 'Đệ quy là một loại phép quy gọn đặc biệt mạnh, có thể mô tả lỏng lẻo như sau:' },
      {
        k: 'ul',
        items: [
          'Nếu thể hiện đã cho của bài toán có thể giải trực tiếp, hãy giải nó trực tiếp.',
          'Ngược lại, quy gọn nó về một hoặc nhiều thể hiện đơn giản hơn của cùng bài toán.',
        ],
      },
      {
        k: 'p',
        t: 'Nếu sự tự tham chiếu gây rối, sẽ hữu ích khi tưởng tượng rằng *một người khác* sẽ giải các bài toán đơn giản hơn, đúng như bạn vẫn giả định với các loại phép quy gọn khác. Tôi thích gọi người khác đó là **Cô Tiên Đệ quy (Recursion Fairy)**. Nhiệm vụ duy nhất của bạn là đơn giản hóa bài toán gốc, hoặc giải nó trực tiếp khi việc đơn giản hóa là không cần thiết hoặc bất khả thi; Cô Tiên Đệ quy sẽ giải mọi bài toán con đơn giản hơn cho bạn, bằng Những Phương Pháp Không Phải Việc Của Bạn Nên Hãy Tránh Ra.',
      },
    ],
  },
  /* ---------------- TRANG 23 ---------------- */
  {
    n: 23,
    blocks: [
      {
        k: 'p',
        t: 'Những độc giả tinh tế về toán học có thể nhận ra Cô Tiên Đệ quy qua cái tên hình thức hơn của nó: **Giả thuyết quy nạp**.',
      },
      {
        k: 'p',
        t: 'Có một điều kiện kỹ thuật nhẹ nhàng phải được thoả để bất kỳ phương pháp đệ quy nào hoạt động đúng: không được có dãy vô hạn các phép quy gọn về các thể hiện ngày càng đơn giản hơn. Rốt cuộc, các phép quy gọn đệ quy phải dẫn tới một *trường hợp cơ sở* sơ cấp có thể giải bằng một phương pháp khác; nếu không, thuật toán đệ quy sẽ lặp vô hạn. Cách phổ biến nhất để thoả điều kiện này là quy gọn về một hoặc nhiều thể hiện *nhỏ hơn* của cùng bài toán. Ví dụ, nếu đầu vào gốc là một skreeble với n glurp, thì đầu vào của mỗi lời gọi đệ quy nên là một skreeble với ít hơn n glurp một cách chặt chẽ. Tất nhiên điều này bất khả thi nếu skreeble không có glurp nào — bạn không thể có số glurp âm; điều đó sẽ ngớ ngẩn! — nên trong trường hợp đó ta phải grindlebloff skreeble bằng một phương pháp khác.',
      },
      { k: 'p', t: 'Ta đã thấy một thể hiện của mẫu hình này trong thuật toán nhân nông dân, dựa trực tiếp trên đẳng thức sau.' },
      {
        k: 'eq',
        t: 'x · y = ⎧ 0 nếu x = 0;  ⌊x/2⌋ · (y + y) nếu x chẵn;  ⌊x/2⌋ · (y + y) + y nếu x lẻ ⎨⎩',
      },
      { k: 'p', t: 'Cùng đẳng thức đó có thể diễn đạt theo thuật toán như sau:' },
      {
        k: 'code',
        lang: 'pseudo',
        t: `Multiply(x, y):
  if x = 0
    return 0
  else
    x′ ← ⌊x/2⌋
    y′ ← y + y
    prod ← Multiply(x′, y′)        〈〈Đệ quy!〉〉
    if x is odd
      prod ← prod + y
    return prod`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — Multiply (nhân nông dân đệ quy)',
        t: `def multiply(x: int, y: int) -> int:
    if x == 0:
        return 0
    prod = multiply(x // 2, y + y)     # đệ quy!
    if x % 2 == 1:
        prod += y
    return prod`,
      },
      {
        k: 'p',
        t: 'Một người chép thư Ai Cập lười biếng có thể thực thi thuật toán này bằng cách tính x′ và y′, nhờ một người chép thư thấp cấp hơn nhân x′ với y′, rồi có thể cộng y vào câu trả lời của người chép thư cấp dưới. Bài toán của người cấp dưới đơn giản hơn vì x′ < x, và việc giảm lặp lại một số nguyên dương rốt cuộc dẫn tới 0. Người cấp dưới thực sự tính x′ · y′ ra sao không phải việc của người cấp trên (và cũng chẳng phải việc của bạn).',
      },
      {
        k: 'fn',
        n: '1',
        t: 'Hồi còn là sinh viên đại học, tôi gán đệ quy cho “các chú yêu tinh” thay vì Cô Tiên Đệ quy, tham chiếu câu chuyện của anh em nhà Grimm về một người thợ đóng giày già để dở công việc khi đi ngủ, rồi lúc thức dậy phát hiện các chú yêu tinh (“Wichtelmänner”) đã hoàn thành mọi thứ trong đêm. Ai từng trải nghiệm enthogenic nhiều hơn tôi có thể nhận ra những Rekursionswichtelmänner này như “những yêu tinh máy móc tự biến hình” của Terence McKenna.',
      },
    ],
  },
  /* ---------------- TRANG 24 ---------------- */
  {
    n: 24,
    blocks: [
      { k: 'h2', t: '1.3 Tháp Hà Nội (Tower of Hanoi)' },
      {
        k: 'p',
        t: 'Câu đố Tháp Hà Nội được xuất bản lần đầu — như một câu đố vật lý thực sự! — bởi thầy giáo kiêm nhà toán học giải trí người Pháp Éduoard Lucas năm 1883,² dưới bút danh “N. Claus (de Siam)” (một phép đảo chữ của “Lucas d’Amiens”). Năm sau, Henri de Parville mô tả câu đố bằng câu chuyện đáng kinh ngạc sau:³',
      },
      {
        k: 'boxquote',
        t: 'Trong ngôi đền lớn ở Benares⁴… bên dưới mái vòm đánh dấu trung tâm của thế giới, đặt một tấm đồng thau trên đó cắm ba cây kim cương, mỗi cây cao một cubit và dày bằng thân một con ong. Trên một trong những cây kim này, lúc sáng thế, Thượng đế đã đặt sáu mươi tư đĩa vàng ròng, đĩa lớn nhất tựa trên tấm đồng, và các đĩa khác nhỏ dần dần lên đến đĩa trên cùng. Đây là Tháp Brahma. Ngày và đêm không ngừng nghỉ, các tu sĩ chuyển các đĩa từ cây kim cương này sang cây kim cương khác theo các luật bất biến và cố định của Brahma, đòi hỏi tu sĩ trực ban không được chuyển quá một đĩa mỗi lần và phải đặt đĩa này lên một cây kim sao cho không có đĩa nhỏ hơn nào bên dưới nó. Khi sáu mươi tư đĩa đã được chuyển như vậy từ cây kim mà lúc sáng thế Thượng đế đã đặt chúng sang một trong các cây kim khác, tháp, đền, và các tu sĩ Brahmin alike sẽ vụn thành bụi, và giữa một tiếng sấm sét thế giới sẽ biến tan.',
      },
      { k: 'fig', id: 'fig1_1', cap: '**Hình 1.1.** Câu đố Tower of Hanoi: chuyển tháp 64 đĩa vàng từ cọc này sang cọc khác, không đĩa nào nằm trên đĩa nhỏ hơn.' },
      {
        k: 'p',
        t: 'Tất nhiên, với tư cách những nhà khoa học máy tính giỏi, bản năng đầu tiên của ta khi đọc câu chuyện này là thay hằng số gắn cứng 64 bằng biến n. Và vì phần lớn các bản vật lý của câu đố làm bằng gỗ thay vì kim cương và vàng, tôi sẽ gọi ba vị trí có thể cho các đĩa là các “cọc (peg)” thay vì',
      },
      { k: 'fn', n: '2', t: 'Lucas về sau khẳng định đã phát minh câu đố vào năm 1876.' },
      { k: 'fn', n: '3', t: 'Bản dịch tiếng Anh này lấy từ cuốn sách năm 1892 của W. W. Rouse Ball, Mathematical Recreations and Essays.' },
      {
        k: 'fn',
        n: '4',
        t: '“Ngôi đền lớn ở Benares” gần như chắc chắn là Đền Kashi Vishvanath ở Varanasi, Uttar Pradesh, Ấn Độ, nằm cách Hà Nội, Việt Nam khoảng 2400 km về phía tây–tây-bắc, nơi mà N. Claus hư cấu được cho là đã cư trú. Trùng hợp thay, quân đội Pháp xâm chiếm Hà Nội năm 1883, cùng năm Lucas phát hành câu đố của mình, rốt cuộc dẫn tới việc Hà Nội trở thành thủ phủ của Liên bang Đông Dương thuộc Pháp.',
      },
    ],
  },
  /* ---------------- TRANG 25 ---------------- */
  {
    n: 25,
    blocks: [
      {
        k: 'p',
        t: 'các “kim”. Làm thế nào ta chuyển một tháp n đĩa từ cọc này sang cọc khác, dùng một cọc thứ ba làm chỗ để tạm thỉnh thoảng, mà không bao giờ đặt một đĩa lên trên một đĩa nhỏ hơn?',
      },
      {
        k: 'p',
        t: 'Như N. Claus (de Siam) đã chỉ ra trong cuốn sách nhỏ kèm theo câu đố của ông, bí quyết giải câu đố này là *nghĩ đệ quy*. Thay vì cố giải toàn bộ câu đố cùng lúc, hãy tập trung vào việc chuyển mỗi đĩa lớn nhất. Ta không thể chuyển nó ngay đầu tiên, vì tất cả các đĩa khác đang cản đường. Vậy trước tiên ta phải chuyển n − 1 đĩa đó sang cọc thứ ba. Và rồi sau khi chuyển đĩa lớn nhất, ta phải chuyển n − 1 đĩa đó lại lên trên nó.',
      },
      {
        k: 'fig',
        id: 'fig1_2',
        cap: '**Hình 1.2.** Thuật toán Tower of Hanoi; hãy bỏ qua mọi thứ trừ đĩa dưới cùng: (1) đệ quy chuyển n−1 đĩa sang cọc tạm, (2) chuyển đĩa lớn nhất sang cọc đích, (3) đệ quy chuyển n−1 đĩa lên trên nó.',
      },
      {
        k: 'p',
        t: 'Vậy giờ tất cả những gì ta phải tìm ra là cách— **NO!! STOP!!** Thế thôi! Ta xong rồi! Ta đã quy gọn thành công bài toán Tháp Hà Nội n đĩa về hai thể hiện của bài toán Tháp Hà Nội (n − 1) đĩa, mà ta có thể hân hoan giao cho Cô Tiên Đệ quy — hoặc để mang ẩn dụ của Lucas xa hơn, giao cho các tu sĩ cấp dưới ở đền. Công việc của ta đã kết thúc. Nếu ta không tin các tu sĩ cấp dưới, ta đã không thuê họ; hãy để họ làm việc của mình trong yên bình.',
      },
      {
        k: 'p',
        t: 'Phép quy gọn của ta đưa ra một giả định tế nhị nhưng cực kỳ quan trọng: *Có một đĩa lớn nhất.* Thuật toán đệ quy của ta hoạt động với mọi số đĩa dương, nhưng sụp đổ khi n = 0. Ta phải xử lý trường hợp đó bằng một phương pháp khác. May thay, các tu sĩ ở Benares, vốn là những Phật tử tốt, khá điêu luyện trong việc chuyển không đĩa từ cọc này sang cọc khác trong chẳng chút thời gian, bằng cách không làm gì cả.',
      },
      {
        k: 'fig',
        id: 'fig1_3',
        cap: '**Hình 1.3.** Trường hợp cơ sở trống rỗng (vacuous base case) của thuật toán Tower of Hanoi: n = 0 — không có thìa.',
      },
      {
        k: 'p',
        t: 'Có thể cám dỗ khi nghĩ về cách tất cả những đĩa nhỏ hơn đó di chuyển — hoặc tổng quát hơn, điều gì xảy ra khi đệ quy được trải ra (unrolled) — nhưng thật sự, đừng làm thế. Với phần lớn các thuật toán đệ quy, trải đệ quy vừa không',
      },
    ],
  },
  /* ---------------- TRANG 26 ---------------- */
  {
    n: 26,
    blocks: [
      {
        k: 'p',
        t: 'cần thiết vừa không hữu ích. Nhiệm vụ duy nhất của ta là quy gọn thể hiện bài toán ta được giao về một hoặc nhiều thể hiện đơn giản hơn, hoặc giải bài toán trực tiếp nếu một phép quy gọn như vậy là bất khả thi. Thuật toán Tháp Hà Nội đệ quy của ta đúng đắn một cách tầm thường khi n = 0. Với mọi n ≥ 1, Cô Tiên Đệ quy chuyển đúng n − 1 đĩa trên cùng (nói hình thức hơn, Giả thuyết Quy nạp kéo theo rằng thuật toán đệ quy của ta chuyển đúng n − 1 đĩa trên cùng) nên thuật toán của ta đúng đắn.',
      },
      { k: 'p', t: 'Thuật toán Hanoi đệ quy được diễn đạt bằng mã giả ở Hình 1.4. Thuật toán chuyển một chồng n đĩa từ cọc nguồn (src) sang cọc đích (dst) dùng một cọc tạm thứ ba (tmp) làm chỗ để tạm. Hãy để ý rằng thuật toán đúng đắn không làm gì cả khi n = 0.' },
      {
        k: 'code',
        title: 'Hình 1.4 — Thuật toán đệ quy giải Tower of Hanoi',
        lang: 'pseudo',
        t: `Hanoi(n, src, dst, tmp):
  if n > 0
    Hanoi(n − 1, src, tmp, dst)      〈〈Đệ quy!〉〉
    move đĩa n từ src sang dst
    Hanoi(n − 1, tmp, dst, src)      〈〈Đệ quy!〉〉`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — Hanoi',
        t: `def hanoi(n: int, src: str, dst: str, tmp: str) -> None:
    if n > 0:
        hanoi(n - 1, src, tmp, dst)          # đệ quy!
        print(f"chuyển đĩa {n} từ {src} sang {dst}")
        hanoi(n - 1, tmp, dst, src)          # đệ quy!`,
      },
      {
        k: 'p',
        t: 'Cho T(n) ký hiệu số lần chuyển cần để dời n đĩa — thời gian chạy của thuật toán. Trường hợp cơ sở trống rỗng kéo theo T(0) = 0, và thuật toán đệ quy tổng quát hơn kéo theo T(n) = 2T(n − 1) + 1 với mọi n ≥ 1. Bằng cách viết ra vài giá trị đầu của T(n), ta dễ đoán rằng T(n) = 2ⁿ − 1; một chứng minh quy nạp thẳng thớm kéo theo đoán này đúng. Đặc biệt, chuyển một tháp 64 đĩa cần 2⁶⁴ − 1 = 18 446 744 073 709 551 615 lần chuyển riêng lẻ. Do đó, ngay cả với tốc độ ấn tượng một lần chuyển mỗi giây, các tu sĩ ở Benares sẽ làm việc khoảng **585 tỷ năm** (“plus de cinq milliards de siècles”) trước khi tháp, đền, và các tu sĩ Brahmin vụn thành bụi, và giữa một tiếng sấm thế giới biến tan.',
      },
      { k: 'h2', t: '1.4 Sắp xếp trộn (Mergesort)' },
      {
        k: 'p',
        t: 'Mergesort là một trong những thuật toán sắp xếp sớm nhất được thiết kế cho các máy tính lưu trữ chương trình đa dụng. Thuật toán được John von Neumann phát triển năm 1945, và mô tả chi tiết trong một ấn phẩm cùng Herman Goldstine năm 1947, như một trong những chương trình phi số đầu tiên cho EDVAC.⁵',
      },
      { k: 'p', t: '1. Chia mảng đầu vào thành hai mảng con kích thước gần bằng nhau.' },
      {
        k: 'fn',
        n: '5',
        t: 'Goldstine và von Neumann thực ra mô tả một biến thể không đệ quy ngày nay thường gọi là bottom-up mergesort. Khi ấy, các tập dữ liệu lớn được sắp bằng các máy chuyên dụng — hầu hết do IBM chế tạo — thao tác các thẻ đục lỗ dùng các biến thể của sắp xếp cơ số nhị phân. Von Neumann lập luận (thành công!) rằng vì EDVAC có thể sắp nhanh hơn các máy sắp chuyên dụng của IBM, “không cần can thiệp của con người hay thiết bị bổ sung”, EDVAC là một máy “đa dụng”, và các máy sắp xếp chuyên dụng không còn cần thiết.',
      },
    ],
  },
  /* ---------------- TRANG 27 ---------------- */
  {
    n: 27,
    blocks: [
      { k: 'p', t: '2. Đệ quy mergesort từng mảng con.' },
      { k: 'p', t: '3. Trộn các mảng con mới sắp thành một mảng đã sắp duy nhất.' },
      { k: 'fig', id: 'fig1_5', cap: '**Hình 1.5.** Một ví dụ mergesort trên SORTINGEXAMPLE: chia đôi (m = ⌊13/2⌋ = 6), đệ quy sắp nửa trái rồi nửa phải, cuối cùng trộn hai nửa đã sắp.' },
      {
        k: 'p',
        t: 'Bước đầu hoàn toàn tầm thường — chỉ chia đôi kích thước mảng — và ta có thể ủy thác bước hai cho Cô Tiên Đệ quy. Mọi công việc thực sự nằm ở bước trộn cuối cùng. Một mô tả đầy đủ của thuật toán cho ở Hình 1.6; để giữ cấu trúc đệ quy rõ ràng, tôi đã tách bước trộn thành một chương trình con độc lập. Thuật toán trộn cũng đệ quy — nhận diện phần tử đầu của mảng đầu ra, rồi đệ quy trộn phần còn lại của các mảng đầu vào.',
      },
      {
        k: 'code',
        title: 'Hình 1.6 — Mergesort',
        lang: 'pseudo',
        t: `MergeSort(A[1 .. n]):
  if n > 1
    m ← ⌊n/2⌋
    MergeSort(A[1 .. m])          〈〈Đệ quy!〉〉
    MergeSort(A[m + 1 .. n])      〈〈Đệ quy!〉〉
    Merge(A[1 .. n], m)

Merge(A[1 .. n], m):
  i ← 1; j ← m + 1
  for k ← 1 to n
    if j > n
      B[k] ← A[i]; i ← i + 1
    else if i > m
      B[k] ← A[j]; j ← j + 1
    else if A[i] < A[j]
      B[k] ← A[i]; i ← i + 1
    else
      B[k] ← A[j]; j ← j + 1
  for k ← 1 to n
    A[k] ← B[k]`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — MergeSort',
        t: `def merge_sort(A):
    n = len(A)
    if n > 1:
        m = n // 2
        merge_sort(A[:m])
        merge_sort(A[m:])
        A[:] = merge(A, m)

def merge(A, m):
    n = len(A)
    B = [None] * n
    i, j = 0, m
    for k in range(n):
        if j >= n:
            B[k] = A[i]; i += 1
        elif i >= m:
            B[k] = A[j]; j += 1
        elif A[i] < A[j]:
            B[k] = A[i]; i += 1
        else:
            B[k] = A[j]; j += 1
    return B`,
      },
      { k: 'h3', t: 'Tính đúng đắn (Correctness)' },
      {
        k: 'p',
        t: 'Để chứng minh thuật toán này đúng đắn, ta áp dụng người bạn cũ quy nạp hai lần, trước cho chương trình con Merge rồi cho thuật toán MergeSort mức đỉnh.',
      },
      {
        k: 'p',
        t: '**Bổ đề 1.1.** Merge trộn đúng đắn các mảng con A[1 .. m] và A[m + 1 .. n], giả sử các mảng con đó đã sắp xếp trong đầu vào.\n*Chứng minh:* Cho A[1 .. n] là mảng bất kỳ và m là số nguyên bất kỳ sao cho các mảng con A[1 .. m] và A[m + 1 .. n] đã sắp. Ta chứng minh rằng với mọi k từ 0 đến n, n − k − 1 lần lặp cuối của vòng lặp chính trộn đúng đắn A[i .. m] và A[j .. n] vào',
      },
    ],
  },
  /* ---------------- TRANG 28 ---------------- */
  {
    n: 28,
    blocks: [
      { k: 'p', t: 'B[k .. n]. Chứng minh tiến hành bằng quy nạp trên n − k + 1, số phần tử còn lại cần trộn.' },
      {
        k: 'p',
        t: 'Nếu k > n, thuật toán trộn đúng đắn hai mảng con rỗng bằng cách hoàn toàn không làm gì. (Đây là trường hợp cơ sở của chứng minh quy nạp.) Ngược lại, có bốn trường hợp cần xét cho lần lặp thứ k của vòng lặp chính.',
      },
      {
        k: 'ul',
        items: [
          'Nếu j > n, thì mảng con A[j .. n] rỗng, nên min(A[i .. m] ∪ A[j .. n]) = A[i].',
          'Nếu i > m, thì mảng con A[i .. m] rỗng, nên min(A[i .. m] ∪ A[j .. n]) = A[j].',
          'Ngược lại, nếu A[i] < A[j], thì min(A[i .. m] ∪ A[j .. n]) = A[i].',
          'Ngược lại, ta phải có A[i] ≥ A[j], và min(A[i .. m] ∪ A[j .. n]) = A[j].',
        ],
      },
      {
        k: 'p',
        t: 'Trong cả bốn trường hợp, B[k] được gán đúng đắn phần tử nhỏ nhất của A[i .. m] ∪ A[j .. n]. Trong hai trường hợp có phép gán B[k] ← A[i], Cô Tiên Đệ quy trộn đúng đắn — xin lỗi, ý tôi là Giả thuyết Quy nạp kéo theo rằng n − k lần lặp cuối của vòng lặp chính trộn đúng đắn A[i + 1 .. m] và A[j .. n] vào B[k + 1 .. n]. Tương tự, trong hai trường hợp kia, Cô Tiên Đệ quy cũng trộn đúng đắn phần còn lại của các mảng con. □',
      },
      {
        k: 'p',
        t: '**Định lý 1.2.** MergeSort sắp xếp đúng đắn mọi mảng đầu vào A[1 .. n].\n*Chứng minh:* Ta chứng minh định lý bằng quy nạp trên n. Nếu n ≤ 1, thuật toán đúng đắn không làm gì. Ngược lại, Cô Tiên Đệ quy sắp đúng đắn — xin lỗi, ý tôi là giả thuyết quy nạp kéo theo rằng thuật toán của ta sắp đúng đắn hai mảng con nhỏ hơn A[1 .. m] và A[m + 1 .. n], sau đó chúng được Merge đúng đắn thành một mảng đã sắp duy nhất (bởi Bổ đề 1.1). □',
      },
      { k: 'h3', t: 'Phân tích (Analysis)' },
      {
        k: 'p',
        t: 'Vì thuật toán MergeSort đệ quy, thời gian chạy của nó được diễn đạt tự nhiên như một hệ thức truy hồi. Merge rõ ràng mất thời gian O(n), vì nó là một vòng for đơn giản với công việc hằng số mỗi lần lặp. Ta thu được ngay hệ thức truy hồi sau cho MergeSort:',
      },
      { k: 'eq', t: 'T(n) = T(⌈n/2⌉) + T(⌊n/2⌋) + O(n).' },
      {
        k: 'p',
        t: 'Như trong phần lớn các hệ thức chia-để-trị, ta có thể an toàn bỏ các sàn và trần (bằng một kỹ thuật gọi là *phép biến đổi miền (domain transformations)* mô tả sau trong chương này), cho ta hệ thức đơn giản hơn T(n) = 2T(n/2) + O(n). Trường hợp “mọi mức bằng nhau” của phương pháp cây đệ quy (cũng mô tả sau trong chương) kéo theo ngay nghiệm dạng đóng T(n) = O(n log n). Ngay cả khi bạn (chưa) quen với cây đệ quy, bạn có thể kiểm chứng nghiệm T(n) = O(n log n) bằng quy nạp.',
      },
    ],
  },
  /* ---------------- TRANG 29 ---------------- */
  {
    n: 29,
    blocks: [
      { k: 'h2', t: '1.5 Sắp xếp nhanh (Quicksort)' },
      {
        k: 'p',
        t: 'Quicksort là một thuật toán sắp xếp đệ quy khác, được Tony Hoare khám phá năm 1959 và xuất bản lần đầu năm 1961. Trong thuật toán này, công việc khó là chia mảng thành các tập con sao cho việc trộn kết quả cuối là tầm thường.',
      },
      {
        k: 'ul',
        items: [
          'Chọn một phần tử chốt (pivot) từ mảng.',
          'Phân hoạch (partition) mảng thành ba mảng con chứa các phần tử nhỏ hơn chốt, bản thân phần tử chốt, và các phần tử lớn hơn chốt.',
          'Đệ quy quicksort mảng con đầu và mảng con cuối.',
        ],
      },
      {
        k: 'fig',
        id: 'fig1_7',
        cap: '**Hình 1.7.** Một ví dụ quicksort trên SORTINGEXAMPLE: chọn pivot P, phân hoạch thành {nhỏ hơn} P {lớn hơn}, rồi đệ quy hai bên.',
      },
      {
        k: 'p',
        t: 'Một mô tả chi tiết hơn của thuật toán cho ở Hình 1.8. Trong chương trình con Partition tách riêng, tham số đầu vào p là chỉ số của phần tử chốt trong mảng chưa sắp; chương trình con phân hoạch mảng và trả về chỉ số mới của chốt. Có nhiều thuật toán phân hoạch hiệu quả khác nhau; thuật toán tôi trình bày ở đây được gán cho Nico Lomuto.⁶ Biến ℓ đếm số phần tử trong mảng ℓess (nhỏ hơn) phần tử chốt.',
      },
      {
        k: 'code',
        title: 'Hình 1.8 — Quicksort',
        lang: 'pseudo',
        t: `QuickSort(A[1 .. n]):
  if (n > 1)
    chọn một phần tử chốt A[p]
    r ← Partition(A, p)
    QuickSort(A[1 .. r − 1])      〈〈Đệ quy!〉〉
    QuickSort(A[r + 1 .. n])      〈〈Đệ quy!〉〉

Partition(A[1 .. n], p):
  swap A[p] ↔ A[n]
  ℓ ← 0                           〈〈# phần tử < chốt〉〉
  for i ← 1 to n − 1
    if A[i] < A[n]
      ℓ ← ℓ + 1
      swap A[ℓ] ↔ A[i]
  swap A[1] ↔ A[ℓ + 1]
  return ℓ + 1`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — QuickSort (phân hoạch Lomuto)',
        t: `def quick_sort(A, lo=0, hi=None):
    if hi is None:
        hi = len(A) - 1
    if lo < hi:
        r = partition(A, lo, hi)
        quick_sort(A, lo, r - 1)        # đệ quy!
        quick_sort(A, r + 1, hi)        # đệ quy!

def partition(A, lo, hi):
    A[hi], A[lo] = A[lo], A[hi]         # đưa chốt về cuối
    pivot = A[hi]
    l = 0                               # số phần tử < chốt
    for i in range(lo, hi):
        if A[i] < pivot:
            A[lo + l], A[i] = A[i], A[lo + l]
            l += 1
    A[lo + l], A[hi] = A[hi], A[lo + l]
    return lo + l`,
      },
      { k: 'h3', t: 'Tính đúng đắn (Correctness)' },
      {
        k: 'p',
        t: 'Giống như mergesort, chứng minh QuickSort đúng đắn cần hai chứng minh quy nạp riêng rẽ: một để chứng minh Partition phân hoạch đúng đắn mảng, và',
      },
      {
        k: 'fn',
        n: '6',
        t: 'Hoare đề xuất một thuật toán phân hoạch “hai chiều” phức tạp hơn có một vài lợi thế thực tiễn so với thuật toán của Lomuto. Mặt khác, thuật toán phân hoạch của Hoare là một trong những nơi các lỗi sai-số-một (off-by-one) đi đến chỗ chết.',
      },
    ],
  },
  /* ---------------- TRANG 30 ---------------- */
  {
    n: 30,
    blocks: [
      {
        k: 'p',
        t: 'cái kia để chứng minh QuickSort sắp đúng đắn giả sử Partition đúng đắn. Để chứng minh Partition đúng đắn, ta cần chứng minh bất biến vòng lặp sau: Tại cuối mỗi lần lặp của vòng lặp chính, mọi thứ trong mảng con A[1 .. ℓ] đều ℓess (nhỏ hơn) A[n], và không gì trong mảng con A[ℓ + 1 .. i] nhỏ hơn A[n]. Tôi để lại các chi tiết thẳng thớm nhưng tẻ nhạt còn lại như bài tập cho độc giả.',
      },
      { k: 'h3', t: 'Phân tích (Analysis)' },
      {
        k: 'p',
        t: 'Phân tích của quicksort cũng tương tự mergesort. Partition rõ ràng chạy trong thời gian O(n), vì nó là một vòng for đơn giản với công việc hằng số mỗi lần lặp. Với QuickSort, ta thu được một hệ thức truy hồi phụ thuộc r, hạng của phần tử chốt được chọn:',
      },
      { k: 'eq', t: 'T(n) = T(r − 1) + T(n − r) + O(n).' },
      {
        k: 'p',
        t: 'Nếu bằng cách nào đó ta luôn chọn chốt là phần tử trung vị của mảng A, ta sẽ có r = ⌈n/2⌉, hai bài toán con sẽ gần bằng nhau nhất có thể, hệ thức trở thành T(n) = 2T(⌈n/2⌉ − 1) + O(n) ≤ 2T(n/2) + O(n), và ta có T(n) = O(n log n) bằng phương pháp cây đệ quy.',
      },
      {
        k: 'p',
        t: 'Thật vậy, như ta sẽ thấy sau trong chương này, ta thực sự có thể định vị phần tử trung vị trong một mảng chưa sắp trong thời gian tuyến tính, nhưng thuật toán khá phức tạp, và hằng số ẩn trong ký hiệu O(·) đủ lớn để khiến thuật toán sắp xếp kết quả không thực tế. Trong thực tế, phần lớn lập trình viên bằng lòng với thứ gì đó đơn giản, như chọn phần tử đầu hoặc cuối của mảng. Trong trường hợp này, r có thể nhận mọi giá trị giữa 1 và n, nên ta có T(n) = max₁≤r≤n [T(r − 1) + T(n − r)] + O(n). Trong trường hợp xấu nhất, hai bài toán con hoàn toàn mất cân bằng — hoặc r = 1 hoặc r = n — và hệ thức trở thành T(n) ≤ T(n − 1) + O(n). Nghiệm là T(n) = O(n²).',
      },
      {
        k: 'p',
        t: 'Một heuristic phổ biến khác gọi là “trung vị của ba (median of three)” — chọn ba phần tử (thường ở đầu, giữa, và cuối mảng), và lấy trung vị của ba phần tử đó làm chốt. Mặc dù heuristic này hơi hiệu quả hơn trong thực tế so với chỉ chọn một phần tử, đặc biệt khi mảng đã (gần) sắp, ta vẫn có thể có r = 2 hoặc r = n − 1 trong trường hợp xấu nhất. Với heuristic trung vị của ba, hệ thức trở thành T(n) ≤ T(1) + T(n − 2) + O(n), mà nghiệm vẫn là T(n) = O(n²).',
      },
      {
        k: 'p',
        t: 'Trực giác mà nói, phần tử chốt nên “thường thường” rơi vào đâu đó giữa mảng, chẳng hạn giữa n/10 và 9n/10. Quan sát này gợi ý rằng',
      },
    ],
  },
  /* ---------------- TRANG 31 ---------------- */
  {
    n: 31,
    blocks: [
      {
        k: 'p',
        t: 'thời gian chạy trường hợp trung bình nên là O(n log n). Mặc dù trực giác này thực sự đúng, nó đúng chỉ dưới giả định hoàn toàn không thực tế rằng mọi hoán vị của mảng đầu vào đều đồng khả năng. Dữ liệu thế giới thực có thể ngẫu nhiên, nhưng nó không ngẫu nhiên theo bất kỳ cách nào bạn có thể dự đoán trước, và chắc chắn không đồng nhất!⁷',
      },
      { k: 'p', t: 'Thỉnh thoảng người ta xem xét thời gian chạy “trường hợp tốt nhất” vì lý do nào đó. Chúng ta sẽ không.' },
      { k: 'h2', t: '1.6 Mẫu hình (The Pattern)' },
      {
        k: 'p',
        t: 'Cả mergesort và quicksort đều theo một mẫu hình ba bước tổng quát gọi là **chia để trị (divide and conquer)**:',
      },
      {
        k: 'ul',
        items: [
          'Chia thể hiện đã cho của bài toán thành nhiều thể hiện nhỏ hơn độc lập.',
          'Ủy thác mỗi thể hiện nhỏ hơn cho Cô Tiên Đệ quy.',
          'Kết hợp các lời giải của các thể hiện nhỏ hơn thành lời giải cuối cho thể hiện đã cho.',
        ],
      },
      {
        k: 'p',
        t: 'Nếu kích thước của bất kỳ thể hiện nào rơi xuống dưới một ngưỡng hằng số nào đó, ta từ bỏ đệ quy và giải bài toán trực tiếp, bằng vét cạn, trong thời gian hằng số. Chứng minh một thuật toán chia-để-trị đúng đắn hầu như luôn đòi hỏi quy nạp. Phân tích thời gian chạy đòi hỏi thiết lập và giải một hệ thức truy hồi, mà thường (nhưng đáng tiếc không luôn luôn!) có thể giải dùng cây đệ quy.',
      },
      { k: 'h2', t: '1.7 Cây đệ quy (Recursion Trees)' },
      {
        k: 'p',
        t: 'Vậy những “cây đệ quy” tôi cứ nhắc đến là gì? Cây đệ quy là một công cụ hình ảnh đơn giản, tổng quát để giải các hệ thức truy hồi chia-để-trị. Một cây đệ quy là một cây có gốc với một nút cho mỗi bài toán con đệ quy. Giá trị của mỗi nút là lượng thời gian chi cho bài toán con tương ứng *không kể các lời gọi đệ quy*. Do đó, tổng thời gian chạy của thuật toán là tổng giá trị của mọi nút trong cây.',
      },
      {
        k: 'p',
        t: 'Để làm ý tưởng này cụ thể hơn, tưởng tượng một thuật toán chia-để-trị chi thời gian O(f(n)) cho công việc không đệ quy, rồi thực hiện r lời gọi đệ quy, mỗi lời trên một bài toán kích thước n/c. Sai khác các hằng số (mà ta có thể',
      },
      {
        k: 'fn',
        n: '7',
        t: 'Mặt khác, nếu ta chọn chỉ số chốt p ngẫu nhiên đều, thì Quicksort chạy trong thời gian O(n log n) với xác suất cao, với mọi mảng đầu vào có thể. Khác biệt chìa khoá là tính ngẫu nhiên được điều khiển bởi thuật toán của ta, chứ không bởi đối thủ độc đoán toàn năng đưa ta dữ liệu đầu vào sau khi đọc mã của ta. Phân tích của randomized quicksort đáng tiếc nằm ngoài phạm vi cuốn sách này, nhưng bạn có thể tìm các ghi chú bài giảng liên quan tại http://algorithms.wtf/.',
      },
    ],
  },
  /* ---------------- TRANG 32 ---------------- */
  {
    n: 32,
    blocks: [
      {
        k: 'p',
        t: 'giấu trong ký hiệu O()), thời gian chạy của thuật toán này bị chi phối bởi hệ thức truy hồi',
      },
      { k: 'eq', t: 'T(n) = r·T(n/c) + f(n).' },
      {
        k: 'p',
        t: 'Gốc của cây đệ quy cho T(n) có giá trị f(n) và r con, mỗi con là gốc của một cây đệ quy (định nghĩa đệ quy) cho T(n/c). Tương đương, một cây đệ quy là một cây r-phân đầy đủ trong đó mỗi nút ở độ sâu d chứa giá trị f(n/cᵈ). (Cứ thoải mái giả định n là một lũy thừa nguyên của c, để n/cᵈ luôn nguyên, mặc dù thật ra điều này không quan trọng.)',
      },
      { k: 'p', t: 'Trong thực tế, tôi khuyến nghị vẽ ra hai hoặc ba mức đầu của cây, như ở Hình 1.9.' },
      {
        k: 'fig',
        id: 'fig1_9',
        cap: '**Hình 1.9.** Cây đệ quy cho hệ thức T(n) = r·T(n/c) + f(n): mỗi mức i có rⁱ nút giá trị f(n/cⁱ); cột phải là tổng từng mức, cộng lại cho T(n).',
      },
      {
        k: 'p',
        t: 'Các lá của cây đệ quy tương ứng với (các) trường hợp cơ sở của hệ thức. Vì ta chỉ tìm các cận tiệm cận, trường hợp cơ sở chính xác thực sự không quan trọng; ta có thể an toàn giả định T(n) = 1 với mọi n ≤ n₀, với n₀ là một hằng số dương tuỳ ý. Đặc biệt, ta có thể chọn bất cứ giá trị n₀ nào tiện nhất cho phân tích của mình. Với ví dụ này, tôi chọn n₀ = 1.',
      },
      {
        k: 'p',
        t: 'Giờ T(n) là tổng mọi giá trị trong cây đệ quy; ta có thể đánh giá tổng này bằng cách xét cây theo từng mức. Với mỗi số nguyên i, mức thứ i của cây có đúng rⁱ nút, mỗi nút giá trị f(n/cⁱ). Do đó,',
      },
      { k: 'eq', t: 'T(n) = Σᵢ₌₀…ᴸ rⁱ·f(n/cⁱ)   (Σ)', note: 'với L là độ sâu của cây.' },
      {
        k: 'p',
        t: 'Trường hợp cơ sở n₀ = 1 kéo theo ngay L = log_c n, vì n/cᴸ = n₀ = 1. Suy ra số lá trong cây đệ quy là chính xác rᴸ = r^(log_c n) = n^(log_c r). Do đó, số hạng cuối trong tổng theo mức (Σ) là n^(log_c r)·f(1) = O(n^(log_c r)), vì f(1) = O(1).',
      },
    ],
  },
  /* ---------------- TRANG 33 ---------------- */
  {
    n: 33,
    blocks: [
      { k: 'p', t: 'Có ba trường hợp phổ biến trong đó tổng theo mức (Σ) đặc biệt dễ đánh giá:' },
      {
        k: 'ul',
        items: [
          '**Giảm (Decreasing):** Nếu tổng là một chuỗi hình học giảm — mỗi số hạng nhỏ hơn số hạng trước một hằng số lần — thì T(n) = O(f(n)). Trong trường hợp này, tổng bị chi phối bởi giá trị tại gốc của cây đệ quy.',
          '**Bằng (Equal):** Nếu mọi số hạng trong tổng bằng nhau, ta có ngay T(n) = O(f(n)·L) = O(f(n)·log n). (Hằng số c tan biến vào ký hiệu O().)',
          '**Tăng (Increasing):** Nếu tổng là một chuỗi hình học tăng — mỗi số hạng lớn hơn số hạng trước một hằng số lần — thì T(n) = O(n^(log_c r)). Trong trường hợp này, tổng bị chi phối bởi số lá trong cây đệ quy.',
        ],
      },
      {
        k: 'p',
        t: 'Trong trường hợp thứ nhất và thứ ba, chỉ số hạng lớn nhất trong chuỗi hình học là quan trọng; mọi số hạng khác bị ký hiệu O(·) nuốt chửng. Trong trường hợp giảm, ta thậm chí không cần tính L; cận trên tiệm cận vẫn đúng ngay cả khi cây đệ quy vô hạn!',
      },
      {
        k: 'p',
        t: 'Ví dụ, nếu ta vẽ ra vài mức đầu của cây đệ quy cho hệ thức mergesort (đã đơn giản hoá) T(n) = 2T(n/2) + O(n), ta phát hiện mọi mức bằng nhau, điều này kéo theo ngay T(n) = O(n log n).',
      },
      {
        k: 'p',
        t: 'Kỹ thuật cây đệ quy cũng dùng được cho các thuật toán mà các bài toán con đệ quy có kích thước khác nhau. Như một ví dụ cực đoan, hệ thức trường hợp xấu nhất của quicksort T(n) = T(n−1) + T(1) + O(n) cho ta một cây đệ quy hoàn toàn mất cân bằng, trong đó một con của mỗi nút trong là một lá. Tổng theo mức không rơi vào bất kỳ categorie mặc định nào trong ba loại của ta, nhưng ta vẫn suy ra được nghiệm T(n) = O(n²) bằng cách quan sát rằng mọi giá trị mức nhiều nhất là n và có nhiều nhất n mức. (Hơn nữa, vì n/2 mức mỗi mức có giá trị ít nhất n/2, phân tích này có thể cải thiện nhiều nhất một hằng số lần, mà với mục đích của ta nghĩa là không chút nào.)',
      },
      {
        k: 'fig',
        id: 'fig1_10',
        cap: '**Hình 1.10.** Các cây đệ quy cho mergesort (trái: mọi mức bằng nhau) và quicksort trường hợp xấu nhất (phải: cây mất cân bằng, mỗi nút trong có một lá).',
      },
    ],
  },
  /* ---------------- TRANG 34 ---------------- */
  {
    n: 34,
    blocks: [
      { k: 'h3', t: 'Bỏ qua sàn và trần là ổn, thật đấy (Ignoring Floors and Ceilings Is Okay, Honest)' },
      {
        k: 'p',
        t: 'Độc giả cẩn thận có thể phản đối rằng phân tích của ta đã giấu một chi tiết quan trọng dưới thảm. Thời gian chạy của mergesort không thực sự tuân theo hệ thức T(n) = 2T(n/2) + O(n); xét cho cùng, kích thước đầu vào n có thể lẻ, và việc sắp một mảng kích thước 42½ hay 17⅞ có thể nghĩa là gì? Hệ thức mergesort thực tế hơi lộn xộn hơn:',
      },
      { k: 'eq', t: 'T(n) = T(⌈n/2⌉) + T(⌊n/2⌋) + O(n).' },
      {
        k: 'p',
        t: 'Chắc chắn, ta có thể kiểm tra T(n) = O(n log n) dùng quy nạp, nhưng các tính toán cần thiết sẽ kinh khủng. May thay, có một kỹ thuật đơn giản để loại các sàn và trần, gọi là **phép biến đổi miền (domain transformation)**.',
      },
      {
        k: 'ul',
        items: [
          'Trước tiên, ta ước lượng quá T(n), một lần bằng cách giả vờ hai kích thước bài toán con bằng nhau, và một lần nữa để khử trần: T(n) ≤ 2T(⌈n/2⌉) + n ≤ 2T(n/2 + 1) + n.⁸',
          'Thứ hai, ta định nghĩa một hàm mới S(n) = T(n + α), chọn hằng số α sao cho S(n) thoả hệ thức đơn giản hơn dạng S(n) ≤ 2S(n/2) + O(n). Để tìm hằng số α đúng, ta suy ra một hệ thức cho S từ hệ thức đã cho cho T:',
        ],
      },
      {
        k: 'code',
        lang: 'pseudo',
        t: `S(n)  = T(n + α)                [định nghĩa S]
     ≤ 2T(n/2 + α/2 + 1) + n + α   [hệ thức cho T]
     = 2S(n/2 − α/2 + 1) + n + α   [định nghĩa S]`,
      },
      {
        k: 'p',
        t: 'Đặt α = 2 đơn giản hoá hệ thức này thành S(n) ≤ 2S(n/2) + n + 2, đúng điều ta muốn.',
      },
      {
        k: 'ul',
        items: [
          'Cuối cùng, phương pháp cây đệ quy kéo theo S(n) = O(n log n), và do đó T(n) = S(n − 2) = O((n − 2)·log(n − 2)) = O(n log n), đúng như đã hứa.',
        ],
      },
      {
        k: 'p',
        t: 'Các phép biến đổi miền tương tự có thể dùng để loại sàn, trần, và thậm chí các số hạng bậc thấp khỏi bất kỳ hệ thức chia-để-trị nào. Nhưng giờ ta đã nhận ra điều này, ta không cần bận tâm mài qua các chi tiết thêm lần nào nữa! Từ giờ trở đi, đối mặt với bất kỳ hệ thức chia-để-trị nào, tôi sẽ lặng lẽ quét sàn và trần và các số hạng bậc thấp xuống thảm, và tôi khuyến khích bạn làm tương tự.',
      },
      {
        k: 'fn',
        n: '8',
        t: 'Về mặt hình thức, ta đang xem T như một hàm trên các số thực, không chỉ các số nguyên, thoả hệ thức đã cho với trường hợp cơ sở T(n) = C với mọi n ≤ n₀, với các số thực C ≥ 0 và n₀ > 0 nào đó mà giá trị không quan trọng. Nếu n tình cờ là số nguyên, thì T(n) trùng với thời gian chạy của một thuật toán trên đầu vào kích thước n, nhưng điều đó cũng chẳng quan trọng.',
      },
    ],
  },
  /* ---------------- TRANG 35 ---------------- */
  {
    n: 35,
    blocks: [
      { k: 'h2', t: '1.8 Chọn phần tử thời gian tuyến tính (Linear-Time Selection)' },
      {
        k: 'p',
        t: 'Trong thảo luận về quicksort, tôi đã khẳng định qua loa rằng ta có thể tìm trung vị của một mảng chưa sắp trong thời gian tuyến tính. Thuật toán đầu tiên như vậy được Manuel Blum, Bob Floyd, Vaughan Pratt, Ron Rivest, và Bob Tarjan khám phá vào đầu những năm 1970. Thuật toán của họ thực ra giải bài toán tổng quát hơn là chọn phần tử lớn thứ k trong một mảng n phần tử, cho trước mảng và số nguyên k làm đầu vào, dùng một biến thể của một thuật toán gọi là **quickselect** hay **quicksort một tay**. Quickselect được Tony Hoare mô tả lần đầu năm 1961, đúng trên cùng trang nơi ông xuất bản quicksort lần đầu.',
      },
      {
        k: 'p',
        t: 'Thuật toán quickselect tổng quát chọn một phần tử chốt, phân hoạch mảng dùng cùng chương trình con Partition như QuickSort, rồi đệ quy tìm kiếm chỉ một trong hai mảng con. Quan trọng là, tính đúng đắn của thuật toán này không phụ thuộc vào cách chọn chốt.',
      },
      {
        k: 'code',
        lang: 'pseudo',
        t: `QuickSelect(A[1 .. n], k):
  if n = 1
    return A[1]
  else
    chọn một phần tử chốt A[p]
    r ← Partition(A[1 .. n], p)
    if k < r
      return QuickSelect(A[1 .. r − 1], k)      〈〈Đệ quy!〉〉
    else if k > r
      return QuickSelect(A[r + 1 .. n], k − r)  〈〈Đệ quy!〉〉
    else
      return A[r]`,
      },
      {
        k: 'code',
        lang: 'python',
        title: 'Bản cài đặt Python — QuickSelect',
        t: `def quick_select(A, k, lo=0, hi=None):
    hi = len(A) - 1 if hi is None else hi
    if lo == hi:
        return A[lo]
    p = lo                                  # chọn chốt tuỳ ý
    r = partition(A, lo, hi)                # như QuickSort (Lomuto)
    if k < r:
        return quick_select(A, k, lo, r - 1)
    elif k > r:
        return quick_select(A, k, r + 1, hi)
    else:
        return A[r]`,
      },
      {
        k: 'p',
        t: 'Thời gian chạy trường hợp xấu nhất của thuật toán QuickSelect của Hoare tuân theo một hệ thức tương tự QuickSort. Ta không biết giá trị của r hay ta sẽ đệ quy tìm mảng con nào trong hai mảng, nên ta cứ giả định điều xấu nhất.',
      },
      { k: 'eq', t: 'T(n) ≤ max₁≤r≤n max{T(r − 1), T(n − r)} + O(n)' },
      {
        k: 'p',
        t: 'Ta có thể đơn giản hoá hệ thức đôi chút bằng cách cho ℓ ký hiệu độ dài của bài toán con đệ quy: T(n) ≤ max₀≤ℓ≤n−1 T(ℓ) + O(n). Nếu phần tử chốt được chọn luôn là phần tử nhỏ nhất hoặc lớn nhất trong mảng, hệ thức đơn giản thành T(n) = T(n − 1) + O(n), kéo theo T(n) = O(n²). (Cây đệ quy cho hệ thức này chỉ là một đường đơn giản.)',
      },
      {
        k: 'p',
        t: 'Ta có thể tránh hành vi trường hợp xấu nhất bậc hai này nếu bằng cách nào đó chọn được một chốt tốt một cách màu nhiệm, nghĩa là ℓ ≤ αn với một hằng số α < 1 nào đó. Trong',
      },
    ],
  },
];
