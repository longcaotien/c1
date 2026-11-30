export interface LatexSectionItemSQL1 {
  id: string;
  pageNumber: string;
  title: string;
  subtitle: string;
  latexCode: string;
}

/* ==========================================================================
   BẢN LaTeX ĐẦY ĐỦ — SQL, CHƯƠNG 1: DATABASES AND TABLES
   (Head First SQL, 2nd Edition — Early Release) — bản tiếng Việt, KHÔNG CẮT BỚT
   Biên dịch bằng pdflatex/xelatex (gói listings, tcolorbox, babel vietnamese)
   ========================================================================== */

export const LATEX_PREAMBLE_SQL1 = String.raw`% ==========================================================================
% SQL — HEAD FIRST SQL (2ND EDITION, EARLY RELEASE), CHƯƠNG 1
% Databases and Tables: Organizing Your Information — bản tiếng Việt đầy đủ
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

\usepackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrulewidth}{0pt}
\fancyfoot[C]{\thepage}
\fancyhead[L]{\sffamily\footnotesize\color{black!55}SQL · Chương 1: Databases and Tables}

\setlength{\parindent}{1em}
\setlength{\parskip}{0.4em}
`;

export const LATEX_SQL1_S1 = String.raw`% ==========================================================================
% MỞ ĐẦU + ĐỊNH HÌNH DỮ LIỆU + DANH MỤC + DỰNG BẢNG
% ==========================================================================
\sectionBlue{Ghi chú cho độc giả bản Early Release}
Với ebook Early Release, bạn nhận sách ở dạng sớm nhất --- nội dung thô chưa biên tập của tác
giả --- để tận dụng các công nghệ này từ rất lâu trước khi sách chính thức phát hành. Đây sẽ
là chương 1 của cuốn sách hoàn chỉnh; kho GitHub sẽ được kích hoạt sau này. Góp ý cải thiện nội
dung/ví dụ hoặc báo tài liệu còn thiếu: mpotter@oreilly.com.

\sectionBlue{Mở đầu: Đã đến lúc đưa trật tự vào dữ liệu của bạn}
Ngày nay, gần như mọi khía cạnh của cuộc sống đều dính tới dữ liệu: các ứng dụng trên điện
thoại, cách bảng tin mạng xã hội hiện ra, và cả những ghi chép tỉ mỉ về thói quen dùng chỉ nha
khoa. Nhưng tất cả thông tin đó chỉ hữu ích khi được sắp xếp theo cách có ý nghĩa, để bạn tìm
được thứ mình muốn, vào đúng lúc mình muốn. Bạn cần một hệ thống giúp lưu trữ và tổ chức dữ
liệu, và cần nó ngay bây giờ. Các \textbf{bảng (table)} cho phép thiết lập luật lệ và trật tự,
nhào nặn những mẩu thông tin rời rạc thành tài sản giá trị, sẵn sàng khai thác. Hãy lật trang,
bước vào, và tận hưởng thế giới ngăn nắp của các cơ sở dữ liệu quan hệ.

\sectionBlue{Định hình dữ liệu của bạn}
Abby (New York City, người mê du lịch): “Tôi yêu du lịch và mơ về những nơi xa xôi. Khi nảy ra
ý tưởng cho chuyến phiêu lưu tiếp theo, tôi phải ghi vội lại --- bất kể đang ở đâu. Giờ tôi có
kha khá ghi chú rồi, và thực sự cần tổ chức lại tất cả.” Chỉ một ghi chú của cô:
\textit{Paris, France --- Budget: \$2,500 --- Mild to cool weather --- 7-hour plane ride ---
Activities: Visit museums, Shopping --- Attractions: Eiffel Tower, Louvre Museum, Notre-Dame.}

Bộ sưu tập sổ tay, mẩu giấy của Abby đã quá tải (22 ghi chú: Vancouver, Marrakech, Tokyo, Rio
de Janeiro, Newport, Philadelphia, Honolulu, Istanbul, Miami, Sydney, Boston, Athens, New
Orleans, Rome, Chicago, Bangkok, Cancun, Dubai, Prague, London, Barcelona, Cape Town) --- lớn
tới mức cô không tìm lại nổi chi tiết chuyến đi, dù năm nay cô muốn một chuyến đi lớn.

\begin{sqlnote}\textbf{Brain power:} Có cách nào tốt hơn để tổ chức chỗ thông tin này không?
Bạn có ghi chú nào giống thế cần hệ thống tổ chức tốt hơn không? --- “Ừ nhỉ, còn database thì
sao? Chẳng phải đó chính là chủ đề cuốn sách này sao?”\end{sqlnote}

Chuẩn luôn. Một \textbf{database} chính xác là thứ chúng ta cần: bản biểu diễn số của toàn bộ
ghi chú; cấu trúc thông tin gọn gàng, logic; truy cập bất cứ lúc nào. Nhưng trước tiên phải
hình dung muốn lưu loại dữ liệu nào và phân loại ra sao.

\begin{sqlpencil}
Dưới đây là vài ghi chú của Abby (Tokyo; Istanbul; Barcelona; Boston). Các mục có những loại
thông tin nào chung? Đặt nhãn mô tả cho mỗi danh mục và viết vào chỗ trống (đã điền sẵn
Budget, Weather).

\textbf{Lời giải:} City, Country, Budget, Weather, Travel Mode, Travel Hours, Activities,
Attractions. Chú thích sách: tách city/country riêng giúp dễ sắp xếp hoặc lọc về sau; Abby đã
tự đặt tên “Budget”, “Activities”, “Attractions”; cần danh mục “Travel Mode” vì các nơi đến
bằng máy bay, tàu hỏa hoặc ô tô.
\end{sqlpencil}

\subsectionBlue{Nghĩ về dữ liệu theo danh mục; dựng bảng thông tin}
Tưởng tượng cắt một trang sổ tay của Abby rồi trải ngang: Boston | USA | \$2,000 | Warm to cold
| Car | 4 | Visit historic sites, Sailing | Freedom Trail, Fenway Park. Đặt nhãn danh mục lên
trên từng mẩu: City, Country, Budget, Weather, Travel Mode, Travel Hours, Activities,
Attractions. Lặp lại với mọi ghi chú, ta thu được một \textbf{bảng} gồm \textbf{cột} và
\textbf{hàng}:

\begin{center}\small
\begin{tabular}{@{}llllllll@{}}
\toprule
city & country & budget & weather & travel\_mode & travel\_hours & activities & attractions \\
\midrule
Boston & USA & \$2,000 & warm to cold & car & 4 & Visit historic sites, Sailing & Freedom Trail, Fenway Park \\
Rome & Italy & \$3,000 & mild to hot & plane & 9 & Historical tour, Eat food & Colosseum, Trevi Fountain \\
Bangkok & Thailand & \$2,000 & hot and humid & plane & 20 & Explore temples, Eat street food & Grand Palace, Wat Pho \\
Newport & USA & \$1,000 & cool & train & 3 & Biking, Tour mansions & The Breakers, Cliff Walk \\
\bottomrule
\end{tabular}
\end{center}
`;

export const LATEX_SQL1_S2 = String.raw`% ==========================================================================
% SQL LÀ GÌ + GIẢI PHẪU BẢNG + BE THE TABLE + DATABASE
% ==========================================================================
\sectionBlue{SQL là gì?}
SQL là ngôn ngữ lập trình để lưu trữ và truy xuất dữ liệu dạng bảng (thông tin viết được vào
bảng có hàng và cột). Ra đời từ những năm 1970, SQL vẫn rất phổ biến ngày nay. Đọc “S-Q-L”
hoặc “sequel”; thường giảng là \textbf{Structured Query Language}, dù nguồn gốc hơi khác chút.

\begin{sqlwarn}\textbf{Bạn sẽ cần SQL.} Bạn có thể lập trình SQL qua nhiều nền tảng và công cụ.
Hãy đọc phần giới thiệu sách và xem Phụ lục II để cài ứng dụng làm việc với SQL.\end{sqlwarn}

\sectionBlue{Giải phẫu một chiếc bảng}
Trong SQL, dữ liệu tổ chức thành \textbf{bảng}; mỗi bảng chứa các danh mục thông tin gọi là
\textbf{cột (column)} và các \textbf{hàng (row)} bản ghi riêng lẻ. Mỗi cột có một kiểu dữ liệu
(văn bản hoặc số); bảng thường có rất nhiều hàng. Mỗi \textbf{cột} đại diện một danh mục thông
tin (vd cột phương tiện: plane, train, car; từ \textit{field} đồng nghĩa với column). Mỗi
\textbf{hàng} đại diện một bản ghi riêng lẻ (vd: Sydney, Australia, \$4,000, warm, plane; hàng
còn gọi là \textit{record}).

\subsectionBlue{Một bảng dữ liệu du lịch}
Bảng của Abby tên \texttt{locations}: mỗi cột chứa chi tiết một khía cạnh kế hoạch; mỗi hàng là
toàn bộ thông tin một thành phố (mọi chi tiết về Boston trải khắp hàng đầu). --- Chưa vội: mỗi
bảng phải thuộc về một database; ta nói về chúng sau một bài tập nhanh.

\begin{sqlnote}\textbf{BE the table:} dưới đây là ghi chú mua cà phê và một bảng mới hình thành
một nửa (cột shop điền sẵn: latte; Perk Place; December 2nd; 10:24 am). Hãy điền mọi phần thiếu
và đặt tên mô tả cho bảng cùng các cột.

Ghi chú: (1) Starbuzz Coffee, latte, \$4.50, October 30th, 8:17 am; (2) Perk Place, December
2nd, 2:32 pm, decaf cappuccino, \$3.00; (3) Starbuzz Coffee, \$4.25, mocha, 9:41 am, November
13th; (4) double espresso, \$3.25, November 8th, 10:24 am, Little Italy Café.

\textbf{Lời giải:} bảng \texttt{coffee\_purchases} (shop, drink, price, date, time) với 4 hàng
đúng như ghi chú. Chú thích: tên bảng nên nói rõ bảng chứa gì; đừng lo nếu tên cột không khớp
chính xác; sách giữ dấu đô la, bạn có thể bỏ.\end{sqlnote}

\sectionBlue{Database là gì?}
Mỗi cột bảng chứa một danh mục thông tin, mỗi hàng chứa một bản ghi; nhưng chính chiếc bảng
cũng cần vật chứa --- đó là \textbf{database}: \textit{vật chứa giữ các bảng và những cấu trúc
SQL khác liên quan tới các bảng đó} (bạn chưa biết các cấu trúc khác, sẽ quay lại sau). Database
thường vẽ bằng hình trụ trong sơ đồ. Phần lớn thời gian bạn có nhiều bảng liên quan; database
giữ chúng một nơi để theo dõi và liên kết dễ dàng. \textit{Làm vậy chứa RẤT nhiều sức mạnh ---
sẽ nói thêm sau.} Mọi bảng trong một database nên liên quan nhau theo cách nào đó. Ví dụ
database \texttt{my\_shops} gồm ba bảng: \texttt{coffee\_purchases} (shop, drink, price, date,
time); \texttt{gift\_ideas} (person, item, price, shop: Aunt Carol/blue sweater/\$35/Anytime
Gifts; Ronnie/disco record/\$25/Bluebird; Ela/gardening gloves/\$20/Garden Supply;
Grandma/flamingo brooch/\$49/Alice's Attic; Megan/candlesticks/\$39/Alice's Attic);
\texttt{shop\_reviews} (shop, rating, comments: Alice's Attic/5/great vintage finds; Perk
Place/3.5/cheap coffee, but too bitter; Little Italy Café/5/delicious coffee and dessert;
Bluebird/4/nice record shop, but expensive; Anytime Gifts/1.5/overpriced and poor selection;
Starbuzz Coffee/4/solid choice for quick coffee; Garden Supply/3.5/good lawn supplies). Tên
database và bảng thường không viết hoa.

\begin{sqlnote}\textbf{Brain power:} bạn tiếp xúc với database nào hằng ngày? Chúng chứa bảng
nào, cột gì?\end{sqlnote}

\begin{sqlpencil}
Xem library\_db (books, members), bank\_db (customers, transactions), ecommerce\_db (hai bảng
chờ đặt tên). Đề xuất cột khả dĩ cho từng bảng; với database cuối đề xuất cả hai bảng. Sách điền
sẵn: books --- ISBN, title, author, genre.

\textbf{Lời giải:} members: first\_name, last\_name, member\_id, email, address; customers:
first\_name, last\_name, address, account\_number, ssn; transactions: transaction\_id, date,
time, amount, account\_number; ecommerce: products (product\_id, name, price, description) và
orders (order\_id, date, time, customer\_id). Chú thích: “db” là viết tắt phổ biến; tên người
thường tách nhiều cột để dễ sắp xếp; bảng SQL thường có số ID định danh duy nhất; có thể nghĩ
thêm bảng thông tin khách hàng.\end{sqlpencil}

\sectionBlue{Đúng vậy, sẵn sàng rồi! — Cầm lệnh lên nào!}
Cơ sở dữ liệu \textbf{quan hệ} gồm thông tin ở định dạng bảng (hàng và cột). Trước tiên bảo đảm
đã cài phần mềm: \textit{nếu không dùng MySQL, kết quả có thể khác đôi chút; xem Phụ lục II để
cài MySQL.} SQL là \textbf{ngôn ngữ}; RDBMS là \textbf{công cụ dùng ngôn ngữ SQL} (ví von: SQL
như tiếng Pháp, MySQL như cuốn Les Misérables viết bằng tiếng Pháp --- cảm ơn người dùng Reddit
Eleventhousand). Sách dùng MySQL làm RDBMS. Khởi động RDBMS và mở cửa sổ dòng lệnh; terminal
sau khi khởi động MySQL:

\begin{lstlisting}
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 1
Server version: 8.1.0 MySQL Community Server - GPL

Copyright (c) 2000, 2023, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input
statement.

mysql>
\end{lstlisting}
Phần ngoặc nhọn là \textbf{dấu nhắc lệnh}; bạn gõ lệnh ngay sau nó.
`;

export const LATEX_SQL1_S3 = String.raw`% ==========================================================================
% LỆNH ĐẦU TIÊN + TẠO BẢNG + EXAMPLE 1-1 + CÁC BƯỚC
% ==========================================================================
\sectionBlue{Những lệnh SQL đầu tiên}
\begin{enumerate}
  \item Gõ dòng sau để tạo database \texttt{travel\_db} rồi nhấn enter:
\begin{lstlisting}
CREATE DATABASE travel_db;
-- Query OK, 1 row affected (0.04 sec)
\end{lstlisting}
  \item Bảo RDBMS thực sự \textbf{dùng} database đó:
\begin{lstlisting}
USE travel_db;
-- Database changed
\end{lstlisting}
\end{enumerate}
\begin{sqlnote}Dấu cách không được phép trong tên database/bảng SQL; dùng dấu gạch dưới thay
thế. Lệnh phải kết thúc bằng dấu chấm phẩy. Sau khi USE, mọi thứ diễn ra bên trong database
đó.\end{sqlnote}

\sectionBlue{Tạo một bảng SQL}
Bảng thu nhỏ \texttt{city\_list} (city, country): Boston/USA; Rome/Italy; Bangkok/Thailand;
Newport/USA; Cape Town/South Africa; Sydney/Australia. Lệnh tạo:

\begin{lstlisting}
CREATE TABLE city_list
(
  city VARCHAR(25),
  country VARCHAR(20)
);
\end{lstlisting}
Giải phẫu: CREATE TABLE là lệnh, city\_list là tên bảng; mở ngoặc đơn bắt đầu danh sách cột;
mỗi dòng một tên cột kèm kiểu dữ liệu, ngăn bằng phẩy; đóng ngoặc + chấm phẩy kết thúc lệnh.

\begin{sqlpencil}\textbf{Ví dụ 1-1. Viết SQL dễ thế sao:} mã CREATE TABLE bảng du lịch đầy đủ
của Abby; đoán mỗi dòng làm gì và cho ví dụ dữ liệu mỗi cột (ngoài ví dụ đã cho: dòng “budget”
--- “Adds a column called budget that can hold integer numbers”; ví dụ “plane” cho travel\_mode;
dòng 2 --- “Opens the list of columns to add”). Ghi chú nhắc lại cho Honolulu: Budget \$3,000;
warm weather; 10-hour plane ride; Surfing, Snorkeling; Pearl Harbor, Waikiki Beach.

\textbf{Lời giải (Ví dụ 1-2):} Creates a table called “locations” / Opens the list of columns to
add / city: up to 25 characters of text --- Paris / country: up to 20 characters --- France /
budget: integer numbers --- 2500 / weather: up to 25 characters --- mild to cool / travel\_mode:
up to 10 characters --- plane / travel\_hours: integer numbers --- 7 / activities: up to 100
characters --- visit museums, wine tasting, shopping / attractions: up to 100 characters ---
Eiffel Tower, Louvre Museum, Notre-Dame / Closes the list of columns to add, and the semicolon
ends the command.

\begin{lstlisting}
CREATE TABLE locations
(
  city VARCHAR(25),
  country VARCHAR(20),
  budget INTEGER,
  weather VARCHAR(25),
  travel_mode VARCHAR(10),
  travel_hours INTEGER,
  activities VARCHAR(100),
  attractions VARCHAR(100)
);
\end{lstlisting}
\end{sqlpencil}

\sectionBlue{Các bước tạo một bảng SQL tổng quát}
(1) Nếu chưa tồn tại, tạo database chứa bảng: \texttt{CREATE DATABASE database\_name;} (2) Bảo
RDBMS dùng database đó: \texttt{USE database\_name;} (3) Tạo bảng bằng cách đặt tên và chỉ định
các cột cùng kiểu dữ liệu nó sẽ lưu. \textit{Brain power: quy trình này tạo được bảng, nhưng
Abby còn cần bước nào khác trước khi lên kế hoạch chuyến đi?}
`;

export const LATEX_SQL1_S4 = String.raw`% ==========================================================================
% HỎI-ĐÁP #1 + BẢNG SẴN SÀNG + KIỂU DỮ LIỆU
% ==========================================================================
\begin{sqldumb}
\textbf{H:} Vì sao cần hai lệnh cho travel\_db? \textbf{Đ:} Lệnh đầu tạo, lệnh thứ hai yêu cầu
RDBMS làm việc với nó. Tạo bao nhiêu database tùy thích nhưng mỗi lúc chỉ dùng một; mọi bảng
tạo ra nằm trong database đang dùng.

\textbf{H:} Viết hoa lệnh, viết thường tên database --- bắt buộc? \textbf{Đ:} SQL không phân
biệt hoa/thường; viết hoa từ khóa chỉ là thói quen tốt cho dễ đọc.

\textbf{H:} Chỉ một bảng thì cần database không? \textbf{Đ:} Có; SQL yêu cầu mọi bảng thuộc một
database --- vd việc cấp/từ chối quyền cho cả database đơn giản hơn từng bảng.

\textbf{H:} Lưu ý khi đặt tên? \textbf{Đ:} Tên mô tả (“travel\_hours” hơn “column6”); không dấu
cách --- dùng gạch dưới; các lựa chọn travel\_db, travel\_database, traveldb, travelDB,
travelDatabase đều hợp lệ nhưng đừng viết hoa chữ đầu; tránh ký tự đặc biệt như dấu nháy đơn.

\textbf{H:} Thích “travelDatabase” không gạch dưới? \textbf{Đ:} Cứ tự nhiên, quan trọng là nhất
quán (vd bảng liên hệ: myContacts).

\textbf{H:} Dấu chấm phẩy cuối lệnh có cần? \textbf{Đ:} Nó báo lệnh kết thúc; MySQL bắt buộc nên
sách dùng chúng.

\textbf{H:} Quên chấm phẩy khi nhấn enter? \textbf{Đ:} MySQL “treo” chờ thêm:
\texttt{mysql> USE travel\_db} rồi \texttt{->}; hữu ích khi tách lệnh nhiều dòng; lỡ quên thì gõ
chấm phẩy dòng kế và enter lần nữa.

\textbf{H:} Xem tất cả database được truy cập? \textbf{Đ:} \texttt{SHOW databases;} --- thấy cả
database bạn tạo lẫn cái đi kèm MySQL như sys, information\_schema.
\end{sqldumb}

\sectionBlue{Bảng của bạn đã sẵn sàng}
Nhập CREATE TABLE từng dòng hoặc một dòng dài; trước khi enter sau chấm phẩy, kiểm tra không
sót ký tự, không lỗi gõ. \textbf{VARCHAR(3) rất khác VARCHAR(30)!}

\begin{lstlisting}
mysql> CREATE TABLE locations
    -> (
    ->    city VARCHAR(25),
    ->    country VARCHAR(20),
    ->    budget INTEGER,
    ->    weather VARCHAR(25),
    ->    travel_mode VARCHAR(10),
    ->    travel_hours INTEGER,
    ->    activities VARCHAR(100),
    ->    attractions VARCHAR(100)
    -> );
Query OK, 0 rows affected (0.07 sec)
\end{lstlisting}
Nhấn enter sau chấm phẩy kết thúc lệnh và bảo RDBMS xử lý. --- “Thế là tôi cứ lưu mọi cột dưới
dạng VARCHAR hoặc INTEGER thôi ư?” Thực ra bạn cần thêm vài kiểu dữ liệu: vd cột ngày dự kiến
đi cần kiểu DATE chứ không phải VARCHAR/INTEGER.

\sectionBlue{Tuyển tập kiểu dữ liệu phổ biến}
Kiểu dữ liệu cho RDBMS biết thao tác nào được phép và cấp bao nhiêu bộ nhớ mỗi mục.

\textbf{Văn bản:} biết chắc số ký tự thì dùng CHAR (cố định); không thì VARCHAR (co giãn).
CHARACTER (CHAR) yêu cầu nói rõ bao nhiêu ký tự (cột “yes”/“no” đặt CHAR(1)); VARCHAR chứa tới
65.535 ký tự, thường đặt hạn mức như VARCHAR(30). CHAR là biệt danh --- dùng thay CHARACTER
được; sẽ nói thêm về dấu nháy đơn sau.

\textbf{Số:} hai nhóm có/không thập phân; đều tính tổng, trung bình được. INTEGER (INT) chứa số
nguyên không thập phân, có thể âm (vd $-42$). DECIMAL (DEC) cho cột cần thập phân: chỉ định
tổng chữ số và chữ số sau dấu phẩy (vd 189.3 là DEC(4,1): 4 chữ số, 1 sau dấu phẩy).

\textbf{Ngày giờ:} một số RDBMS như MySQL có kiểu riêng; tính được vd trích năm/tháng. DATE giữ
ngày ‘YYYY-MM-DD’ (năm, tháng, ngày, không giờ) vd ‘2025-05-12’; DATETIME giữ ngày+giờ 24 giờ
‘HH:MM:SS’ vd ‘2026-10-31 15:50:00’ (tức 3:50 pm ngày 31/10/2026); kiểu TIME giữ giờ không kèm
ngày.

\textbf{Thứ khác:} SQL lưu được tài liệu lớn, ảnh, nhạc nhờ kiểu BLOB.

\begin{sqlwarn}Tên kiểu dữ liệu có thể khác trong RDBMS của bạn: không có tên gọi phổ quát;
hãy tra tài liệu hệ của bạn.\end{sqlwarn}
`;

export const LATEX_SQL1_S5 = String.raw`% ==========================================================================
% WHO AM I + HỎI-ĐÁP #2 + DESC
% ==========================================================================
\begin{sqlnote}\textbf{Who am I?} Các kiểu dữ liệu hóa trang chơi trò đoán danh tính; manh mối
đúng với nhiều khách thì ghi tất cả. Khách tối nay: CHAR, VARCHAR, INT, DEC, DATE, DATETIME,
BLOB.

Manh mối: (1) Số là món tủ, phân số thì không; (2) cho biết chính xác phút cuộc họp bắt đầu;
(3) thích dạo bộ dài trên biển và khối dữ liệu khổng lồ; (4) kế toán viên yêu tôi; (5) sẵn sàng
tính trung bình cột; (6) nhắc: tháng sau sinh nhật mẹ bạn; (7) tên khách hàng an toàn với tôi;
(8) bi quan thì mang dấu âm nếu buộc; (9) quên am/pm, đồng hồ 24 giờ mới chuẩn; (10) câu hỏi T
và F là món khoái khẩu; (11) chỉ thích dữ liệu nhắn tin; (12) mê nhạc nhưng chỉ dạng nhị phân.

\textbf{Đáp án:} INT; DATETIME; BLOB; DEC; INT, DEC; DATE; VARCHAR; INT, DEC (DEC cũng nhận số
âm); DATETIME; CHAR(1) (thưởng nếu thêm (1)); CHAR, VARCHAR; BLOB.\end{sqlnote}

\begin{sqldumb}
\textbf{H:} Sao phải quan tâm kiểu dữ liệu? \textbf{Đ:} (i) cho RDBMS biết thao tác được phép
(toán trên cột số, không trên văn bản); (ii) quyết định bộ nhớ (BLOB lớn hơn CHAR(1) rất nhiều).

\textbf{H:} Sao không dùng BLOB cho mọi thứ? \textbf{Đ:} lãng phí chỗ, nguy cơ hết dung lượng;
không tính toán được như VARCHAR/CHAR/INT/DEC.

\textbf{H:} Sao cần hai kiểu số? \textbf{Đ:} lưu trữ và hiệu quả: kiểu khớp nhất giảm kích
thước bảng và tăng tốc thao tác.

\textbf{H:} Chọn số ký tự cho VARCHAR? \textbf{Đ:} ước lượng sát nhất số ký tự tối đa; ước thấp
sẽ lỗi khi vượt, ước cao lãng phí; thà hơi thừa hơn hơi thiếu.

\textbf{H:} Vì sao CHAR và CHARACTER hai tên? \textbf{Đ:} dùng thay nhau được; CHAR là biệt
danh ngắn hơn; tương tự INTEGER/INT, DECIMAL/DEC.

\textbf{H:} Phải chốt kiểu dữ liệu từ trước? \textbf{Đ:} có, trước khi thêm dữ liệu; cập nhật
sau được nhưng dễ nhất là không cần.

\textbf{H:} Gõ sai kiểu/sai số ký tự? \textbf{Đ:} lỗi gõ gây lỗi; số ký tự sai hoặc lãng phí
hoặc sinh lỗi; tạo bảng cẩn thận.

\textbf{H:} Lỡ sai trong CREATE TABLE? \textbf{Đ:} chốc nữa thấy một cách tạo lại bảng; các cách
sửa bảng ở Chương 6.

\textbf{H:} Hết kiểu rồi ư? \textbf{Đ:} chưa, nhưng đây là các kiểu quan trọng nhất; kiểu khác
nhau đôi chút tùy RDBMS.
\end{sqldumb}

\sectionBlue{Bảng của bạn, được DESCribed}
Kiểm tra công việc là quan trọng: dùng DESC (viết tắt DESCRIBE) cho bất kỳ bảng nào để liệt kê
cột kèm kiểu dữ liệu: \texttt{DESC table\_name;} (thay tên bảng của bạn). Thử trên locations:

\begin{lstlisting}
mysql> DESC locations;
+--------------+--------------+------+-----+---------+-------+
| Field        | Type         | Null | Key | Default | Extra |
+--------------+--------------+------+-----+---------+-------+
| city         | varchar(25)  | YES  |     | NULL    |       |
| country      | varchar(20)  | YES  |     | NULL    |       |
| budget       | int          | YES  |     | NULL    |       |
| weather      | varchar(25)  | YES  |     | NULL    |       |
| travel_mode  | varchar(10)  | YES  |     | NULL    |       |
| travel_hours | int          | YES  |     | NULL    |       |
| activities   | varchar(100) | YES  |     | NULL    |       |
| attractions  | varchar(100) | YES  |     | NULL    |       |
+--------------+--------------+------+-----+---------+-------+
8 rows in set (0.00 sec)
\end{lstlisting}
Con số “8 rows in set” cho biết bảng có bao nhiêu cột; các cột Null/Key/Default/Extra sẽ nói
sau.
`;

export const LATEX_SQL1_S6 = String.raw`% ==========================================================================
% ĐỔI TÍNH CHẤT + CODE MAGNETS + DROP/RECREATE + THÊM CỘT
% ==========================================================================
\sectionBlue{Thay đổi tính chất của bảng}
Xem lại mô tả bảng, bạn có thể thấy lỗi vô tình hoặc điều muốn đổi: một cột ước đã đưa vào, hay
một cột ước bỏ đi. \textit{Brain power: thêm cột mới có thể gây vấn đề gì?}

\subsectionBlue{Code Magnets}
Mã SQL tạo travel database và bảng locations với cột state mới bị nam châm rơi xuống sàn; ghép
lại và thêm ngoặc/chấm phẩy thiếu. Các mảnh: weather VARCHAR(25); budget INT; USE travel\_db;
activities VARCHAR(100) attractions VARCHAR(100); city VARCHAR(25); CREATE DATABASE travel\_db;
country VARCHAR(20); CREATE TABLE locations; travel\_mode VARCHAR(10) travel\_hours INT; state
CHAR(2). \textit{Bài tập trong bài tập: gõ mã vừa ghép vào RDBMS và ghi phản hồi; nếu không
được, thử chỉ phần CREATE TABLE trong travel\_db và ghi phản hồi.}

\textbf{Lời giải ghép:}
\begin{lstlisting}
CREATE DATABASE travel_db;
USE travel_db;
CREATE TABLE locations
(
  city VARCHAR(25),
  state CHAR(2),
  country VARCHAR(20),
  budget INT,
  weather VARCHAR(25),
  travel_mode VARCHAR(10),
  travel_hours INT,
  activities VARCHAR(100),
  attractions VARCHAR(100)
);
\end{lstlisting}
Chú thích: tạo travel\_db trước rồi chuyển vào đó; trong travel\_db tạo bảng locations; sau mở
ngoặc thêm từng tên cột kèm kiểu dữ liệu; cột state mới đặt giữa city và country (có thể đặt
chỗ khác); mỗi cột theo sau bởi phẩy trừ cột cuối; đừng quên chấm phẩy cuối lệnh.

\textbf{Lời giải bài tập trong bài tập:} mã ghép không tạo được cột state mới. Tạo lại
travel\_db: \texttt{ERROR 1007 (HY000): Can't create database 'travel\_db'; database exists}.
Chỉ tạo bảng locations trong travel\_db: \texttt{ERROR 1050 (42S01): Table 'locations' already
exists}. Tên database phải duy nhất; các bảng trong một database cũng vậy --- tạo thứ đã tồn
tại sẽ lỗi. \textbf{Bạn không thể tạo lại một database hoặc bảng đã tồn tại!}

\sectionBlue{Xóa và tạo lại bảng}
Muốn thêm cột bang Mỹ thì phải bỏ bảng locations cũ và tạo lại. Vứt bảng cũ đơn giản hơn tạo
mới: lệnh \texttt{DROP TABLE table\_name;} (lệnh xóa bảng + tên bảng cần xóa).

\begin{lstlisting}
mysql> DROP TABLE locations;
Query OK, 0 rows affected (0.10 sec)
\end{lstlisting}
Bảng locations không còn; kiểm tra kép trong MySQL bằng \texttt{SHOW tables;}. Giờ tạo lại kèm
cột state:

\begin{lstlisting}
mysql> CREATE TABLE locations
    -> (
    ->    city VARCHAR(25),
    ->    state CHAR(2),
    ->    country VARCHAR(20),
    ->    budget INT,
    ->    weather VARCHAR(25),
    ->    travel_mode VARCHAR(10),
    ->    travel_hours INT,
    ->    activities VARCHAR(100),
    ->    attractions VARCHAR(100)
    -> );
Query OK, 0 rows affected (0.02 sec)
\end{lstlisting}

\subsectionBlue{Thêm một cột mới — ba bước đã theo}
(1) Tạo bảng gốc bằng CREATE TABLE (tên + cột + kiểu dữ liệu), quyết định cần thêm cột; (2)
dùng DROP TABLE kèm tên bảng để bỏ hoàn toàn bảng; (3) tạo lại bằng CREATE TABLE với cùng tên
bảng nhưng thêm cột mới kèm kiểu dữ liệu vào danh sách cột.

\begin{sqlnote}\textbf{Make it stick:} Roses are red, / Violets are blue. / Within one database, /
Table names must be new.\end{sqlnote}
\begin{sqlwarn}\textbf{Đừng DROP mà không kiểm tra hai lần:} DROP TABLE xóa bảng \textit{cùng
mọi dữ liệu trong đó}! Chắc chắn muốn bỏ tất cả trước khi thực thi.\end{sqlwarn}

\begin{sqldumb}
\textbf{H:} Bảng đã có dữ liệu thì thêm cột phải xóa hết ư? \textbf{Đ:} ở đây chưa có dữ liệu
nên làm lại là tốt nhất; bảng đầy thông tin thì có cách đổi bảng không xóa mọi thứ --- sẽ học
sau.

\textbf{H:} Xóa bảng không tồn tại? \textbf{Đ:} lỗi; thêm từ khóa tùy chọn: \texttt{DROP TABLE
IF EXISTS my\_table;} --- xóa nếu tồn tại, không thì không làm gì.

\textbf{H:} Khác database thì trùng tên bảng được không? \textbf{Đ:} được: locations trong
travel\_db và locations trong real\_estate\_db; cột có thể giống hoặc khác nhau.
\end{sqldumb}

Ý tưởng tuyệt vời: dùng trình soạn thảo văn bản xuyên suốt sách (Notepad, TextEdit\ldots); gõ
và lưu lệnh rồi copy-paste vào console; cần lại lệnh tương tự hoặc lỡ gõ nhầm thì chỉ cần sửa mã
đã lưu, không làm lại từ đầu.
`;

export const LATEX_SQL1_S7 = String.raw`% ==========================================================================
% CRUISING + OK/ERROR + SQLCROSS + TOOLBOX + BULLET POINTS
% ==========================================================================
\sectionBlue{Chạm độ cao hành trình}
Làm tốt lắm khi đưa dữ liệu của Abby vào khởi đầu tuyệt vời! Bạn đã dựng database lưu các bảng
du lịch và tạo cấu trúc bảng locations; thông tin trong chồng ghi chú dính và trang sổ tay
nhàu nhĩ sắp có ngôi nhà số mới trong SQL. Tự vỗ vai vì hoàn thành Chương 1 và kéo bánh răng hạ
cánh lên: bạn đã chạm độ cao hành trình, và niềm vui chỉ mới bắt đầu.

\begin{sqlpencil}
Chuỗi lệnh nhập vào console từ trên xuống; phân loại mỗi lệnh “OK” hoặc “Error”; câu OK thì mô
tả điều xảy ra, câu lỗi thì giải thích vì sao không chạy. (Sách điền sẵn câu 3 OK và câu 4
Error.)

\textbf{Lời giải:} (1) CREATE DATABASE my\_db; --- OK: tạo database my\_db. (2) USE my\_db; ---
OK: chuyển vào database my\_db. (3) CREATE TABLE my\_table; --- OK: tạo bảng my\_table trong
my\_db. (4) CREATE TABLE my\_table; --- Error: các bảng trong một database không thể cùng tên.
(5) DROP TABLE my\_table; --- OK: bỏ bảng my\_table. (6) CREATE DATABASE my\_db; --- Error:
my\_db đã tồn tại, database phải có tên duy nhất. (7) DROP TABLE my\_table; --- Error: my\_table
đã bị xóa, không còn tồn tại nên không thể xóa lần nữa. (8) CREATE TABLE my\_table; --- OK: tạo
lại my\_table trong my\_db. (Chú thích: ý này nằm trong hộp No Dumb Questions trang 37.)
\end{sqlpencil}

\subsectionBlue{SQLcross — ô chữ (đáp án trong lưới)}
Ngang: 2. Mỗi danh mục dữ liệu tạo thành một \textbf{column} trong bảng. 4. \textbf{VARCHAR}
chứa lượng văn bản co giãn. 5. \textbf{TABLE} tổ chức dữ liệu thành hàng và cột. 6. Lệnh
\textbf{DESC} xem chi tiết bảng. 7. Kết thúc mọi câu lệnh bằng \textbf{SEMICOLON}. 9. Kiểu số
cho giá 19.99: \textbf{DECIMAL}. 10. Còn gọi là record: \textbf{ROW}. Dọc: 1. \textbf{DATABASE}
chứa bảng và cấu trúc SQL khác. 2. \textbf{CREATE} đứng trước DATABASE hoặc TABLE. 3. Lệnh
\textbf{USE} chuyển vào database. 6. \textbf{DROP} TABLE để bỏ bảng. 8. \textbf{INTEGER} thích
số nguyên kể cả âm, không thích phân số.

\sectionBlue{Hộp công cụ SQL của bạn}
\begin{itemize}
  \item \texttt{CREATE DATABASE}: thiết lập database sẽ chứa các bảng của bạn.
  \item \texttt{USE}: chuyển vào một database để thiết lập bảng.
  \item \texttt{CREATE TABLE}: bắt đầu thiết lập bảng; cần biết tên cột, kiểu dữ liệu, và liệu
  có cấm NULL hay thêm DEFAULT cho cột nào không.
  \item \texttt{DESC}: mô tả bảng gồm các cột và kiểu dữ liệu.
  \item \texttt{DROP TABLE}: xóa bảng nếu mắc lỗi, nhưng cẩn thận --- nó xóa cả dữ liệu bảng;
  nên làm trước khi bắt đầu dùng các câu lệnh INSERT (thêm hàng mang giá trị dữ liệu).
\end{itemize}

\sectionBlue{Các điểm chốt}
\begin{itemize}
  \item Chia dữ liệu thành danh mục logic --- chúng thành các cột của bảng.
  \item Dùng CREATE DATABASE tạo database chứa tất cả bảng của bạn.
  \item Nhập USE kèm tên database để bảo RDBMS chuyển vào database đó.
  \item Mọi bảng tạo bằng CREATE TABLE: thêm tên cột và kiểu dữ liệu tại đây.
  \item Kiểu phổ biến: VARCHAR, CHAR, INT, DEC, DATE, DATETIME, BLOB --- mỗi kiểu có quy tắc
  riêng về nội dung và bộ nhớ.
  \item Kiểm tra tính chất cột bằng DESC.
  \item Chạy DROP TABLE để vứt bảng --- dùng cẩn thận!
\end{itemize}
`;

export const FULL_LATEX_DOCUMENT_SQL1 = [
  LATEX_PREAMBLE_SQL1,
  String.raw`\begin{document}`,
  String.raw`\title{\textbf{SQL --- Head First SQL (2nd Edition, Early Release)}\\[4pt]
  \large Chương 1: Databases and Tables --- Organizing Your Information\\[2pt]
  \normalsize Bản tiếng Việt ĐẦY ĐỦ (96 trang sách, Hình 1-1 $\to$ 1-96) kèm mã lệnh MySQL nguyên bản}
\author{}
\date{}
\maketitle
\thispagestyle{fancy}`,
  LATEX_SQL1_S1,
  LATEX_SQL1_S2,
  LATEX_SQL1_S3,
  LATEX_SQL1_S4,
  LATEX_SQL1_S5,
  LATEX_SQL1_S6,
  LATEX_SQL1_S7,
  String.raw`\end{document}`,
].join('\n');

export const LATEX_SECTIONS_SQL1: LatexSectionItemSQL1[] = [
  {
    id: 'full',
    pageNumber: 'Cả chương',
    title: 'Toàn bộ Chương 1: Databases and Tables',
    subtitle: 'Bản LaTeX đầy đủ 96 trang sách — không cắt bớt',
    latexCode: FULL_LATEX_DOCUMENT_SQL1,
  },
  { id: 's1', pageNumber: 'Tr. 1–14', title: 'Mở đầu · Định hình dữ liệu · Danh mục · Dựng bảng', subtitle: 'Abby, 22 ghi chú, Sharpen your pencil #1, bảng 4 hàng', latexCode: LATEX_SQL1_S1 },
  { id: 's2', pageNumber: 'Tr. 15–36', title: 'SQL là gì · Giải phẫu bảng · BE the table · Database', subtitle: 'field/record, coffee_purchases, my_shops, SYP #2, RDBMS', latexCode: LATEX_SQL1_S2 },
  { id: 's3', pageNumber: 'Tr. 37–46', title: 'CREATE DATABASE · USE · CREATE TABLE · Ví dụ 1-1 · 3 bước', subtitle: 'travel_db, city_list, bảng đoán dòng lệnh, các bước tổng quát', latexCode: LATEX_SQL1_S3 },
  { id: 's4', pageNumber: 'Tr. 47–56', title: 'Hỏi-đáp #1 · Bảng sẵn sàng · Kiểu dữ liệu', subtitle: '8 Q&A, console CREATE TABLE, CHAR/VARCHAR/INT/DEC/DATE/DATETIME/BLOB', latexCode: LATEX_SQL1_S4 },
  { id: 's5', pageNumber: 'Tr. 57–64', title: 'Who am I? · Hỏi-đáp #2 · DESC', subtitle: '12 manh mối + đáp án, 9 Q&A, kết quả DESC locations', latexCode: LATEX_SQL1_S5 },
  { id: 's6', pageNumber: 'Tr. 65–78', title: 'Đổi tính chất · Code Magnets · DROP & tạo lại · Thêm cột', subtitle: 'ERROR 1007/1050, DROP TABLE, IF EXISTS, 3 bước thêm cột, Make it stick', latexCode: LATEX_SQL1_S6 },
  { id: 's7', pageNumber: 'Tr. 79–96', title: 'Cruising altitude · OK/Error · SQLcross · Toolbox · Bullets', subtitle: '8 lệnh phân loại, ô chữ + đáp án, 5 thẻ công cụ, 7 điểm chốt', latexCode: LATEX_SQL1_S7 },
];
