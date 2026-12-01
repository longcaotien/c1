export interface LatexSectionItemSQL4 {
  id: string;
  pageNumber: string;
  title: string;
  subtitle: string;
  latexCode: string;
}

/* ==========================================================================
   BẢN LaTeX ĐẦY ĐỦ — SQL, CHƯƠNG 4: BETTER WHERE CLAUSES — FILTERING ROWS
   (Head First SQL, 2nd Edition — Early Release) — bản tiếng Việt, KHÔNG CẮT BỚT
   Biên dịch bằng pdflatex/xelatex (gói listings, tcolorbox, babel vietnamese)
   ========================================================================== */

export const LATEX_PREAMBLE_SQL4 = String.raw`% ==========================================================================
% SQL — HEAD FIRST SQL (2ND EDITION, EARLY RELEASE), CHƯƠNG 4
% Better WHERE Clauses: Filtering Rows — bản tiếng Việt đầy đủ
% ==========================================================================
\documentclass[11pt,a4paper]{article}

\usepackage[utf8]{inputenc}
\usepackage[T5]{fontenc}
\usepackage[vietnamese]{babel}
\usepackage[normalem]{ulem}
\usepackage{lmodern}
\usepackage{microtype}
\usepackage[a4paper,top=2cm,bottom=2.2cm,left=2.2cm,right=2.2cm]{geometry}

\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{array}
\usepackage[dvipsnames,svgnames,x11names]{xcolor}
\usepackage[most]{tcolorbox}
\usepackage{listings}

% --- Màu chủ đạo SQL (xanh MySQL) ---
\definecolor{sqlBlue}{HTML}{00758F}
\definecolor{sqlDark}{HTML}{062B36}
\definecolor{sqlCream}{HTML}{EAF5F8}
\definecolor{sqlCode}{HTML}{0F2733}

\lstdefinestyle{sqlconsole}{
  basicstyle=\ttfamily\small\color{white},
  backgroundcolor=\color{sqlCode},
  keywordstyle=\color{cyan!80},
  frame=single, framerule=0.4pt, rulecolor=\color{gray!60},
  breaklines=true, columns=fullflexible, keepspaces=true,
  xleftmargin=6pt, xrightmargin=6pt, aboveskip=8pt, belowskip=8pt
}
\lstset{style=sqlconsole, language=SQL}

\newcommand{\sectionBlue}[1]{{\color{sqlBlue}\section*{#1}}}
\newcommand{\subsectionBlue}[1]{{\color{sqlDark}\subsection*{#1}}}
\newtcolorbox{sqlnote}{
  enhanced, breakable, colback=sqlCream, colframe=sqlBlue,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt
}
\newtcolorbox{sqlwarn}{
  enhanced, breakable, colback=Red!8, colframe=Red!65!black,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt
}
\newtcolorbox{sqlpencil}{
  enhanced, breakable, colback=brown!6, colframe=brown!60!black,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt,
  title={\bfseries SHARPEN YOUR PENCIL — MÀI BÚT CHÌ}
}
\newtcolorbox{sqldumb}{
  enhanced, breakable, colback=black!4, colframe=black!70,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt,
  title={\bfseries THERE ARE NO DUMB QUESTIONS — KHÔNG CÓ CÂU HỎI NGỐC}
}
\newtcolorbox{sqlbrain}{
  enhanced, breakable, colback=Blue!6, colframe=Blue!50!black,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt,
  title={\bfseries BRAIN POWER — VẬN ĐỘNG NÃO}
}
\newtcolorbox{sqlfireside}{
  enhanced, breakable, colback=orange!6, colframe=orange!60!black,
  boxrule=0.8pt, arc=2mm, left=8pt, right=8pt, top=6pt, bottom=6pt,
  title={\bfseries FIRESIDE CHATS — TRÒ CHUYỆN BÊN LÒ SƯỞI}
}

\usepackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrulewidth}{0pt}
\fancyfoot[C]{\thepage}
\fancyhead[L]{\sffamily\footnotesize\color{black!55}SQL · Chương 4: Better WHERE Clauses — Filtering Rows}

\setlength{\parindent}{1em}
\setlength{\parskip}{0.4em}
`;

export const LATEX_SQL4_S1 = String.raw`% ==========================================================================
% MỞ ĐẦU CHƯƠNG · GIẤY TỜ THẤT LẠC · NHIỀU YÊU CẦU CHO MỘT HÀNG · AND
% ==========================================================================
\sectionBlue{Mở đầu chương}
Đây là cơ hội để bạn đào sâu. Bạn đã thử dùng WHERE cho những bộ lọc hàng đơn giản, nhưng giờ
bạn có thể thám hiểm chi tiết mệnh đề WHERE để xem nó thực sự làm được những gì.

Trong chương này, bạn sẽ dùng AND để tìm những hàng thỏa hai hay nhiều yêu cầu. Bạn sẽ chuyển
sang OR khi muốn các hàng thỏa bất kỳ điều kiện nào trong nhiều điều kiện. Và bạn thậm chí sẽ
khai quật những báu vật toán tử mới để trợ giúp cuộc hành trình tìm kiếm các phần tử khuyết
thiếu, các khoảng giá trị, hay các mẫu chuỗi văn bản.

Vậy còn chờ gì nữa? Lật trang nào và để cuộc khai quật bắt đầu. \textbf{WHERE là người bạn thân
mới của bạn.}

\sectionBlue{Giấy tờ tùy thân thất lạc}
Úi chà, Abby trông chẳng vui chút nào. Hãy cùng ghé lại xem cô ấy đang gặp chuyện gì.
Abby (khoanh tay, nghĩ bụng): ‘‘Katie vừa trúng hai vé khứ hồi miễn phí cho một chuyến đi chơi
kéo dài cả tuần, vậy mà giờ tôi lại không tìm thấy hộ chiếu của mình?!''

Ta có thể dùng một truy vấn SELECT với bộ lọc:
\begin{lstlisting}
WHERE country = 'USA'
\end{lstlisting}
để tìm cho Abby vài địa điểm trong nội địa nước Mỹ --- những nơi cô ấy không cần hộ chiếu khi đi
lại. Đây là vài kết quả đầu tiên:
\begin{lstlisting}
mysql> SELECT city, travel_mode FROM locations
    -> WHERE country = 'USA';
+-------------------+-------------+
| city              | travel_mode |
+-------------------+-------------+
| Boston            | car         |
| Chicago           | plane       |
| Martha's Vineyard | car         |
| New Orleans       | car         |
| Princeton         | car         |
| Austin            | plane       |
| Philadelphia      | train       |
| Nashville         | car         |
| Newport           | train       |
+-------------------+-------------+
\end{lstlisting}
Ghi chú tay của sách: tất cả những nơi này đều ở nước Mỹ, nhưng không phải nơi nào cũng cần đi
lại bằng máy bay.

\subsectionBlue{Nhiều yêu cầu cho một hàng}
Chúng ta đã tìm được các địa điểm trong nước Mỹ, nhưng Abby và cô bạn Katie đâu cần phải bay tới
tất cả những nơi ta vừa thấy. Nếu ta thử một truy vấn SELECT nhưng dùng bộ lọc yêu cầu phải di
chuyển bằng máy bay thì sao?
\begin{lstlisting}
WHERE travel_mode = 'plane'
\end{lstlisting}
Những hàng đầu tiên của kết quả đó cho ta:
\begin{lstlisting}
mysql> SELECT city, country FROM locations
    -> WHERE travel_mode = 'plane';
+----------------+---------+
| city           | country |
+----------------+---------+
| Chicago        | USA     |
| Cancun         | Mexico  |
| Rome           | Italy   |
| Rio de Janeiro | Brazil  |
| London         | UK      |
| Marrakesh      | Morocco |
+----------------+---------+
... nhiều hàng hơn nữa ...
\end{lstlisting}
Abby (bên laptop): ‘‘Chà, muốn trả lời thì phải đối chiếu chéo kết quả của cả hai truy vấn này.
Nhiều việc thế cơ chứ!''

\begin{sqlbrain}
Diễn đạt bằng lời lẽ giản dị, câu hỏi mà bạn đang cố trả lời bằng những truy vấn này là gì?
\end{sqlbrain}

\sectionBlue{Kết hợp các truy vấn của bạn}
Ta có thể kết hợp hai thứ đang tìm kiếm --- các thành phố nước Mỹ cần di chuyển bằng máy bay ---
vào một truy vấn duy nhất bằng từ khóa AND. Các hàng kết quả phải thỏa cả hai điều kiện.

Truy vấn này thực chất hỏi SQL một nhóm gồm tất cả các nơi trong bảng của Abby nằm trong nước Mỹ.
Đồng thời nó cũng hỏi một nhóm gồm tất cả các nơi cần di chuyển bằng máy bay. Sau đó truy vấn chỉ
trả về những thành phố thuộc về cả hai nhóm.

\subsectionBlue{Dùng AND để thỏa hai điều kiện}
Khi các hàng trong bảng cần đáp ứng hai (hoặc nhiều) yêu cầu, hãy dùng từ khóa AND để nối các câu
điều kiện trong bộ lọc WHERE của bạn. Cuối cùng, những hàng xuất hiện trong kết quả sẽ thỏa tất cả
các điều kiện. Việc tìm các thành phố ở Mỹ mà Abby có thể bay tới trông như thế này:

Bảng locations (trích, có đánh dấu hàng Chicago thỏa cả hai điều kiện; Boston ở Mỹ nhưng không đi
máy bay, Rio cần máy bay nhưng không ở Mỹ --- đều trượt):
\begin{center}\small
\begin{tabular}{@{}llllll@{}}
\toprule
city & state & country & budget & weather & travel\_mode \\
\midrule
Boston & MA & USA & 2000 & warm to cold & car \\
New Delhi & -- & India & -- & -- & -- \\
\textbf{Chicago} \checkmark & IL & USA & 1500 & warm to cold & plane \\
Cancun & -- & Mexico & 2000 & warm, humid & plane \\
Rome & -- & Italy & 3000 & hot & plane \\
Rio de Janeiro & -- & Brazil & 2500 & warm, humid & plane \\
Martha's Vineyard & MA & USA & 1500 & warm to cold & car \\
St. John's & NU & Canada & 700 & \dots & \dots \\
\bottomrule
\end{tabular}
\end{center}

Và đây là truy vấn SELECT Abby cần, áp dụng lên bảng locations của cô ấy:
\begin{lstlisting}
SELECT city, country, travel_mode
FROM locations
WHERE country = 'USA'
AND travel_mode = 'plane';
\end{lstlisting}
\begin{lstlisting}
mysql> SELECT city, country, travel_mode FROM locations
    -> WHERE country = 'USA'
    -> AND travel_mode = 'plane';
+-------------+---------+-------------+
| city        | country | travel_mode |
+-------------+---------+-------------+
| Chicago     | USA     | plane       |
| Austin      | USA     | plane       |
| Miami       | USA     | plane       |
| Honolulu    | USA     | plane       |
| Seattle     | USA     | plane       |
| Las Vegas   | USA     | plane       |
| San Diego   | USA     | plane       |
+-------------+---------+-------------+
7 rows in set (0.00 sec)
\end{lstlisting}
Mọi hàng trong kết quả đều vừa ở USA vừa đi bằng plane --- thỏa cả hai điều kiện. Abby: ‘‘Nhưng còn
những hàng có giá trị khuyết thiếu thì sao?''

\textbf{Câu hỏi tuyệt vời. Chúng không khớp.} Khi ta bao gồm:
\begin{lstlisting}
WHERE country = 'USA'
AND travel_mode = 'plane'
\end{lstlisting}
thì chỉ những hàng có country \textbf{bằng chính xác} ‘‘USA'' và travel\_mode bằng chính xác
‘‘plane'' mới xuất hiện trong kết quả. Nếu một hàng khuyết giá trị ở cột country hoặc cột
travel\_mode, hàng đó bị loại và không xuất hiện ở đầu ra. Tuy nhiên, nếu bạn thực sự muốn các giá
trị khuyết thiếu, bạn vẫn chọn được chúng. Chúng tôi sẽ chỉ bạn cách làm điều đó ở phần sau của
chương này.
`;

export const LATEX_SQL4_S2 = String.raw`% ==========================================================================
% HỎI-ĐÁP #1 · MÀI BÚT CHÌ #1 (AND) · OR · CONSOLE CANADA/MEXICO
% ==========================================================================
\begin{sqldumb}
\textbf{H:} Nếu tôi dùng AND mà một trong hai điều kiện đúng nhưng điều kiện kia sai thì sao?\\
\textbf{Đ:} Hàng đó sẽ không xuất hiện trong kết quả. Nếu bạn có nhiều điều kiện trong mệnh đề
WHERE và nối chúng bằng AND, thì tất cả các điều kiện phải đúng để SQL trả về hàng đó.

\textbf{H:} Khoan, bạn vừa nhắc tới nhiều điều kiện trong mệnh đề WHERE. Tôi có thể đưa vào nhiều
hơn hai điều kiện không?\\
\textbf{Đ:} Chắc chắn được. Cứ nối tất cả các điều kiện cần đúng bằng các chữ AND:
\begin{lstlisting}
SELECT * FROM my_table
WHERE col1 = 'value1'
AND col2 = 'value2'
AND col3 = 'value3';
\end{lstlisting}

\textbf{H:} Vậy tôi chỉ cần một từ khóa WHERE duy nhất bất kể tôi đưa vào bao nhiêu chữ AND?\\
\textbf{Đ:} Đúng vậy. Nếu muốn lọc các hàng của bảng, bạn chỉ cần một mệnh đề WHERE, nghĩa là chỉ
cần viết từ khóa WHERE một lần. Sau đó bạn thêm bao nhiêu điều kiện cũng được, nhưng hãy nối chúng
bằng AND thay vì gõ lại WHERE.

\textbf{H:} AND có bắt buộc phải viết hoa không?\\
\textbf{Đ:} Bạn không bắt buộc phải viết hoa AND vì các lệnh SQL không phân biệt hoa/thường. Tuy
vậy, viết hoa tất cả từ khóa SQL --- kể cả AND --- được coi là thực hành tốt vì giúp mã dễ đọc hơn.

\textbf{H:} Nãy giờ ta mới chỉ có nhiều yêu cầu kiểu văn bản. AND có hoạt động với các cột chứa số
không?\\
\textbf{Đ:} Chắc chắn có. Bạn có thể dùng AND để nối nhiều điều kiện trên các cột số. Bạn cũng hoàn
toàn có thể đặt một yêu cầu cho cột văn bản AND một yêu cầu khác cho cột số trong cùng mệnh đề WHERE.

\textbf{H:} Còn các điều kiện bất đẳng thức thì sao? Tôi có thể nối chúng bằng AND không?\\
\textbf{Đ:} Chắc chắn. Bạn có thể dùng bất kỳ toán tử so sánh nào (<, >, v.v\dots) ở bất cứ điều kiện
nào của mệnh đề WHERE. Nếu bạn dùng AND giữa những điều kiện đó, mọi câu đều phải đúng thì SQL mới
trả về hàng ấy.
\end{sqldumb}

\begin{sqlpencil}
Sẵn sàng thử sức với AND chưa? Head First Cafe quyết định thêm vài lựa chọn để tăng cường dòng sinh
tố của quán. Thông tin về những nguyên liệu thô đó nằm trong bảng boosts dưới đây. Hãy viết một truy
vấn thỏa mãn từng yêu cầu liệt kê bên dưới.

\begin{center}\small
\begin{tabular}{@{}llllll@{}}
\toprule
name & category & price & calories & fat\_g & benefits \\
\midrule
chia seeds & Healthy Fats & 0.30 & 135 & 9 & Rich in omega-3 fatty acids \\
flaxseeds & Healthy Fats & NULL & 120 & 12 & Rich in omega-3 fatty acids \\
matcha & Antioxidant & 0.50 & 3 & 1 & Antioxidants, mild caffeine boost \\
ginger & Spices & 0.10 & 5 & 1 & Anti-inflammatory \\
protein power & Protein & 1.00 & 120 & 2 & Concentrated source of protein \\
turmeric & Spices & 0.25 & 30 & 1 & Anti-inflammatory, antioxidants \\
honey & NULL & 0.20 & 65 & 0 & Natural sweetener \\
cinnamon & Spices & 0.05 & 5 & 0 & Anti-inflammatory, antioxidants \\
\bottomrule
\end{tabular}
\end{center}

1) Viết truy vấn tìm tên và lợi ích (benefits) của các món ‘‘Healthy Fats'' có ít hơn 130 calo mỗi
khẩu phần. \dots\dots\dots\\
2) Viết truy vấn tìm tên và calo của những món giá dưới \$0.50 nhưng cung cấp hơn 1 gam chất béo.
\dots\dots\dots\\
3) Viết truy vấn tìm tên các loại gia vị (spices) cung cấp ít nhất 1 gam chất béo và hơn 5 calo mỗi
khẩu phần. (Truy vấn này cần bao nhiêu điều kiện?) \dots\dots\dots

NOTE của sách: Chỉ chọn những cột bạn cần, và chú ý các dấu nháy đơn của bạn.

\textbf{Lời giải:}\\
1) \texttt{SELECT name, benefits FROM boosts WHERE category = 'Healthy Fats' AND calories < 130;}
--- truy vấn hỏi mọi hàng có category bằng chính xác ‘Healthy Fats' AND calories nhỏ hơn 130; bạn chỉ
cần các cột name và benefits.\\
2) \texttt{SELECT name, calories FROM boosts WHERE price < 0.50 AND fat\_g > 1;} --- cứ thoải mái dùng
điều kiện trên cột số như một phần mệnh đề WHERE có AND.\\
3) \texttt{SELECT name FROM boosts WHERE category = 'Spices' AND fat\_g >= 1 AND calories > 5;} --- ba
điều kiện; nối bao nhiêu yêu cầu tùy thích bằng các từ khóa AND bổ sung.
\end{sqlpencil}

\sectionBlue{Tồn tại OR hay không tồn tại}
\textbf{Chính xác. Bạn cần OR.} Từ nãy giờ bạn vẫn kết hợp các điều kiện trong mệnh đề WHERE bằng từ
khóa AND, nghĩa là bạn chỉ muốn những hàng thỏa cả hai yêu cầu. Nếu thay vào đó bạn muốn tìm những
hàng thỏa yêu cầu này \textit{hoặc} yêu cầu kia, bạn có thể nối các câu điều kiện bằng từ khóa SQL OR.

Abby (cầm tablet): ‘‘Em trai Ben vừa nhắn tin cho tôi. Nó muốn đưa cả nhà đi chơi tới Canada hoặc
Mexico, và nó hỏi tôi có gợi ý nào cho nó không.''

Đây là cách Abby có thể tìm trong bảng locations của cô ấy những nơi ở Canada OR Mexico:
\begin{lstlisting}
SELECT city, country
FROM locations
WHERE country = 'Canada'
OR
country = 'Mexico';
\end{lstlisting}
Ghi chú tay: dùng từ khóa OR thay vì AND; các hàng chỉ cần khớp một trong những điều kiện này.

Khi bạn dùng OR, các hàng chỉ cần thỏa một trong các câu điều kiện của bạn, nên gửi truy vấn này cho
SQL sẽ trả về mọi thành phố ở \textbf{cả hai} nước quan tâm:
\begin{lstlisting}
mysql> SELECT city, country FROM locations
    -> WHERE country = 'Canada' OR country = 'Mexico';
+-------------+---------+
| city        | country |
+-------------+---------+
| Cancun      | Mexico  |
| St. John's  | Canada  |
| Montreal    | Canada  |
| Toronto     | Canada  |
| Vancouver   | Canada  |
| Quebec City | Canada  |
+-------------+---------+
6 rows in set (0.00 sec)
\end{lstlisting}
Giờ ta dùng OR để nối hai điều kiện của mình lại; vì ta dùng OR, cột country chứa hoặc ‘Mexico'
hoặc ‘Canada'.
`;

export const LATEX_SQL4_S3 = String.raw`% ==========================================================================
% CODE MAGNETS · HỎI-ĐÁP #2 · FIRESIDE CHATS · KHÁC BIỆT AND/OR · BE THE CONDITIONAL
% ==========================================================================
\section*{CODE MAGNETS — NAM CHÂM MÃ}
Ôi không! Chúng tôi đã cẩn thận xếp sẵn mã SQL để truy vấn bảng locations lấy tên các thành phố hoặc
cách dưới bốn giờ đồng hồ hoặc có thể đến được bằng ô tô, nhưng toàn bộ nam châm đã rơi xuống sàn.
Nhiệm vụ của bạn là ghép chúng lại với nhau để tái tạo câu lệnh. Cẩn thận nhé: vài mẩu nam châm thừa
không cần dùng đã bị trộn lẫn vào. Thêm bao nhiêu dấu phẩy và dấu chấm phẩy tùy nghi.

Các mẩu nam châm: WHERE, >= 4, travel\_mode, AND, travel\_hours, WHERE, < 4, SELECT, OR, country,
city, FROM locations, <> 'USA', = 'car'.

\textbf{Lời giải:}
\begin{lstlisting}
SELECT city FROM locations
WHERE
travel_hours < 4
OR
travel_mode = 'car';
\end{lstlisting}
Ghi chú tay: bạn chỉ cần một từ khóa WHERE cho truy vấn này; nối hai câu bằng OR để tìm các hàng thỏa
một trong hai yêu cầu; điều kiện thứ nhất đúng khi travel\_hours nhỏ hơn 4\dots{} và điều kiện kia
đúng nếu travel\_mode là ‘car'.

\begin{sqldumb}
\textbf{H:} Thứ tự các câu điều kiện của tôi có quan trọng không?\\
\textbf{Đ:} Không, thứ tự không quan trọng. Bạn nhận được cùng kết quả dù viết các điều kiện theo thứ
tự nào. Ví dụ,
\begin{lstlisting}
WHERE travel_mode = 'car'
OR travel_hours < 4
\end{lstlisting}
cho bạn cùng các thành phố như trong bài tập Code Magnets. Thứ tự các điều kiện AND của bạn cũng không
quan trọng.

\textbf{H:} Nếu tôi dùng OR mà một hàng thỏa cả hai câu điều kiện thì sao?\\
\textbf{Đ:} Khi đó hàng ấy vẫn xuất hiện trong kết quả, đúng một lần.

\textbf{H:} Tôi có thể dùng OR với nhiều hơn hai điều kiện không?\\
\textbf{Đ:} Được chứ. Giống như với AND, bạn có thể nối bao nhiêu câu tùy thích bằng OR. Khi đó chỉ cần
một câu đúng là hàng xuất hiện trong kết quả.

\textbf{H:} Giữa AND và OR thực sự có khác biệt không? Chẳng phải chúng làm được việc giống nhau sao?\\
\textbf{Đ:} Có khác biệt. Dù cả hai từ khóa AND và OR đều xuất hiện trong mệnh đề WHERE, chức năng của
chúng khác nhau. Mọi điều kiện nối bằng AND phải đúng để hàng được đưa vào kết quả. Ngược lại, với OR
bạn chỉ cần một câu đúng. Nhưng đừng chỉ nghe chúng tôi nói, hãy nghe chính AND và OR trình bày thêm\dots
\end{sqldumb}

\begin{sqlfireside}
\textbf{Chuyện tối nay: AND và OR so tài cao thấp}

\textbf{AND:} Không thể tin nổi là tôi lại bị mời tham gia buổi Trò chuyện bên lò sưởi này. Giữa chúng
ta làm gì có điểm nào để so sánh! Rõ ràng tôi là cách thượng đẳng hơn để nối các câu điều kiện. Tôi bảo
đảm kết quả của bạn thỏa TẤT CẢ các yêu cầu cần thiết.

\textbf{OR:} Trừ khi thứ bạn thật sự cần là tìm những hàng thỏa BẤT KỲ yêu cầu nào.

\textbf{AND:} Trời đất, ngớ ngẩn thật. Ai mà lại cần làm thế chứ?

\textbf{OR:} Thì này, anh bạn chậm tiêu, để tìm những món thuộc một trong vài nhóm chứ sao. Như các
thành phố ở Canada, USA, hay Mexico\dots{} hoặc các nguyên liệu boost hỗ trợ ‘‘Protein'' hay ‘‘Energy.''
Trong những tình huống đó thì anh hoàn toàn vô dụng.

\textbf{AND:} Ờ, tôi đoán vậy. Và tôi cũng chẳng thèm tham gia vào những trường hợp đặc biệt đó. Nhưng
nếu ai đó có những món cực kỳ cụ thể trong đầu thì sao, chẳng hạn các nơi cần đi bằng máy bay, nằm trong
nước Mỹ, AND có thời tiết ‘‘warm to cold''?

\textbf{OR:} Ờ được, được rồi. Thu hẹp phạm vi là sở trường của anh. Nhưng tôi hữu ích hơn cho các yêu
cầu rộng. Không chỉ nhóm văn bản mà cả con số. Ví dụ, các lựa chọn boost ít calo hoặc giá thấp.

\textbf{AND:} Anh làm việc trên nhiều cột chứ?

\textbf{OR:} Tất nhiên! Tôi đâu phải hạng chỉ có một tài vặt. Tôi cho là chúng ta quả có điểm chung đó.

\textbf{AND:} Ừ, có lẽ buổi trò chuyện này cũng có ý nghĩa thật. Chúng ta giống nhau, nhưng đủ khác biệt
để đem lại lợi ích đa dạng.

\textbf{OR:} Chà\dots{} \texttt{WHERE sappy\_score >= 100 AND gone\_soft = 'yes';}
\end{sqlfireside}

\sectionBlue{Khác biệt giữa AND và OR}
Vẫn cần thuyết phục thêm? Dưới đây là một trích đoạn của bảng boosts (selected\_boosts: chia seeds,
protein power, turmeric, honey) cùng các truy vấn minh họa mọi tổ hợp điều kiện có thể --- định giá đúng
hoặc sai --- với AND và OR giữa chúng. Kết quả của \texttt{SELECT category FROM selected\_boosts}:

\begin{center}\small
\begin{tabular}{@{}ll@{}}
\toprule
mệnh đề WHERE & kết quả \\
\midrule
name = 'chia seeds' AND fat\_g = 9 & Healthy Fats \\
name = 'chia seeds' OR fat\_g = 9 & Healthy Fats \\
name = 'chia seeds' AND fat\_g = 3 & no results \\
name = 'chia seeds' OR fat\_g = 3 & Healthy Fats \\
name = 'coconut water' AND fat\_g = 9 & no results \\
name = 'coconut water' OR fat\_g = 9 & Healthy Fats \\
name = 'coconut water' AND fat\_g = 3 & no results \\
name = 'coconut water' OR fat\_g = 3 & no results \\
\bottomrule
\end{tabular}
\end{center}

\section*{BE THE CONDITIONAL — HÓA THÂN LÀM ĐIỀU KIỆN}
Nhiệm vụ của bạn là hóa thân làm điều kiện và xác định xem bạn có đạt được sự bình an nội tâm cùng một
kết quả từ bảng selected\_boosts hay không. Để tích thêm karma, hãy ghi lại vì sao hai trong số các kết
quả lại hơi khác biệt so với phần còn lại.

\texttt{SELECT category FROM selected\_boosts} --- Bạn có nhận được kết quả không? Nếu có, là gì?\\
WHERE name = ‘chia seeds' AND fat\_g <> 2; \dots\dots\\
WHERE name = ‘coconut water' AND fat\_g >= 2; \dots\dots\\
WHERE name = ‘chia seeds' AND fat\_g = 0; \dots\dots\\
WHERE name = ‘chia seeds' OR fat\_g < 2; \dots\dots\\
WHERE name = ‘chia seeds' OR fat\_g = 5; \dots\dots\\
WHERE name = ‘coconut water' OR fat\_g = 0; \dots\dots

\textbf{Lời giải:} Healthy Fats; No results; No results; Healthy Fats, Spices, NULL; Healthy Fats; NULL.
Ký hiệu <> nghĩa là ‘‘không bằng''; hai trong số các truy vấn trả về NULL trong kết quả.

Những giá trị NULL đó có thể gây rắc rối cho bạn trong các truy vấn tương lai khi bạn cần sắp xếp các
hàng hoặc tìm thông tin cụ thể. Và hóa ra, \textbf{bạn không thể chọn trực tiếp một NULL bằng ký hiệu
bằng}.
`;

export const LATEX_SQL4_S4 = String.raw`% ==========================================================================
% IS NULL · IS NULL TRONG CONSOLE · HỎI-ĐÁP #3 · KHOẢNG GIÁ · BETWEEN
% ==========================================================================
\sectionBlue{Dùng IS NULL để tìm các giá trị NULL}
Abby (chống tay hông): ‘‘Ý bạn là sao, không thể trực tiếp tìm NULL bằng ký hiệu bằng?''

Bảng boosts\_info: chia seeds | Healthy Fats; protein power | Protein; turmeric | Spices; honey | NULL.

\begin{sqlnote} NULL của chúng ta đây rồi. \end{sqlnote}

\subsectionBlue{Bạn không thể chọn trực tiếp một giá trị NULL}
Hãy nhớ rằng NULL không bằng bất cứ thứ gì, kể cả chính NULL. NULL đại diện cho dữ liệu khuyết thiếu,
hoàn toàn chưa biết. Nên không truy vấn nào sau đây hoạt động:
\begin{lstlisting}
SELECT name FROM boosts_info WHERE category = NULL;   % sai: không gi bang NULL
SELECT name FROM boosts_info WHERE category = '';     % sai: NULL khac chuoi rong
SELECT name FROM boosts_info WHERE category = 'NULL'; % sai: NULL khong la chuoi
\end{lstlisting}
Ghi chú tay: cách thứ nhất không được vì không gì có thể bằng NULL --- đó là giá trị không xác định;
cách thứ hai không được vì NULL không giống như một chuỗi rỗng; cách thứ ba --- không nhé, cố gắng tốt
đấy nhưng NULL không phải một chuỗi văn bản.

\subsectionBlue{Nhưng bạn có thể chọn nó bằng các toán tử đặc biệt}
NULL \textbf{không bằng} bất cứ thứ gì, nhưng toán tử đặc biệt của SQL, IS NULL, có thể giúp bạn tìm các
giá trị khuyết thiếu của mình.
\begin{lstlisting}
SELECT name FROM boosts_info
WHERE
category IS NULL;
\end{lstlisting}
Ghi chú tay: cuối cùng, truy vấn này trả về ‘‘honey''; cách duy nhất để chọn trực tiếp một giá trị NULL
là dùng IS NULL; những từ này không phải chuỗi văn bản nên chúng không có dấu nháy.

\sectionBlue{IS NULL trong console của bạn}
Abby (cầm điện thoại): ‘‘Tôi vẫn cần chốt một nơi trong nước Mỹ mà tôi có thể bay tới. Nhưng nếu các
giá trị NULL đang khiến tôi bỏ lỡ những điểm đến tiềm năng thì sao?''

Hãy giúp Abby bằng cách tìm các thành phố nước Mỹ có NULL ở cột travel\_mode:
\begin{lstlisting}
mysql> SELECT city, country, travel_mode FROM locations
    -> WHERE country = 'USA' AND travel_mode IS NULL;
+----------+---------+-------------+
| city     | country | travel_mode |
+----------+---------+-------------+
| New York | USA     | NULL        |
| Denver   | USA     | NULL        |
+----------+---------+-------------+
2 rows in set (0.00 sec)
\end{lstlisting}
Mọi kết quả đều có USA ở cột country và NULL ở cột travel\_mode. Biết đâu Abby sẽ thích một chuyến bay
tới Denver.

\begin{sqldumb}
\textbf{H:} Vậy IS NULL hoạt động với AND chứ?\\
\textbf{Đ:} Có. Bạn có thể nghĩ về \texttt{travel\_mode IS NULL} giống như những câu điều kiện bạn đã làm
việc từ đầu chương. Nghĩa là bạn có thể kết hợp nó với các yêu cầu khác bằng từ khóa AND.

\textbf{H:} Thế tôi cũng có thể dùng IS NULL với OR chứ?\\
\textbf{Đ:} Chắc chắn. Ví dụ, Abby có thể tìm những nơi đến được bằng máy bay hoặc khuyết giá trị
travel\_mode bằng:
\begin{lstlisting}
WHERE travel_mode = 'plane'
OR travel_mode IS NULL;
\end{lstlisting}

\textbf{H:} Tôi không được dùng dấu bằng, nhưng tôi có thể dùng các dấu bất đẳng thức với NULL không,
kiểu > NULL hay < NULL?\\
\textbf{Đ:} Không được. Bạn sẽ nhận lại NULL bất cứ khi nào dùng toán tử so sánh với NULL. Đó là cách SQL
nói ‘‘tôi không biết.'' Nếu bạn đã so sánh với NULL trong mệnh đề WHERE, RDBMS của bạn trả về một tập rỗng
vì không hàng nào đúng.
\end{sqldumb}

\sectionBlue{Chọn khoảng giá trị bằng AND và các toán tử so sánh}
Quay lại Head First Cafe, đội ngũ nhân viên giờ muốn tìm các nguyên liệu boost trong một khoảng giá cụ
thể. Họ cần tên các món boost có giá ít nhất \$0.20 nhưng không quá \$0.50.
\begin{lstlisting}
SELECT name, price FROM boosts
WHERE
price >= 0.20
AND
price <= 0.50;
\end{lstlisting}
Kết quả sẽ gồm các nguyên liệu giá đúng \$0.20 nếu có, cũng như những món giá đúng \$0.50, và mọi món có
giá giữa hai giá trị đó. Trục giá: \$0.05 (cinnamon, ginger) --- dải bôi sáng \$0.20--\$0.50 (honey, chia
seeds, turmeric, matcha) --- \$1.00 (protein power). Flaxseeds ư? Flaxseeds có giá NULL --- nó thậm chí
không nằm trên trục này.

\sectionBlue{Chỉ BETWEEN hai ta\dots{} có một cách hay hơn}
Truy vấn trước với AND và các toán tử so sánh đã chạy được, nhưng ta có thể dùng BETWEEN thay thế để đỡ
phải gõ phím. Chú ý rằng \textbf{BETWEEN bao gồm cả hai đầu mút} (\$0.20 và \$0.50). BETWEEN tương đương
với việc dùng các ký hiệu <= và >=, không phải các ký hiệu < và >.
\begin{lstlisting}
SELECT name, price FROM boosts
WHERE
price BETWEEN 0.20 AND 0.50;
\end{lstlisting}
Ghi chú tay: dùng toán tử đặc biệt BETWEEN \dots{} AND \dots{}
\begin{lstlisting}
mysql> SELECT name, price FROM boosts
    -> WHERE
    -> -- Look for prices ranging from $.20 to $.50 (inclusive)
    -> price BETWEEN 0.20 AND 0.50;
+------------+-------+
| name       | price |
+------------+-------+
| chia seeds |  0.30 |
| matcha     |  0.50 |
| turmeric   |  0.25 |
| honey      |  0.20 |
+------------+-------+
4 rows in set (0.00 sec)
\end{lstlisting}
RDBMS của bạn bỏ qua dòng bình luận giúp giải thích BETWEEN; kết quả gồm cả những nguyên liệu boost có
giá bằng đúng \$0.20 và \$0.50. Cách này cho bạn đúng cùng kết quả như truy vấn ở trang trước, nhưng
nhanh gõ hơn biết bao.
`;

export const LATEX_SQL4_S5 = String.raw`% ==========================================================================
% MÀI BÚT CHÌ #2 (BETWEEN) · LIKE · WILDCARDS · HỎI-ĐÁP #4 · MÀI BÚT CHÌ #3
% ==========================================================================
\begin{sqlpencil}
Hãy thử BETWEEN bằng cách trả lời vài yêu cầu cho Head First Cafe dựa trên bảng boosts của quán
(bảng 8 hàng như trên).

1) Tìm tên và lợi ích của mọi nguyên liệu khuyết giá (missing prices) hoặc có giá trong khoảng \$0.10
đến \$0.25. (Bạn có nhớ toán tử đặc biệt dành cho việc này không?) \dots\dots\dots\\
2) Thử BETWEEN trên văn bản. Viết một truy vấn lấy tên các món boost bắt đầu bằng những chữ cái từ F
đến M. \dots\dots\dots\\
3) Bạn nghĩ kết quả của truy vấn này sẽ là gì? \dots\dots

\textbf{Lời giải:}\\
1) \texttt{SELECT name, benefits FROM boosts WHERE price IS NULL OR price BETWEEN 0.10 AND 0.25;} ---
chính là IS NULL đấy, và nó được kết hợp với câu BETWEEN thông qua OR.\\
2) \texttt{SELECT name FROM boosts WHERE name BETWEEN 'F' AND 'N';} --- mẹo nhé: ta phải dùng chữ cái sau
‘‘M'' để chắc chắn lấy được các nguyên liệu bắt đầu bằng M; ví dụ ‘‘matcha'' đứng sau ‘‘M'' theo bảng
chữ cái.\\
3) Kết quả: flaxseeds, ginger, honey, matcha.

\textbf{Số hay văn bản nhỏ hơn nên đặt trước trong BETWEEN.}
\begin{lstlisting}
SELECT name, price FROM boosts
WHERE
price BETWEEN 0.50 AND 0.20;   % -> No results
\end{lstlisting}
Thứ tự đặt trong BETWEEN rất quan trọng: cách viết này thực chất đòi hỏi giá vừa lớn hơn hoặc bằng
\$0.50 vừa nhỏ hơn hoặc bằng \$0.20 --- nên chẳng hàng nào khớp cả.
\end{sqlpencil}

\sectionBlue{Trong khi đó, Abby mơ về nắng ấm\dots}
Ở New York sắp vào đông, và Abby vẫn mơ tưởng một kỳ nghỉ ở miền nhiệt đới. Abby (chỉ bảng trắng vẽ
hàng dừa và võng): ‘‘Tôi cần tìm một nơi có thời tiết ấm áp, nhưng gõ tất cả mấy chữ OR này thật kiệt
sức!''
\begin{lstlisting}
SELECT city, weather
FROM locations
WHERE
weather = 'warm'
OR
weather = 'warm, humid'
OR
weather = 'warm to cold'
OR
weather = 'mild to warm'
OR ...
\end{lstlisting}
Ghi chú tay: các thành phố trong bảng locations có đủ kiểu mô tả thời tiết, gồm những mô tả này và còn
nhiều hơn nữa; danh sách các mô tả thời tiết ấm áp còn dài nữa\dots{} và Abby còn chưa đưa vào những nơi
có ‘‘hot'' như một phần mô tả thời tiết của chúng.

\sectionBlue{Tiết kiệm thời gian với LIKE}
Có quá nhiều biến thể cho các mô tả thời tiết, khiến truy vấn của Abby khá dài và khó gõ hết. Dùng chừng
ấy chữ OR sẽ tốn khá nhiều thời gian. May thay, có một từ khóa tiết kiệm thời gian --- LIKE --- mà khi
dùng cùng một \textbf{ký tự đại diện}, sẽ tìm một phần của chuỗi văn bản và trả về mọi chỗ khớp.
\begin{lstlisting}
SELECT city, weather
FROM locations
WHERE weather LIKE '%warm%';
\end{lstlisting}
Ký tự đại diện ra tay: hai dấu phần trăm kẹp quanh từ ‘‘warm'' bên trong cặp nháy đơn nghĩa là ‘‘warm''
có thể đứng ở đầu, giữa, hoặc cuối chuỗi weather.
\begin{lstlisting}
mysql> SELECT city, weather FROM locations
    -> WHERE weather LIKE '%warm%';
+-------------------+---------------+
| city              | weather       |
+-------------------+---------------+
| Boston            | warm to cold  |
| Chicago           | warm to cold  |
| Cancun            | warm, humid   |
| Rio de Janeiro    | warm, humid   |
| Martha's Vineyard | warm to cold  |
| Sydney            | warm          |
| Montreal          | warm to cold  |
| Honolulu          | warm          |
| Montauk           | warm to cool  |
| Barcelona         | warm          |
| Zagreb            | warm to cold  |
| Cape Town         | mild to warm  |
| Auckland          | mild to warm  |
| San Diego         | warm          |
+-------------------+---------------+
14 rows in set (0.00 sec)
\end{lstlisting}
Truy vấn này ngắn hơn nhiều so với truy vấn dài toàn OR của Abby; đôi khi ‘‘warm'' đứng ở đầu\dots{} có
khi đứng một mình\dots{} hoặc ở cuối đoạn văn bản weather.

\sectionBlue{Cho tôi mua một ký tự đại diện, cám ơn}
LIKE thích kết đôi với hai ký tự đại diện: dấu phần trăm \%, và dấu gạch dưới \_. Ký tự đại diện là quân
bài thay thế cho những ký tự thực sự ở đó. Và chúng có thể đại diện cho bất kỳ ký tự nào trong một chuỗi.
Đúng như bạn thấy trong ví dụ, dấu phần trăm \% có thể thay cho \textbf{bất kỳ số lượng ký tự chưa biết
nào}, kể cả không ký tự nào.
\begin{lstlisting}
SELECT city, country FROM locations
WHERE country LIKE 'U%';
\end{lstlisting}
Dấu phần trăm thay cho 0, 1, 2, hoặc bất kỳ số lượng ký tự chưa biết nào; mẫu này khớp mọi nước bắt đầu
bằng chữ ‘‘U'', gồm USA, UK, và Uruguay.

Dấu gạch dưới \_ thay cho đúng \textbf{một ký tự chưa biết}.
\begin{lstlisting}
SELECT city, country FROM locations
WHERE country LIKE 'U_';
\end{lstlisting}
Chỉ những nước bắt đầu bằng ‘‘U'' và có đúng một ký tự nữa, như UK, mới khớp.

Abby (ngồi ghế băng): ‘‘Khoan đã. Vì sao trong ví dụ ‘warm' có hai dấu phần trăm, mà với các nước bắt đầu
bằng ‘U' lại chỉ có một?''

\subsectionBlue{Bạn có thể dùng bao nhiêu ký tự đại diện tùy thích}
Trong ví dụ ‘‘warm'', ta tìm những chuỗi chứa từ ‘‘warm'', và ‘‘warm'' có thể đứng ở đầu chuỗi, ở cuối,
hoặc đứng một mình. Nên ta có \% ở cả đầu lẫn cuối vì ký tự có thể nằm ở cả hai chỗ. Trong ví dụ ‘‘U'',
ta chỉ muốn những nước bắt đầu bằng ‘‘U''. Ký tự chỉ có thể đứng sau ‘‘U'', nên đó là nơi ta đặt dấu \%.

Bạn còn có thể dựng những mẫu phức tạp hơn nữa để dùng với LIKE. Ví dụ,
\begin{lstlisting}
WHERE country LIKE '_a%a%'
\end{lstlisting}
(một ký tự đơn, tiếp theo là ‘‘a''; bất kỳ ký tự nào giữa hai chữ ‘‘a'' và sau chữ ‘‘a'' cuối) khớp
‘‘Canada'', ‘‘Japan'', và ‘‘Tanzania''.

\begin{sqldumb}
\textbf{H:} Nếu chuỗi không có ký tự thừa nào ở chỗ ký tự đại diện thì sao?\\
\textbf{Đ:} Dấu phần trăm vẫn hoạt động nhưng dấu gạch dưới thì không. Ví dụ, bạn khớp được ‘‘warm''
bằng ‘\%warm\%' nhưng không khớp bằng ‘\_\_warm\_\_'.

\textbf{H:} Chuyện hoa/thường có quan trọng không?\\
\textbf{Đ:} Không. Hãy nhớ SQL không phân biệt hoa/thường. Nghĩa là bạn có thể tìm những từ bắt đầu bằng
K bằng mẫu chuỗi ‘K\%' hoặc ‘k\%'. Cả hai đều khớp các từ có K hoa và k thường.

\textbf{H:} Vì sao ta cần LIKE với mấy ký tự đại diện này thay vì dấu =?\\
\textbf{Đ:} Dấu bằng và LIKE có chức năng khác nhau. Dấu bằng chỉ tìm khớp chính xác. Ví dụ,
\texttt{WHERE weather = 'warm'} chỉ trả về những hàng có cột weather giống hệt từ ‘‘warm''. Và
\texttt{WHERE travel\_hours = 4} chỉ cho các hàng có travel\_hours bằng đúng 4. Ngược lại, LIKE dành cho
khớp mẫu. Với LIKE, bạn có thể tìm các chuỗi con hoặc bất kỳ mẫu văn bản nào bạn mơ ước được.

\textbf{H:} Tôi có thể dùng LIKE cho các kiểu dữ liệu khác như giá trị số hay ngày tháng không?\\
\textbf{Đ:} Được chứ. Cứ thoải mái dùng LIKE để tìm mẫu trong các cột số, ngày tháng, hoặc giờ giấc. Tuy
nhiên khi dùng LIKE, bạn luôn phải bọc mẫu chuỗi trong một cặp nháy đơn. Mệnh đề WHERE này tìm mọi ngân
sách bắt đầu bằng chữ số 2:
\begin{lstlisting}
WHERE budget LIKE '2%'
\end{lstlisting}
Dù cột budget trong bảng locations chứa số nguyên, ta vẫn bọc mẫu tìm kiếm ‘2\%' trong cặp nháy đơn.
\end{sqldumb}

\begin{sqlpencil}
Head First Cafe cuối cùng đã ra mắt dòng sinh tố mới kèm boosts. Nhưng ôi không! Máy in hóa đơn bị chuyển
sang chế độ SQL LIKE, và tên mọi khách hàng đều biến thành các mẫu chuỗi. Bạn có thể giúp nối các khách
đang chờ với đồ uống của họ và tránh thảm họa không? Không phải khách nào cũng đã gọi món, có người gọi
nhiều món, và vài khách sẽ khớp cùng một thức uống.

Khu vực khách chờ: Jimmy, Tina, Tamara, Josh, Tonya, Tim, Thomas. Bốn cốc sinh tố mang mẫu:
\texttt{WHERE name LIKE 'J\%'} \dots\dots{}; \texttt{WHERE name LIKE 'Ti\_'} \dots\dots{};
\texttt{WHERE name LIKE 'T\%a'} \dots\dots{}; \texttt{WHERE name LIKE '\_im\%'} \dots\dots

\textbf{Lời giải:} ‘J\%' $\to$ Jimmy, Josh (khớp mọi tên bắt đầu bằng ‘‘J''); ‘Ti\_' $\to$ Tim (mẫu yêu cầu
đúng một chữ cái sau ‘‘Ti'', nên Tina không dùng được); ‘T\%a' $\to$ Tina, Tamara, Tonya (Thomas bắt đầu
bằng ‘‘T'' nhưng không kết thúc bằng ‘‘a'' --- không khớp); ‘\_im\%' $\to$ Jimmy, Tim (dấu phần trăm có
thể thay cho không ký tự thừa nào, nên Tim vẫn ổn).
\end{sqlpencil}
`;

export const LATEX_SQL4_S6 = String.raw`% ==========================================================================
% IN / NOT IN · BRAIN POWER · NOT · HỎI-ĐÁP #5 · MÀI BÚT CHÌ #4 · WHERE FOR THE WIN
% ==========================================================================
\sectionBlue{Hoặc là bạn IN\dots}
Abby (cầm tablet): ‘‘Lại một cuộc gọi khẩn từ em Ben. Dù biết ơn những gợi ý ban đầu của tôi, giờ nó đã
mở rộng tìm kiếm sang Canada, Mexico, France, và Spain. Tôi thương Ben lắm, nhưng mấy chữ OR này đang
thành cực hình\dots''
\begin{lstlisting}
SELECT city, country
FROM locations
WHERE
country = 'Canada'
OR
country = 'Mexico'
OR
country = 'France'
OR
country = 'Spain';
\end{lstlisting}
Mỗi nước một dòng thế này cơ đấy. Thay vì chừng ấy chữ OR, ta có thể đơn giản hóa truy vấn bằng
\textbf{từ khóa IN}. Hãy dùng IN với một tập giá trị đặt trong dấu ngoặc đơn. Khi giá trị cột khớp một
trong các phần tử của tập, kết quả sẽ gồm hàng đó.
\begin{lstlisting}
SELECT city, country
FROM locations
WHERE country IN
('Canada', 'Mexico',
'France', 'Spain');
\end{lstlisting}
Mọi khả năng khớp nằm trong này; IN cho RDBMS biết một tập giá trị sắp xuất hiện.
\begin{lstlisting}
mysql> SELECT city, country FROM locations
    -> WHERE country IN
    -> ('Canada', 'Mexico', 'France', 'Spain');
+-------------+---------+
| city        | country |
+-------------+---------+
| Cancun      | Mexico  |
| St. John's  | Canada  |
| Paris       | France  |
| Montreal    | Canada  |
| Toronto     | Canada  |
| Barcelona   | Spain   |
| Vancouver   | Canada  |
| Quebec City | Canada  |
| Marseille   | France  |
+-------------+---------+
9 rows in set (0.00 sec)
\end{lstlisting}
Những nơi này đều IN Canada, Mexico, France, hoặc Spain.

\sectionBlue{\dots hoặc bạn NOT IN}
Dĩ nhiên, giờ Abby lại tò mò. Những nơi nào nằm ở các nước khác với những nước em trai cô ấy đang cân
nhắc? Để tìm các thành phố ở những nước khác, ta có thể thêm từ khóa NOT vào câu IN của mình. NOT
\textbf{cho bạn kết quả ngược lại}, mọi thứ không khớp tập hợp. Hình bóng suy tư: ‘‘Một ngày bạn còn IN,
ngày hôm sau bạn đã \sout{OUT} NOT IN.''
\begin{lstlisting}
SELECT city, country
FROM locations
WHERE country NOT IN
('Canada', 'Mexico',
'France', 'Spain');
\end{lstlisting}
Dùng NOT IN là báo cho phần mềm của bạn biết kết quả không nằm trong tập giá trị.
\begin{lstlisting}
mysql> SELECT city, country FROM locations
    -> WHERE country NOT IN
    -> ('Canada', 'Mexico', 'France', 'Spain');
+-------------------+-----------+
| city              | country   |
+-------------------+-----------+
| Boston            | USA       |
| New Delhi         | India     |
| Chicago           | USA       |
| Rome              | Italy     |
| Rio de Janeiro    | Brazil    |
| London            | UK        |
| Martha's Vineyard | USA       |
| New Orleans       | USA       |
| Princeton         | USA       |
| Marrakesh         | Morocco   |
| Sydney            | Australia |
| Austin            | USA       |
... (con nhieu hang nua) ...
\end{lstlisting}
Bạn sẽ không tìm thấy nước nào trong nhóm đã cho ở trong kết quả; số nơi NOT IN những nước đó còn nhiều
hơn số nơi IN chúng lắm\dots

\begin{sqlbrain}
Vì sao có khi bạn lại chọn dùng NOT IN thay vì IN?
\end{sqlbrain}

\sectionBlue{Và đó CHƯA phải tất cả về NOT}
Bạn cũng có thể dùng NOT với BETWEEN và LIKE. Trong những trường hợp này, bạn có thể đặt \textit{NOT
ngay trước từ khóa}. Đây là vài ví dụ:
\begin{lstlisting}
SELECT name FROM boosts
WHERE calories NOT BETWEEN 20 AND 80;

SELECT name FROM boosts
WHERE benefits NOT LIKE '%Anti-inflammatory%'
AND benefits NOT LIKE '%omega-3%';
\end{lstlisting}
Câu thứ nhất tìm tên mọi món boost calo thấp hoặc cao bằng cách loại trừ những món giữa 20 và 80 calo
(có chữ NOT ngay trước BETWEEN); câu thứ hai tìm các món boost không có lợi ích ‘‘Anti-inflammatory''
hay ‘‘omega-3''.

\begin{sqldumb}
\textbf{H:} Nhưng tôi đã thấy NOT đứng ngay sau WHERE trong một truy vấn mà?\\
\textbf{Đ:} Đúng, cách đó cũng chạy. Ở vị trí ấy, NOT phủ định điều kiện đứng sau nó. Nghĩa là các mệnh
đề sau tương đương nhau:
\begin{lstlisting}
WHERE country NOT IN ('USA', 'Canada')
WHERE NOT country IN ('USA', 'Canada')
\end{lstlisting}
Bạn sẽ chỉ thấy NOT IN xuất hiện thường xuyên hơn thôi.

\textbf{H:} NOT có hoạt động với các toán tử so sánh không?\\
\textbf{Đ:} Có, nhưng bạn hầu như không cần đến vì các toán tử so sánh vốn đã có toán tử ngược. Hai cách
sau cùng làm một việc:
\begin{lstlisting}
WHERE NOT country = 'USA'
WHERE country <> 'USA'
\end{lstlisting}
Dấu bằng (=) và dấu khác (<>) là cặp ngược nhau. Ngược của > là <=, và ngược của < là >=.

\textbf{H:} Còn NOT với IS NULL thì hoạt động ra sao?\\
\textbf{Đ:} Nếu muốn tìm những hàng không có giá trị NULL ở một cột nhất định, bạn có thể dùng NOT. Bạn
có thể thử:
\begin{lstlisting}
WHERE NOT country IS NULL
\end{lstlisting}
Nhưng cách này cũng chạy, và bạn sẽ gặp nó thường xuyên hơn:
\begin{lstlisting}
WHERE country IS NOT NULL
\end{lstlisting}

\textbf{H:} Còn NOT với AND và OR thì sao?\\
\textbf{Đ:} Bạn chắc chắn dùng được NOT với AND và OR như ta đã làm trong ví dụ boosts ở trên. Bạn chỉ
phủ định từng điều kiện riêng lẻ trước khi nối chúng bằng AND hoặc OR. Câu này tìm các món boost có
antioxidants nhưng không bắt đầu bằng ‘‘T'':
\begin{lstlisting}
SELECT * FROM boosts
WHERE benefits LIKE '%antioxidants%'
AND name NOT LIKE 't%';
\end{lstlisting}
\end{sqldumb}

\begin{sqlpencil}
Viết lại mỗi truy vấn sau sao cho mệnh đề WHERE đơn giản nhất có thể. Bạn có thể dùng AND, OR, NOT,
BETWEEN, LIKE, IN, IS NULL, và các toán tử so sánh để hỗ trợ. (Bảng boosts 8 hàng như trên.)

1) \texttt{SELECT name FROM boosts WHERE NOT fat\_g > 1;}\\
2) \texttt{SELECT name FROM boosts WHERE NOT benefits = 'Rich in omega-3 fatty acids';}\\
3) \texttt{SELECT name FROM boosts WHERE price <= 0.30 AND NOT price < 0.10;}\\
4) \texttt{SELECT name FROM boosts WHERE name IN ('chia seeds', 'cinnamon');}\\
5) \texttt{SELECT name FROM boosts WHERE calories LIKE '1\_\_';}\\
6) \texttt{SELECT name FROM boosts WHERE category <> 'Spices' AND category <> 'Antioxidant';}

NOTE của sách: (bài 1) Bạn được phép giả định sẽ không có hàng nào thêm vào bảng boosts trong bài này.
(bài 5) Ở đây có hai dấu gạch dưới. Mệnh đề này thực sự đang tìm gì?

\textbf{Lời giải:}\\
1) \texttt{WHERE fat\_g <= 1;} --- NOT ở đây là không cần thiết; hãy chắc chắn dùng <= để lấy cả những món
có đúng 1 gam chất béo.\\
2) \texttt{WHERE benefits <> 'Rich in omega-3 fatty acids';}\\
3) \texttt{WHERE price BETWEEN 0.10 AND 0.30;}\\
4) \texttt{WHERE name LIKE 'c\%';} --- chỉ những món boost này bắt đầu bằng chữ ‘‘c''.\\
5) \texttt{WHERE calories >= 100;} --- mẫu ‘1\_\_' tìm calo bắt đầu bằng 1 theo sau đúng 2 chữ số; không
món nào trong bảng boosts có 200 calo trở lên, nên ta an tâm viết >= 100.\\
6) \texttt{WHERE category NOT IN ('Spices', 'Antioxidant');} --- WHERE NOT category IN ('Spices',
'Antioxidant') cũng chạy. Liệu ‘‘honey'' có xuất hiện trong những kết quả này không?
\end{sqlpencil}

\sectionBlue{WHERE mang về chiến thắng}
Abby (chống tay hông, phấn khởi): ‘‘Không thể tin nổi là chúng ta đã làm được bấy nhiêu thứ với WHERE!
Tôi đã chọn được một nơi trong nước Mỹ AND xứng đáng đi máy bay, đã giúp em trai tôi lên kế hoạch cho kỳ
nghỉ gia đình IN một tập hợp các nước, và đã dùng LIKE để dựng danh sách những nơi thời tiết ấm áp cho
chuyến đi tương lai. Cảm ơn vì tất cả sự trợ giúp của bạn. WHERE thật tuyệt vời, và tôi nghĩ mình sẽ còn
bận rộn dài dài với việc tìm kiếm những địa điểm thỏa đủ thứ tiêu chí khác nhau.'' --- Abby, một người
hâm mộ mới của WHERE.

Nghe chừng Abby phấn chấn hơn nhiều ở cuối chương so với khi ta gặp cô ấy lúc mở đầu. Bạn đang tiến bộ
vượt bậc. Thực tế, bạn đang nổi tiếng dần vì khả năng SQL của mình. Đây là Josh với một yêu cầu mới:

Josh (bạn học cùng trường và cộng tác viên tiềm năng, đeo tai nghe đỏ): ‘‘Này, tớ thấy cậu quanh khu giảng
đường suốt, và chuyện cậu khớp đúng đơn hàng của tớ ở Head First Cafe thật quá đỉnh! Tớ đang nghĩ tới
việc dựng một cơ sở dữ liệu SQL cho các nhà hàng quanh đây, nhưng thông tin thì đổi hoài\dots{} Chương sau
nếu cậu không bận, cậu có thể vào hỗ trợ tớ một tay không?''
`;

export const LATEX_SQL4_S7 = String.raw`% ==========================================================================
% SQLCROSS · HỘP CÔNG CỤ · BULLET POINTS · LỜI GIẢI Ô CHỮ
% ==========================================================================
\sectionBlue{SQLcross — ô chữ SQL}
Hãy lọc bỏ mọi tiếng ồn và điền vào ô chữ về chủ đề lọc các hàng SQL này.

\textbf{Hàng ngang (Across):}\\
1. Từ khóa này tương đương với việc dùng hai câu so sánh, một với >= và một với <=.\\
4. Để lấy các hàng có giá dưới \$0.50 hoặc thuộc nhóm ‘‘Antioxidant'', hãy dùng cái này trong WHERE.\\
8. Ký tự đại diện này thay cho đúng một ký tự.\\
9. Từ khóa này rất hợp để tìm mọi tên bắt đầu bằng chữ cái ‘‘J''.\\
10. Các hàng khớp \underline{\hspace{1.2cm}} điều kiện nối bằng OR; các hàng khớp \underline{\hspace{1.2cm}}
điều kiện nối bằng AND. (2 từ)

\textbf{Hàng dọc (Down):}\\
2. Dùng một trong những thứ này để tìm mẫu chuỗi với LIKE.\\
3. \underline{\hspace{1.2cm}} bảo đảm giá trị cột của bạn không nằm trong tập hợp được đưa ra. (2 từ)\\
5. Để rút gọn \texttt{WHERE NOT col = 'example'}, hãy chuyển sang ký hiệu này. (2 từ)\\
6. Số ký tự chưa biết ít nhất mà \% có thể thay thế khi dùng với LIKE.\\
7. Để tránh giá trị khuyết thiếu trong một cột nhất định, hãy dùng toán tử đặc biệt IS
\underline{\hspace{1.2cm}}. (2 từ)

\sectionBlue{Hộp công cụ SQL của bạn}
Lại thêm một ngăn nữa! Khi rong ruổi khắp Chương 4, bạn đã thu thập được vài kỹ năng quý giá cho hộp công
cụ SQL của mình. Hãy xem những từ khóa và toán tử đặc biệt mới này và tự thưởng cho bản thân vì đã chấp
nhận thử thách.

\begin{itemize}
  \item \textbf{AND} --- Kết hợp các câu điều kiện trong mệnh đề WHERE của bạn bằng cách thỏa TẤT CẢ các yêu cầu.
  \item \textbf{OR} --- Kết hợp các câu điều kiện trong mệnh đề WHERE của bạn bằng cách thỏa BẤT KỲ yêu cầu nào.
  \item \textbf{IS NULL} --- Vì bạn không thể chọn trực tiếp một NULL bằng =, IS NULL giúp bạn tìm những hàng khuyết thông tin.
  \item \textbf{LIKE (với \% và \_)} --- Dùng LIKE cùng các ký tự đại diện để tìm kiếm xuyên qua các phần của chuỗi văn bản, con số, ngày tháng, hoặc giờ giấc.
  \item \textbf{BETWEEN} --- Cho phép bạn chọn các khoảng giá trị, bao gồm cả hai đầu mút.
  \item \textbf{IN} --- Khớp với bất kỳ giá trị nào trong tập hợp được đưa ra.
  \item \textbf{NOT} --- Phủ định kết quả của bạn và lấy các giá trị ngược lại.
\end{itemize}

\sectionBlue{Bullet points — điểm chính chương 4}
\begin{itemize}
  \item Để hỏi những hàng thỏa nhiều hơn một yêu cầu, hãy nối các câu điều kiện của bạn bằng AND.
  \item Nếu thay vào đó bạn cần những hàng thỏa ít nhất một yêu cầu, hãy áp dụng OR.
  \item Đừng dùng = NULL; hãy tìm các giá trị khuyết thiếu bằng IS NULL.
  \item Hãy thử BETWEEN nếu bạn cần các giá trị trong một khoảng nhất định. Nó hoạt động cả với văn bản.
  \item Bạn có thể tìm mẫu chuỗi bằng LIKE. Dùng \% thay cho bất kỳ số ký tự nào, và \_ đại diện đúng một ký tự chưa biết.
  \item Khi một cột cần khớp một trong một tập giá trị, hãy thử IN kèm các lựa chọn trong dấu ngoặc đơn.
  \item Lấy kết quả ngược lại bằng cách đưa NOT vào. Nó đi được với IN, BETWEEN, LIKE, IS NULL, và các toán tử so sánh.
\end{itemize}

\sectionBlue{Lời giải SQLcross}
Hàng ngang: 1 BETWEEN · 4 OR · 8 UNDERSCORE · 9 LIKE · 10 ANY ALL.\\
Hàng dọc: 2 WILDCARD · 3 NOT IN · 5 NOT EQUAL · 6 ZERO · 7 NOT NULL.

Lưới ô chữ đã điền (hàng ngang trên xuống dưới):\\
BETWEEN (1 ngang, W ở cột 4 bắt đầu 2 dọc, N ở cột 7 bắt đầu 3 dọc); I (2 dọc) + OR (4 ngang); N (5
dọc), L (2 dọc), T (3 dọc); O, D, I; T, C, Z (6 dọc), N; E, A, E, N (7 dọc); Q, R, UNDERSCORE (8 ngang)
giao O (7 dọc) và U (8 ngang); A (5 dọc), O (6 dọc); LIKE (9 ngang, L chung 5 dọc); ANYALL (10 ngang, L
cuối chung 7 dọc NOTNULL).
`;

export const FULL_LATEX_DOCUMENT_SQL4 = [
  LATEX_PREAMBLE_SQL4,
  String.raw`\begin{document}`,
  String.raw`\title{\textbf{SQL --- Head First SQL (2nd Edition, Early Release)}\\[4pt]
  \large Chương 4: Better WHERE Clauses --- Filtering Rows (Mệnh đề WHERE tốt hơn: Lọc các hàng)\\[2pt]
  \normalsize Bản tiếng Việt ĐẦY ĐỦ (62 trang sách) kèm mã lệnh MySQL nguyên bản}
\author{}
\date{}
\maketitle
\thispagestyle{fancy}`,
  LATEX_SQL4_S1,
  LATEX_SQL4_S2,
  LATEX_SQL4_S3,
  LATEX_SQL4_S4,
  LATEX_SQL4_S5,
  LATEX_SQL4_S6,
  LATEX_SQL4_S7,
  String.raw`\end{document}`,
].join('\n');

export const LATEX_SECTIONS_SQL4: LatexSectionItemSQL4[] = [
  {
    id: 'full',
    pageNumber: 'Cả chương',
    title: 'Toàn bộ Chương 4: Better WHERE Clauses — Filtering Rows',
    subtitle: 'Bản LaTeX đầy đủ 62 trang sách — không cắt bớt',
    latexCode: FULL_LATEX_DOCUMENT_SQL4,
  },
  { id: 's1', pageNumber: 'Tr. 1–7', title: 'Mở đầu · Giấy tờ thất lạc · Nhiều yêu cầu · AND', subtitle: 'console USA/plane, AND 7 rows, giá trị khuyết', latexCode: LATEX_SQL4_S1 },
  { id: 's2', pageNumber: 'Tr. 8–16', title: 'Hỏi-đáp #1 · Mài bút chì #1 · OR · console Canada/Mexico', subtitle: '6 Q&A, boosts, 3 truy vấn AND, OR 6 rows', latexCode: LATEX_SQL4_S2 },
  { id: 's3', pageNumber: 'Tr. 17–26', title: 'Code Magnets · Hỏi-đáp #2 · Fireside · AND/OR khác nhau · Be the conditional', subtitle: 'nam châm mã, đối thoại AND↔OR, 8 tổ hợp, 6 điều kiện', latexCode: LATEX_SQL4_S3 },
  { id: 's4', pageNumber: 'Tr. 27–33', title: 'IS NULL · console IS NULL · Hỏi-đáp #3 · khoảng giá · BETWEEN', subtitle: 'boosts_info, 3 cách sai, New York/Denver, trục giá', latexCode: LATEX_SQL4_S4 },
  { id: 's5', pageNumber: 'Tr. 34–44', title: 'Mài bút chì #2 · LIKE · wildcards · Hỏi-đáp #4 · Mài bút chì #3', subtitle: 'BETWEEN text, %warm%, U%, _a%a%, cốc LIKE', latexCode: LATEX_SQL4_S5 },
  { id: 's6', pageNumber: 'Tr. 45–56', title: 'IN / NOT IN · NOT · Hỏi-đáp #5 · Mài bút chì #4 · WHERE for the win', subtitle: '9 rows IN, 12 rows NOT IN, 6 truy vấn rút gọn, Josh', latexCode: LATEX_SQL4_S6 },
  { id: 's7', pageNumber: 'Tr. 57–62', title: 'SQLcross · Hộp công cụ · Bullet points · Lời giải ô chữ', subtitle: '10 clues, 7 thẻ công cụ, 7 điểm chính, lưới đã điền', latexCode: LATEX_SQL4_S7 },
];
