export interface LatexSectionItem26 {
  id: string;
  pageNumber: string;
  title: string;
  subtitle: string;
  latexCode: string;
}

/* ==========================================================================
   BẢN LaTeX ĐẦY ĐỦ — HÓA HỌC CHƯƠNG 26: CARBOXYLIC ACIDS AND THEIR DERIVATIVES
   (Cambridge International AS & A Level Chemistry) — bản tiếng Việt, KHÔNG CẮT BỚT
   ========================================================================== */

export const LATEX_PREAMBLE_26 = String.raw`% ==========================================================================
% HÓA HỌC — CAMBRIDGE INTERNATIONAL A LEVEL, CHƯƠNG 26
% Carboxylic acids and their derivatives — bản tiếng Việt đầy đủ (tr. 393-399)
% ==========================================================================
\documentclass[11pt,a4paper]{article}

\usepackage[utf8]{inputenc}
\usepackage[T5]{fontenc}
\usepackage[vietnamese]{babel}
\usepackage{lmodern}
\usepackage{microtype}
\usepackage[a4paper,top=2cm,bottom=2.2cm,left=2.2cm,right=2.2cm]{geometry}

\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{array}
\usepackage[dvipsnames,svgnames,x11names]{xcolor}
\usepackage[most]{tcolorbox}
\usepackage{chemfig}
\usepackage{mhchem}

% --- Màu chủ đạo Cambridge Chemistry ---
\definecolor{camRed}{HTML}{D33427}
\definecolor{camDark}{HTML}{B8291D}
\definecolor{camCream}{HTML}{F4EFE6}
\definecolor{camGreen}{HTML}{E8F0D8}

\newcommand{\sectionRed}[1]{{\color{camRed}\section*{#1}}}
\newcommand{\subsectionRed}[1]{{\color{camDark}\subsection*{#1}}}
\newtcolorbox{chemnote}{
  enhanced, breakable, colback=camCream, colframe=camRed,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt
}
\newtcolorbox{chemcallout}[1]{
  enhanced, breakable, colback=red!8, colframe=camRed,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt,
  title={\bfseries #1}
}
\newtcolorbox{chemquestion}[1]{
  enhanced, breakable, colback=camCream, colframe=brown!60!black,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt,
  title={\bfseries CÂU HỎI #1}
}

\usepackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrulewidth}{0pt}
\fancyfoot[C]{\thepage}
\fancyhead[L]{\sffamily\footnotesize\color{black!55}Hóa học · Chương 26: Carboxylic acids and their derivatives}

\setlength{\parindent}{1em}
\setlength{\parskip}{0.4em}
`;

export const LATEX_PAGE_393 = String.raw`% ==========================================================================
% TRANG 393 — MỞ ĐẦU CHƯƠNG + MỤC TIÊU HỌC TẬP
% ==========================================================================
\sectionRed{Chương 26: Carboxylic acids và các dẫn xuất của chúng}
\textit{Carboxylic acids and their derivatives}

\subsectionRed{Mục tiêu học tập (Learning outcomes)}
Sau chương này, bạn cần có khả năng:
\begin{itemize}
  \item giải thích độ acid tương đối của các carboxylic acid và của các ethanoic acid thế chlorine;
  \item mô tả cách một số carboxylic acid, chẳng hạn methanoic acid và ethanedioic acid, có thể bị oxi hoá tiếp;
  \item mô tả các phản ứng của carboxylic acid trong quá trình tạo thành acyl chloride;
  \item mô tả phản ứng thuỷ phân của acyl chloride;
  \item mô tả các phản ứng của acyl chloride với alcohol, phenol và amine bậc một;
  \item giải thích độ dễ thuỷ phân tương đối của acyl chloride, alkyl chloride và aryl chloride, bao gồm cơ chế ngưng tụ (cộng hợp--loại) của phản ứng thuỷ phân acyl chloride.
\end{itemize}
`;

export const LATEX_PAGE_394 = String.raw`% ==========================================================================
% TRANG 394 — GIỚI THIỆU + TÍNH ACID CỦA CARBOXYLIC ACIDS + BẢNG 26.1
% ==========================================================================
\sectionRed{Giới thiệu (Introduction)}
Ta dùng nhiều carboxylic acid quanh nhà và trong thức ăn. Giấm ăn được dùng làm chất bảo quản
và trong nấu nướng. Một carboxylic acid phổ biến khác là citric acid, chất tạo vị chua gắt cho
các loại quả họ cam quýt, và là ascorbic acid --- chính là vitamin C trong cùng những loại quả đó.

\textbf{Hình 26.1} --- Giấm ăn chứa khoảng 7\% ethanoic acid --- một carboxylic acid.

\sectionRed{Tính acid của carboxylic acid (The acidity of carboxylic acids)}
Carboxylic acid thể hiện đầy đủ các phản ứng điển hình của một acid nhờ sự có mặt của ion
H$^+$(aq) dư trong dung dịch nước của chúng (xem trang 307). Ví dụ, chúng phản ứng với base tạo
muối và nước. Muối của chúng được gọi là carboxylate. Muối carboxylate tạo bởi phản ứng của
ethanoic acid với sodium hydroxide được gọi là sodium ethanoate, CH$_3$COO$^-$Na$^+$.

Carboxylic acid là các acid yếu. Phần lớn phân tử của chúng không phân li trong nước. Ví dụ:
\[ \ce{CH3COOH(aq) <=> CH3COO^{-}(aq) + H^{+}(aq)} \]
Vị trí của cân bằng này lệch hẳn về phía trái. Hằng số phân li $K_a$ của ethanoic acid ở 25$^\circ$C
là $1.7 \times 10^{-5}$ mol dm$^{-3}$ (xem trang 308). Hãy nhớ rằng giá trị $K_a$ càng nhỏ thì acid
càng yếu.

Carboxylic acid là acid mạnh hơn alcohol.
\begin{itemize}
  \item Liên kết O---H trong carboxylic acid bị làm yếu đi bởi nhóm carbonyl, C=O: electrons trong
  liên kết C---O bị hút về phía liên kết C=O; electrons bị hút ra xa khỏi liên kết O---H.
  \item Ion carboxylate được bền hoá bởi sự delocalise electron quanh nhóm ---COO$^-$: điện tích âm
  trải đều trên cả nhóm (độ dài hai liên kết carbon--oxygen bằng nhau), làm giảm mật độ điện tích
  và khiến nó kém khả năng liên kết với ion H$^+$(aq) để tái tạo phân tử acid chưa phân li.
\end{itemize}

Các nhóm hút electron liên kết với nguyên tử carbon cạnh nhóm ---COOH làm acid mạnh lên. Có hai
lý do:
\begin{itemize}
  \item các nhóm hút electron làm yếu thêm liên kết O---H trong phân tử acid chưa phân li;
  \item các nhóm hút electron mở rộng sự delocalise của điện tích âm trên nhóm ---COO$^-$ của ion
  carboxylate, làm tăng thêm độ bền của nhóm ---COO$^-$ và khiến nó kém khả năng liên kết với ion
  H$^+$(aq).
\end{itemize}

Các nguyên tử chlorine là ví dụ về nhóm hút electron. Hằng số phân li của ethanoic acid và ba dẫn
xuất thế chlorine của nó được trình bày trong Bảng 26.1.

\begin{center}
\begin{tabular}{@{}ll@{}}
\toprule
Acid & $K_a$ ở 25$^\circ$C / mol dm$^{-3}$ \\
\midrule
ethanoic acid, CH$_3$COOH & $1.7 \times 10^{-5}$ \\
chloroethanoic acid, CH$_2$ClCOOH & $1.3 \times 10^{-3}$ \\
dichloroethanoic acid, CHCl$_2$COOH & $5.0 \times 10^{-2}$ \\
trichloroethanoic acid, CCl$_3$COOH & $2.3 \times 10^{-1}$ \\
\bottomrule
\end{tabular}
\end{center}
\textbf{Bảng 26.1} --- Giá trị $K_a$ càng lớn thì acid càng mạnh.

Trichloroethanoic acid, CCl$_3$COOH, có ba nguyên tử Cl hút electron mạnh, tất cả đều kéo electron
khỏi nhóm ---COOH, làm yếu liên kết O---H hơn nhiều so với các acid khác trong Bảng 26.1. Một khi
liên kết O---H đã đứt, anion tạo thành còn được bền hoá thêm bởi ba nguyên tử Cl hút electron,
khiến nó kém hút ion H$^+$(aq) hơn. Điều này làm CCl$_3$COOH thành acid mạnh nhất trong các acid
liệt kê ở Bảng 26.1 vì nó có nhiều nguyên tử Cl nhất (xem Hình 26.2).
`;

export const LATEX_PAGE_395 = String.raw`% ==========================================================================
% TRANG 395 — HÌNH 26.2 · CÂU HỎI 1 · OXI HOÁ HAI CARBOXYLIC ACIDS
% ==========================================================================
\textbf{Hình 26.2} --- Bốn công thức hiển thị xếp từ trên xuống: CH$_3$COOH (H,H,H),
CH$_2$ClCOOH (H,H,Cl), CHCl$_2$COOH (Cl,Cl,H), CCl$_3$COOH (Cl,Cl,Cl); mũi tên đỏ đi từ
“acid yếu nhất ($K_a = 1.7 \times 10^{-5}$ mol dm$^{-3}$)” xuống “acid mạnh nhất
($K_a = 2.3 \times 10^{-1}$ mol dm$^{-3}$)''. Chú thích: H này dễ mất nhất và ion CCl$_3$COO$^-$
tạo thành kém hút ion H$^+$(aq) nhất. Càng nhiều nhóm hút electron trên C cạnh nhóm COOH thì
acid càng mạnh.

Ethanoic acid là acid yếu nhất trong Bảng 26.1, vì nhóm methyl là nhóm cho electron. Điều này có
tác dụng ngược lại so với các nhóm hút electron:
\begin{itemize}
  \item nó làm bền thêm liên kết O---H trong nhóm ---COOH của acid;
  \item nó đẩy điện tích âm về phía nhóm ---COO$^-$ của ion carboxylate, khiến nhóm này dễ nhận
  ion H$^+$(aq) hơn.
\end{itemize}

\begin{chemquestion}{1}
\textbf{a} Sắp xếp các acid sau theo thứ tự độ mạnh giảm dần, bắt đầu bằng acid mạnh nhất:
CH$_3$CH$_2$COOH \quad CH$_3$CCl$_2$COOH \quad CH$_3$CHClCOOH\\
\textbf{b} Giải thích vì sao ethanoic acid là acid mạnh hơn ethanol.\\
\textbf{c} Dự đoán acid nào mạnh hơn --- methanoic acid hay ethanoic acid --- và giải thích lập
luận của bạn.

\textbf{Lời giải:} a) CH$_3$CCl$_2$COOH > CH$_3$CHClCOOH > CH$_3$CH$_2$COOH. b) Ethanoic acid có
C=O hút electron làm yếu O---H và ion CH$_3$COO$^-$ được bền hoá bởi delocalise; ethanol không có
C=O và ion ethoxide không được bền hoá tương tự. c) Methanoic acid mạnh hơn vì nhóm CH$_3$ trong
ethanoic acid cho electron (làm bền O---H và làm ion carboxylate dễ nhận lại H$^+$).
\end{chemquestion}

\sectionRed{Oxi hoá hai carboxylic acid (Oxidation of two carboxylic acids)}
Ở Chương 17 bạn đã thấy alcohol bậc một có thể bị oxi hoá bởi dung dịch acidified potassium
dichromate(VI) tạo aldehyde, và oxi hoá tiếp thì tạo carboxylic acid (xem trang 236). Các
carboxylic acid điều chế được thường không bị oxi hoá thêm nữa.

Tuy nhiên, methanoic acid (HCOOH) là chất khử mạnh hơn các carboxylic acid khác, nên nó có thể bị
oxi hoá tiếp. \textbf{Hình 26.3} --- công thức hiển thị của methanoic acid: H---C(=O)---O---H.

Quá trình này gồm tác nhân oxi hoá phá vỡ phân tử methanoic acid, tạo thành \textbf{carbon
dioxide}. Phản ứng oxi hoá này có thể xảy ra ngay khi đun ấm với các tác nhân oxi hoá nhẹ (như
thuốc thử Fehling hoặc Tollens dùng để phân biệt aldehyde với ketone --- xem trang 239).

Trong phép thử dương tính với aldehyde, ion Cu$^{2+}$ trong dung dịch Fehling bị khử về ion
Cu$^+$, kết tủa dạng copper(I) oxide màu đỏ. Khi methanoic acid bị oxi hoá bởi dung dịch Fehling,
ta cũng thu được cùng kết quả positive test ấy. Với thuốc thử Tollens, ion bạc Ag$^+$ bị khử về
bạc kim loại khi nó oxi hoá methanoic acid (cũng như trong phép thử dương tính với aldehyde).

Nửa phương trình oxi hoá methanoic acid, viết theo cách chuyển electron sang một tác nhân oxi
hoá, là:
\[ \overset{+2}{\ce{HCOOH}} \xrightarrow{\text{oxi hoá}} \overset{+4}{\ce{CO2}} + \ce{2H^{+}(aq)} + \ce{2e^{-}} \]
hoặc viết theo cách cộng oxygen từ một tác nhân oxi hoá:
\[ \ce{HCOOH + [O] -> CO2 + H2O} \]
Sự oxi hoá methanoic acid này cũng xảy ra với các tác nhân oxi hoá mạnh hơn như dung dịch
acidified potassium manganate(VII) --- làm mất màu tím của dung dịch --- hoặc potassium
dichromate(VI) --- chuyển dung dịch màu cam thành màu xanh lục.
`;

export const LATEX_PAGE_396 = String.raw`% ==========================================================================
% TRANG 396 — ETHANEDIOIC ACID · CHUẨN ĐỘ · ACYL CHLORIDES · CÂU 2-3
% ==========================================================================
Một ví dụ phổ biến khác về carboxylic acid có thể bị oxi hoá bởi các tác nhân oxi hoá mạnh hơn này
là ethanedioic acid (một dicarboxylic acid). Công thức phân tử của nó là H$_2$C$_2$O$_4$. Công thức
cấu tạo của nó là HOOC---COOH hoặc (COOH)$_2$, và công thức hiển thị của nó được vẽ ở \textbf{Hình
26.4}: H---O---C(=O)---C(=O)---O---H.

Một dung dịch ethanedioic acid (có thêm sulfuric acid) có thể dùng trong chuẩn độ để chuẩn hoá dung
dịch potassium manganate(VII). Cũng như với methanoic acid, quá trình oxi hoá tạo thành carbon
dioxide và nước. Ethanedioic acid dạng rắn có thể được cân chính xác để pha một dung dịch chuẩn có
nồng độ biết trước. Dung dịch này được đun ấm trong một bình nón (conical flask), và dung dịch
potassium manganate(VII) cần chuẩn hoá được chảy xuống từ burette. Điểm cuối của chuẩn độ được nhận
biết khi việc thêm một giọt dung dịch manganate(VII) màu tím làm dung dịch chuyển sang màu hồng.
Điều này xảy ra khi toàn bộ ethanedioic acid đã bị oxi hoá.

Phương trình ion cân bằng cho phản ứng oxi hoá khử này là:
\[ \ce{2MnO4^{-} + 6H^{+} + 5H2C2O4 -> 2Mn^{2+} + 10CO2 + 8H2O} \]
Các ion manganese(II) tạo thành xúc tác cho phản ứng. Đây là một ví dụ của \textbf{autocatalysis}
(tự xúc tác), trong đó một trong các sản phẩm của phản ứng đóng vai trò chất xúc tác cho chính phản
ứng đó.

\begin{chemquestion}{2}
\textbf{a} Vì sao methanoic acid không bao giờ được điều chế bằng cách đun hồi lưu methanol với dung
dịch acidified potassium dichromate(VI)?\\
\textbf{b} Xem lại hai nửa phương trình cho quá trình oxi hoá methanoic acid. Hãy viết hai phương
trình tương tự biểu diễn quá trình oxi hoá ethanedioic acid.\\
\textbf{c i} Trong một phép chuẩn độ giữa dung dịch ethanedioic acid và potassium manganate(VII),
ethanedioic acid được đun nóng trong bình nón của nó trước khi thêm dung dịch potassium
manganate(VII) từ burette. Hãy đề xuất lý do.\\
\textbf{ii} Trong một thí nghiệm chuẩn hoá dung dịch potassium manganate(VII), 25.0 cm$^3$ dung dịch
chuẩn ethanedioic acid 0.0500 mol dm$^{-3}$ đã bị oxi hoá hoàn toàn bởi một titre 8.65 cm$^3$ dung
dịch potassium manganate(VII). Nồng độ của dung dịch potassium manganate(VII) là bao nhiêu?

\textbf{Lời giải:} a) methanoic acid tạo thành lại bị oxi hoá tiếp thành CO$_2$ + H$_2$O khi đun hồi
lưu với tác nhân oxi hoá dư. b) \ce{H2C2O4 -> 2CO2 + 2H^{+} + 2e^{-}} và \ce{H2C2O4 + [O] -> 2CO2 +
H2O}. c i) phản ứng rất chậm ở nhiệt độ phòng (năng lượng hoạt hoá cao); đun nóng để phản ứng đủ
nhanh (Mn$^{2+}$ tạo thành sau đó tự xúc tác). c ii) n(H$_2$C$_2$O$_4$) = 1.25 $\times$ 10$^{-3}$
mol; n(MnO$_4^-$) = 2/5 $\times$ 1.25 $\times$ 10$^{-3}$ = 5.00 $\times$ 10$^{-4}$ mol; nồng độ =
5.00 $\times$ 10$^{-4}$ / 0.00865 = 0.0578 mol dm$^{-3}$.
\end{chemquestion}

\sectionRed{Acyl chlorides}
\subsectionRed{Điều chế acyl chloride (Making acyl chlorides)}
Acyl chloride có cấu trúc tương tự một carboxylic acid nhưng nhóm ---OH đã được thay bằng một nguyên
tử Cl. Công thức hiển thị của ethanoyl chloride: H---C(H)(H)---C(=O)---Cl (nhãn: ethanoyl chloride).
Công thức cấu tạo của ethanoyl chloride có thể viết là CH$_3$COCl.

Ta có thể điều chế acyl chloride từ carboxylic acid tương ứng bằng phosphorus(V) chloride,
phosphorus(III) chloride hoặc sulfur dichloride oxide (SOCl$_2$).

Với phosphorus(V) chloride:
\[ \ce{CH3COOH + PCl5 -> CH3COCl + POCl3 + HCl} \]
Không cần điều kiện đặc biệt cho phản ứng này.

Với phosphorus(III) chloride:
\[ \ce{3CH3COOH + PCl3 -> 3CH3COCl + H3PO3} \]
Cần đun nóng cho phản ứng này.

Với sulfur dichloride oxide:
\[ \ce{CH3COOH + SOCl2 -> CH3COCl + SO2 + HCl} \]
Không cần điều kiện đặc biệt cho phản ứng này.

\begin{chemquestion}{3}
Viết phương trình cân bằng, dùng công thức cấu tạo cho các hợp chất hữu cơ, và nêu điều kiện cần
thiết, để biểu diễn sự tạo thành: \textbf{a} propanoyl chloride từ một carboxylic acid phù hợp và
SOCl$_2$; \textbf{b} methanoyl chloride từ một carboxylic acid phù hợp và PCl$_3$; \textbf{c}
butanoyl chloride từ một carboxylic acid phù hợp và PCl$_5$.

\textbf{Lời giải:} a) \ce{CH3CH2COOH + SOCl2 -> CH3CH2COCl + SO2 + HCl} (không điều kiện đặc biệt).
b) \ce{3HCOOH + PCl3 -> 3HCOCl + H3PO3} (đun nóng). c) \ce{CH3CH2CH2COOH + PCl5 ->
CH3CH2CH2COCl + POCl3 + HCl} (không điều kiện đặc biệt).
\end{chemquestion}
`;

export const LATEX_PAGE_397 = String.raw`% ==========================================================================
% TRANG 397 — CÁC PHẢN ỨNG CỦA ACYL CHLORIDE · THUỶ PHÂN · CƠ CHẾ (HÌNH 26.6)
% ==========================================================================
\sectionRed{Các phản ứng của acyl chloride (Reactions of acyl chlorides)}
Nhiều hợp chất hữu ích có thể được tổng hợp từ carboxylic acid. Tuy nhiên, các phản ứng tổng hợp
cần dùng đôi khi khó thực hiện vì carboxylic acid khá trơ. Một cách khắc phục là trước hết chuyển
carboxylic acid thành một \textbf{acyl chloride}. Acyl chloride hoạt động mạnh hơn carboxylic acid
rất nhiều.

Như ta đã thấy ở trang 396, acyl chloride có cấu trúc tương tự carboxylic acid với nhóm ---OH được
thay bằng nguyên tử Cl. Vậy nhóm chức ---COOH trở thành nhóm ---COCl. Công thức cấu tạo của acyl
chloride có thể viết là RCOCl, trong đó R là nhóm alkyl hoặc aryl. Ví dụ, propanoyl chloride viết
được là CH$_3$CH$_2$COCl.

Công thức cấu tạo của benzoic acid và dẫn xuất benzoyl chloride của nó được vẽ ở \textbf{Hình
26.5}: vòng benzene---C(=O)Cl (benzoyl chloride) dẫn xuất từ vòng benzene---C(=O)---O---H (benzoic
acid).

Acyl chloride là những hợp chất hoạt động mạnh. Nguyên tử carbon carbonyl bị hút electron bởi cả
Cl lẫn O --- cả hai đều là nguyên tử hút electron mạnh. Điều này khiến carbon carbonyl mang điện
tích dương riêng phần khá lớn ($\delta+$) và đặc biệt dễ bị các nucleophile tấn công (O mang
$\delta-$, Cl mang $\delta-$).

Acyl chloride là những chất lỏng hoạt động mạnh. Khi phản ứng với nucleophile, liên kết C---Cl đứt
và khói trắng hydrogen chloride, HCl, bay ra. Để tổng quát hoá các phản ứng của chúng, ta viết:
\[ \ce{RCOCl + HZ -> ROZ + HCl} \]
trong đó HZ có thể là nước, một alcohol, ammonia hoặc một amine; HZ chứa một nguyên tử oxygen hoặc
nitrogen mang cặp electron tự do có thể cho đi, nên HZ có thể đóng vai trò một nucleophile.

\begin{chemcallout}{THUỶ PHÂN ACYL CHLORIDE (HYDROLYSIS OF ACYL CHLORIDES)}
Nước là nucleophile phù hợp để tấn công phân tử acyl chloride. Một cặp electron tự do trên nguyên
tử oxygen của nước khởi đầu cuộc tấn công vào carbon carbonyl mang $\delta+$. Phản ứng tạo ra một
carboxylic acid và hydrogen chloride. Đây là một ví dụ của phản ứng thuỷ phân, tức là sự phá vỡ một
hợp chất bởi nước. Ví dụ:
\[ \ce{CH3CH2COCl + H2O -> CH3CH2COOH + HCl} \]
(propanoyl chloride $\to$ propanoic acid). Có thể thêm acyl chloride vào nước bằng pipette nhỏ
giọt. Phản ứng xảy ra tức thì và ta quan sát được khói trắng HCl bốc lên từ chất lỏng.
\end{chemcallout}

\textbf{Hình 26.6} trình bày cơ chế của phản ứng thuỷ phân (cơ chế ngưng tụ, cộng hợp--loại của
ethanoyl chloride): (1) cặp electron tự do trên O của nước tấn công carbon carbonyl, đồng thời
cặp electron $\pi$ của C=O chuyển lên O; (2) trung gian tứ diện mang O$^-$ và O$^+$(H)$_2$---Cl:
cặp electron trên O$^-$ lập lại liên kết C=O, một liên kết O---H đứt chuyển electron về O$^+$, và
liên kết C---Cl đứt chuyển electron về Cl; (3) sản phẩm CH$_3$COOH + HCl.

Phản ứng thuỷ phân này có thể được xếp loại là một phản ứng ngưng tụ, vì có bước cộng ban đầu của
nước vào liên kết C=O, tiếp theo là sự loại bỏ một phân tử nhỏ --- trong trường hợp này là HCl.

Phản ứng này mãnh liệt hơn nhiều so với phản ứng thuỷ phân của chloroalkane (xem trang 219). Phản
ứng thuỷ phân chloroalkane cần một kiềm mạnh, chẳng hạn dung dịch sodium hydroxide, và phải đun hồi
lưu với chloroalkane để thuỷ phân nó. Nucleophile cần cho thuỷ phân chloroalkane là ion hydroxide
mang điện tích âm, OH$^-$. Ngược lại, một phân tử nước trung hoà đã đủ để thuỷ phân acyl chloride
nhanh chóng ở nhiệt độ phòng. Khác biệt này là do nguyên tử carbon liên kết với chlorine trong
chloroalkane mang $\delta+$ không mạnh bằng nguyên tử carbon liên kết với chlorine trong acyl
chloride (xem tiếp trang 398).
`;

export const LATEX_PAGE_398 = String.raw`% ==========================================================================
% TRANG 398 — ARYL CHLORIDE · ĐỘ DỄ THUỶ PHÂN · CÂU 4-5 · ALCOHOL/PHENOL · AMINE · CÂU 6
% ==========================================================================
\dots nguyên tử carbon liên kết với nguyên tử oxygen. Nó có hai nguyên tử hút electron mạnh kéo
electron rời xa nó. Do đó cuộc tấn công bởi nucleophile nhanh hơn nhiều.

Các aryl chloride, chẳng hạn chlorobenzene, sẽ không bị thuỷ phân. Nguyên tử carbon liên kết với
chlorine là một phần của hệ $\pi$ delocalised của vòng benzene. Các orbital p trên nguyên tử Cl có
xu hướng xen phủ với các electron $\pi$ delocalised của vòng. Điều này khiến liên kết C---Cl có một
phần đặc tính liên kết đôi, làm nó bền hơn, và phản ứng thuỷ phân không xảy ra.

\begin{chemnote}
Độ dễ thuỷ phân, bắt đầu từ hợp chất dễ bị phá vỡ nhất, là:\\
\texttt{acyl chloride > chloroalkane > aryl chloride}
\end{chemnote}

\begin{chemquestion}{4}
Trong phản ứng với một nucleophile, hãy giải thích vì sao acyl chloride phản ứng nhanh hơn một
alcohol.

\textbf{Lời giải:} Carbon carbonyl của acyl chloride mang $\delta+$ lớn hơn nhiều (bị cả O và Cl
hút electron) và có liên kết C=O để nucleophile tấn công (cơ chế cộng hợp--loại); ở alcohol không
có carbon nào phân cực mạnh như vậy nên phản ứng với nucleophile chậm hơn nhiều.
\end{chemquestion}

\begin{chemquestion}{5}
\textbf{a} Gọi tên các sản phẩm của phản ứng thuỷ phân propanoyl chloride.\\
\textbf{b i} Sắp xếp các hợp chất sau theo thứ tự độ dễ thuỷ phân, bắt đầu bằng chất dễ phản ứng
nhất: C$_6$H$_5$Cl \quad CH$_3$CH$_2$COCl \quad CH$_3$CH$_2$CH$_2$Cl\\
\textbf{ii} Giải thích câu trả lời của bạn ở phần i.\\
\textbf{iii} Nếu phản ứng xảy ra với nước, bạn sẽ quan sát thấy gì ở phần i?

\textbf{Lời giải:} a) propanoic acid + hydrogen chloride. b i) CH$_3$CH$_2$COCl >
CH$_3$CH$_2$CH$_2$Cl > C$_6$H$_5$Cl. ii) acyl chloride: C carbonyl $\delta+$ lớn, nước trung hoà tấn
công ngay ở nhiệt độ phòng; chloroalkane: cần OH$^-$ và đun hồi lưu; aryl chloride: liên kết C---Cl
có một phần đặc tính nối đôi nên rất bền. iii) acyl chloride phản ứng mãnh liệt, bốc khói trắng
HCl; hai chất kia không hiện tượng gì ở nhiệt độ phòng.
\end{chemquestion}

\sectionRed{Phản ứng với alcohol và phenol (Reaction with alcohols and phenol)}
Khi acyl chloride phản ứng với alcohol và phenol, ta thu được ester (và HCl). Các phản ứng này xảy
ra nhanh hơn nhiều so với phản ứng của alcohol hoặc phenol với carboxylic acid. Phản ứng của acyl
chloride cũng đi đến hết chứ không tạo hỗn hợp cân bằng. Vì thế chúng hữu ích trong tổng hợp ester
trong công nghiệp hoá chất.

Ethanoyl chloride phản ứng mãnh liệt với ethanol tạo một ester:
\[ \ce{CH3COCl + C2H5OH -> CH3COOC2H5 + HCl} \]
(ethanoyl chloride + ethanol $\to$ ethyl ethanoate + HCl).

Với phenol, phản ứng với acyl chloride phải đun ấm. Giữa phenol và carboxylic acid không có phản
ứng, nên muốn tạo phenyl ester thì bắt buộc phải dùng acyl chloride. Phản ứng diễn ra khi có mặt
một base. Phản ứng ban đầu giữa phenol và base tạo ra phenoxide ion, C$_6$H$_5$O$^-$, ion này đóng
vai nucleophile tấn công acyl chloride:
\[ \ce{CH3COCl + Na^{+} {}^{-}O-C6H5 -> CH3COO-C6H5 + NaCl} \quad \text{(phenyl ethanoate)} \]
\[ \ce{C6H5COCl + Na^{+} {}^{-}O-C6H5 -> C6H5COO-C6H5 + NaCl} \quad \text{(phenyl benzoate)} \]

\sectionRed{Phản ứng với amine (Reaction with amines)}
Amine chứa nguyên tử nitrogen mang cặp electron tự do. Cặp electron tự do này sẵn sàng tấn công
nguyên tử carbon carbonyl trong acyl chloride. Phản ứng xảy ra mãnh liệt và sản phẩm hữu cơ là một
amide thế. Ví dụ:
\[ \ce{CH3COCl + CH3NH2 -> CH3CONHCH3 + HCl} \quad \text{(\textit{N}-methylethanamide)} \]

\begin{chemquestion}{6}
\textbf{a} Dùng acyl chloride làm hợp chất khởi đầu trong mỗi trường hợp, hãy gọi tên các chất
phản ứng bạn sẽ dùng để điều chế: \textbf{i} ethyl ethanoate; \textbf{ii} methyl butanoate;
\textbf{iii} phenyl benzoate.\\
\textbf{b} Hoàn thành phương trình sau: CH$_3$CH$_2$COCl + CH$_3$CH$_2$CH$_2$NH$_2$ $\to$ \dots + \dots

\textbf{Lời giải:} a i) ethanoyl chloride + ethanol; ii) butanoyl chloride + methanol; iii) benzoyl
chloride + phenol (có base). b) CH$_3$CH$_2$CONHCH$_2$CH$_2$CH$_3$ (\textit{N}-propylpropanamide) +
HCl.
\end{chemquestion}
`;

export const LATEX_PAGE_399 = String.raw`% ==========================================================================
% TRANG 399 — TÓM TẮT + CÂU HỎI CUỐI CHƯƠNG
% ==========================================================================
\sectionRed{Tóm tắt (Summary)}
\begin{itemize}
  \item Carboxylic acid là các acid yếu. Độ mạnh của chúng tăng lên nếu nguyên tử carbon cạnh nhóm
  COOH có gắn nguyên tử hút electron, chẳng hạn chlorine.
  \item Acyl chloride (RCOCl) được điều chế bằng cách cho carboxylic acid phản ứng với PCl$_5$,
  PCl$_3$ hoặc SOCl$_2$.
  \item Acyl chloride phản ứng với amine tạo amide thế. Chúng hoạt động mạnh hơn carboxylic acid
  tương ứng.
  \item Acyl chloride là những chất lỏng hoạt động mạnh. Chúng dễ bị thuỷ phân bởi nước, tạo
  carboxylic acid đồng thời bốc khói trắng hydrogen chloride.
  \item Acyl chloride cũng phản ứng với alcohol và phenol tạo ester. Chúng hoạt động mạnh hơn
  carboxylic acid tương ứng.
\end{itemize}

\sectionRed{Câu hỏi cuối chương (End-of-chapter questions)}
\begin{chemquestion}{1}
Acyl chloride và carboxylic acid đều có thể dùng để điều chế ester.\\
\textbf{a i} Nêu thuốc thử và điều kiện cần để điều chế ethyl ethanoate trực tiếp từ một
carboxylic acid. [3]\\
\textbf{ii} Viết phương trình cho phản ứng tạo ethyl ethanoate ở phần a i. [1]\\
\textbf{b i} Nêu thuốc thử và điều kiện cần để điều chế phenyl benzoate từ một acyl chloride. [3]\\
\textbf{ii} Viết phương trình cho phản ứng tạo phenyl benzoate ở phần b i. [1]\\
Tổng = 8

\textbf{Lời giải:} a i) ethanol với xúc tác H$_2$SO$_4$ đậm đặc, đun ấm/hồi lưu. ii)
\ce{CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O}. b i) benzoyl chloride + phenol với base NaOH, nhiệt độ
phòng. ii) \ce{C6H5COCl + C6H5OH -> C6H5COOC6H5 + HCl}.
\end{chemquestion}

\begin{chemquestion}{2}
\textbf{a} Vẽ công thức hiển thị của butanoyl chloride. [1]\\
\textbf{b i} Nêu tên và công thức của một thuốc thử có thể dùng để điều chế butanoyl chloride từ
butanoic acid. [2]\\
\textbf{ii} Viết phương trình cân bằng cho phản ứng ở phần b i. [1]\\
\textbf{iii} Butanoic acid là acid yếu hơn 2-chlorobutanoic acid. Giải thích vì sao. [2]\\
\textbf{iv} Vẽ công thức khung của 2-chlorobutanoic acid. [1]\\
\textbf{v} Nêu tên một acid thế chloro mạnh hơn 2-chlorobutanoic acid. [1]\\
Tổng = 8

\textbf{Lời giải:} a) CH$_3$CH$_2$CH$_2$C(=O)Cl. b i) phosphorus(V) chloride, PCl$_5$ (hoặc PCl$_3$,
SOCl$_2$). ii) \ce{CH3CH2CH2COOH + PCl5 -> CH3CH2CH2COCl + POCl3 + HCl}. iii) Cl hút electron làm yếu
O---H và bền hoá ion carboxylate nhờ mở rộng delocalise. iv) mạch 4 carbon, COOH ở C1, Cl ở C2. v)
2,2-dichlorobutanoic acid.
\end{chemquestion}
`;

export const FULL_LATEX_DOCUMENT_26 = [
  LATEX_PREAMBLE_26,
  String.raw`\begin{document}`,
  String.raw`\title{\textbf{Hóa học --- Cambridge International AS \& A Level}\\[4pt]
  \large Chương 26: Carboxylic acids and their derivatives\\[2pt]
  \normalsize Bản tiếng Việt ĐẦY ĐỦ (trang 393 -- 399) kèm phương trình và cơ chế nguyên bản}
\author{}
\date{}
\maketitle
\thispagestyle{fancy}`,
  LATEX_PAGE_393,
  LATEX_PAGE_394,
  LATEX_PAGE_395,
  LATEX_PAGE_396,
  LATEX_PAGE_397,
  LATEX_PAGE_398,
  LATEX_PAGE_399,
  String.raw`\end{document}`,
].join('\n');

export const LATEX_SECTIONS_26: LatexSectionItem26[] = [
  {
    id: 'full',
    pageNumber: 'Cả chương',
    title: 'Toàn bộ Chương 26: Carboxylic acids and their derivatives',
    subtitle: 'Bản LaTeX đầy đủ trang 393–399 — không cắt bớt',
    latexCode: FULL_LATEX_DOCUMENT_26,
  },
  { id: 'p393', pageNumber: 'Tr. 393', title: 'Mở đầu chương + mục tiêu học tập', subtitle: '7 learning outcomes', latexCode: LATEX_PAGE_393 },
  { id: 'p394', pageNumber: 'Tr. 394', title: 'Giới thiệu · Tính acid · Bảng 26.1', subtitle: 'giấm ăn, Ka, delocalise —COO⁻, nhóm hút electron', latexCode: LATEX_PAGE_394 },
  { id: 'p395', pageNumber: 'Tr. 395', title: 'Hình 26.2 · Câu 1 · Oxi hoá HCOOH', subtitle: 'trục độ mạnh acid, Fehling/Tollens, số oxi hoá +2→+4', latexCode: LATEX_PAGE_395 },
  { id: 'p396', pageNumber: 'Tr. 396', title: 'Ethanedioic acid · chuẩn độ · điều chế acyl chloride · Câu 2–3', subtitle: 'Hình 26.4, autocatalysis, PCl₅/PCl₃/SOCl₂', latexCode: LATEX_PAGE_396 },
  { id: 'p397', pageNumber: 'Tr. 397', title: 'Acyl chloride · Thuỷ phân · Cơ chế 26.6', subtitle: 'RCOCl + HZ, benzoyl chloride, cộng hợp–loại', latexCode: LATEX_PAGE_397 },
  { id: 'p398', pageNumber: 'Tr. 398', title: 'Aryl chloride · Câu 4–5 · Alcohol/phenol · Amine · Câu 6', subtitle: 'ease of hydrolysis, ester, amide thế', latexCode: LATEX_PAGE_398 },
  { id: 'p399', pageNumber: 'Tr. 399', title: 'Tóm tắt + câu hỏi cuối chương', subtitle: '5 bullets summary, EOC 1–2 (16 điểm) kèm lời giải', latexCode: LATEX_PAGE_399 },
];
