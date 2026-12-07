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
];
