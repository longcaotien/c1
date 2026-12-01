import React from 'react';
import { HFBox, HFH2, HFH3, FigCap } from './SQLBoxes';
import { SQLCode } from './SQLFigures1';
import { DataTable } from './SQLFigures1B';
import {
  HB4,
  PersonScene,
  Console4,
  CodeLine4,
  Hand4,
  HandAnswer,
  BraceNote,
  DotLines,
  BOOSTS_COLS,
  BOOSTS_ROWS,
  PriceArrow,
  WildcardTile,
  LikeCup,
  InkPerson,
  Thought,
  Crossword4,
  SQLCROSS4_ACROSS,
  SQLCROSS4_DOWN,
  ToolboxNote4,
} from './SQLFigures4';

/* ==========================================================================
   SQL — CHƯƠNG 4 (BẢN ĐẦY ĐỦ), PHẦN 2: khoảng giá trị → BETWEEN → LIKE →
   IN / NOT IN → NOT → ô chữ SQLcross → hộp công cụ → bullet points
   (trang sách idx30 – idx61). KHÔNG CẮT BỚT NỘI DUNG.
   ========================================================================== */

export const SQLCh4P2: React.FC<{ showSolutions?: boolean }> = ({ showSolutions = false }) => (
  <div className="space-y-4">
    {/* ============ idx30 — KHÔNG CÓ CÂU HỎI NGỐC #3 + KHOẢNG GIÁ ============ */}
    <HFBox kind="dumb">
      <p>
        <strong>H:</strong> Vậy <code className="font-mono text-[12px]">IS NULL</code> hoạt động với AND chứ?
      </p>
      <p>
        <strong>Đ:</strong> Có. Bạn có thể nghĩ về <code className="font-mono text-[12px]">travel_mode IS NULL</code> giống như những
        câu điều kiện bạn đã làm việc từ đầu chương. Nghĩa là bạn có thể kết hợp nó với các yêu cầu khác bằng từ khóa{' '}
        <code className="font-mono text-[12px]">AND</code>.
      </p>
      <p>
        <strong>H:</strong> Thế tôi cũng có thể dùng IS NULL với OR chứ?
      </p>
      <p>
        <strong>Đ:</strong> Chắc chắn. Ví dụ, Abby có thể tìm những nơi đến được bằng máy bay hoặc khuyết giá trị travel_mode bằng:
      </p>
      <SQLCode code={"WHERE travel_mode = 'plane'\nOR travel_mode IS NULL;"} />
      <p>
        <strong>H:</strong> Tôi không được dùng dấu bằng, nhưng tôi có thể dùng các dấu bất đẳng thức với NULL không, kiểu{' '}
        <code className="font-mono text-[12px]">&gt; NULL</code> hay <code className="font-mono text-[12px]">&lt; NULL</code>?
      </p>
      <p>
        <strong>Đ:</strong> Không được. Bạn sẽ nhận lại NULL bất cứ khi nào dùng toán tử so sánh với NULL. Đó là cách SQL nói “tôi
        không biết.” Nếu bạn đã so sánh với NULL trong mệnh đề WHERE, RDBMS của bạn trả về một tập rỗng vì không hàng nào đúng.
      </p>
    </HFBox>

    <HFH2 id="ch4-ranges">Chọn khoảng giá trị bằng AND và các toán tử so sánh</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Quay lại Head First Cafe, đội ngũ nhân viên giờ muốn tìm các nguyên liệu boost trong một khoảng giá cụ thể. Họ cần tên các món
      boost có giá ít nhất $0.20 nhưng không quá $0.50.
    </p>
    <DataTable name="boosts" cols={BOOSTS_COLS} rows={BOOSTS_ROWS} />
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Đây là một truy vấn dùng <code className="font-mono text-[12.5px]">AND</code> cùng các toán tử so sánh để tìm những món khớp
      khoảng giá đó:
    </p>
    <div className="my-3 flex flex-wrap items-start gap-4">
      <CodeLine4
        big
        parts={['SELECT name, price FROM boosts\nWHERE\nprice &gt;= 0.20\nAND\nprice &lt;= 0.50;']}
      />
      <BraceNote className="max-w-[40%]">
        Kết quả sẽ gồm các nguyên liệu giá đúng $0.20 nếu có, cũng như những món giá đúng $0.50, và mọi món có giá giữa hai giá trị
        đó.
      </BraceNote>
    </div>
    <PriceArrow />
    <Hand4 className="-mt-2 max-w-[45%]">
      flaxseeds ư? Flaxseeds có giá NULL. Nó thậm chí không nằm trên trục này.
    </Hand4>

    {/* ============ idx32–33 — BETWEEN ============ */}
    <HFH2 id="ch4-between">Chỉ BETWEEN hai ta… có một cách hay hơn</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Truy vấn trước với AND và các toán tử so sánh đã chạy được, nhưng ta có thể dùng{' '}
      <code className="font-mono text-[12.5px]">BETWEEN</code> thay thế để đỡ phải gõ phím. Chú ý rằng{' '}
      <em className="font-bold">BETWEEN bao gồm cả hai đầu mút</em> ($0.20 và $0.50). BETWEEN tương đương với việc dùng các ký hiệu{' '}
      <code className="font-mono text-[12.5px]">&lt;=</code> và <code className="font-mono text-[12.5px]">&gt;=</code>, không phải các
      ký hiệu <code className="font-mono text-[12.5px]">&lt;</code> và <code className="font-mono text-[12.5px]">&gt;</code>.
    </p>
    <div className="my-3 flex flex-wrap items-end gap-4">
      <CodeLine4 big parts={['SELECT name, price FROM boosts\nWHERE\n', { hl: 'price BETWEEN 0.20 AND 0.50' }, ';']} />
      <Hand4 className="max-w-[36%] pb-1">↑↗ Dùng toán tử đặc biệt BETWEEN … AND …</Hand4>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Cách này cho bạn đúng cùng kết quả như truy vấn ở trang trước. Nhưng hãy để ý nó nhanh gõ hơn biết bao.
    </p>
    <div className="flex items-start gap-3">
      <Console4
        className="flex-1"
        lines={[
          { t: 'SELECT name, price FROM boosts', kind: 'cmd' },
          { t: '    -> WHERE' },
          { t: '    -> -- Look for prices ranging from $.20 to $.50 (inclusive)' },
          { t: '    -> price BETWEEN 0.20 AND 0.50;' },
          { t: '+-------------+-------+' },
          { t: '| name        | price |' },
          { t: '+-------------+-------+' },
          { t: '| chia seeds  |  0.30 |' },
          { t: '| matcha      |  0.50 |' },
          { t: '| turmeric    |  0.25 |' },
          { t: '| honey       |  0.20 |' },
          { t: '+-------------+-------+' },
          { t: '4 rows in set (0.00 sec)' },
        ]}
      />
      <div className="max-w-[36%] space-y-3 pt-8">
        <Hand4>↑ RDBMS của bạn bỏ qua dòng bình luận này — dòng giúp giải thích BETWEEN.</Hand4>
        <Hand4>← Kết quả gồm cả những nguyên liệu boost có giá bằng đúng $0.20 và $0.50.</Hand4>
      </div>
    </div>

    {/* ============ idx34–37 — MÀI BÚT CHÌ #2 ============ */}
    <HFBox
      kind="pencil"
      solution={
        <>
          <p className="font-semibold">1) Tên và lợi ích của mọi nguyên liệu khuyết giá hoặc có giá trong khoảng $0.10 đến $0.25:</p>
          <HandAnswer
            lines={['SELECT name, benefits FROM boosts', 'WHERE price IS NULL', 'OR price BETWEEN 0.10 AND 0.25;']}
            notePos="right"
            note={<>Chính là IS NULL đấy, và nó được kết hợp với câu BETWEEN thông qua OR.</>}
          />
          <p className="font-semibold">2) Thử BETWEEN trên văn bản — các tên bắt đầu bằng chữ cái từ F đến M:</p>
          <HandAnswer
            lines={['SELECT name FROM boosts', 'WHERE', "name BETWEEN 'F' AND 'N';"]}
            notePos="right"
            note={
              <>
                Mẹo nhé! Ta phải dùng chữ cái sau “M” để chắc chắn lấy được các nguyên liệu bắt đầu bằng M. Ví dụ, “matcha” đứng sau
                “M” theo bảng chữ cái.
              </>
            }
          />
          <p className="font-semibold">Bạn nghĩ kết quả của truy vấn này sẽ là gì?</p>
          <HandAnswer lines={['flaxseeds, ginger, honey, matcha']} />
          <p className="font-semibold">Số hay văn bản nhỏ hơn nên đặt trước trong BETWEEN.</p>
          <div className="rounded border border-stone-300 bg-stone-50 p-3">
            <SQLCode code={'SELECT name, price FROM boosts\nWHERE\nprice BETWEEN 0.50 AND 0.20;'} />
            <HandAnswer lines={['No results']} />
            <Hand4>
              Thứ tự đặt trong BETWEEN rất quan trọng. Cách viết này thực chất đòi hỏi giá vừa lớn hơn hoặc bằng $0.50 vừa nhỏ hơn
              hoặc bằng $0.20 — nên chẳng hàng nào khớp cả.
            </Hand4>
          </div>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>Hãy thử BETWEEN bằng cách trả lời vài yêu cầu cho Head First Cafe dựa trên bảng boosts của quán.</p>
      <DataTable name="boosts" cols={BOOSTS_COLS} rows={BOOSTS_ROWS} />
      <p className="font-semibold">
        Tìm tên và lợi ích của mọi nguyên liệu khuyết giá (missing prices) hoặc có giá trong khoảng $0.10 đến $0.25.
      </p>
      <p className="text-[12px] italic text-stone-600">NOTE của sách: Bạn có nhớ toán tử đặc biệt dành cho việc này không?</p>
      <DotLines n={3} />
      <p className="font-semibold">
        Thử BETWEEN trên văn bản. Viết một truy vấn lấy tên các món boost bắt đầu bằng những chữ cái từ F đến M.
      </p>
      <DotLines n={3} />
      <p className="font-semibold">Bạn nghĩ kết quả của truy vấn này sẽ là gì?</p>
      <DotLines n={1} />
    </HFBox>

    {/* ============ idx37b–38 — LIKE ============ */}
    <HFH2 id="ch4-sunshine">Trong khi đó, Abby mơ về nắng ấm…</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Ở New York sắp vào đông, và Abby vẫn mơ tưởng một kỳ nghỉ ở miền nhiệt đới.
    </p>
    <PersonScene
      pose="board"
      bubble={<>Tôi cần tìm một nơi có thời tiết ấm áp, nhưng gõ tất cả mấy chữ OR này thật kiệt sức!</>}
    />
    <div className="my-3 flex flex-wrap items-start gap-4">
      <CodeLine4
        parts={[
          "SELECT city, weather\nFROM locations\nWHERE\nweather = 'warm'\nOR\nweather = 'warm, humid'\nOR\nweather = 'warm to cold'\nOR\nweather = 'mild to warm'\nOR ...",
        ]}
      />
      <div className="max-w-[40%] space-y-2">
        <BraceNote>
          Các thành phố trong bảng locations có đủ kiểu mô tả thời tiết, gồm những mô tả này và còn nhiều hơn nữa.
        </BraceNote>
        <Hand4 arrow="↑">Danh sách các mô tả thời tiết ấm áp còn dài nữa…</Hand4>
        <Hand4 arrow="↖">…và Abby còn chưa đưa vào những nơi có “hot” như một phần mô tả thời tiết của chúng.</Hand4>
      </div>
    </div>
    <HFH2 id="ch4-like">Tiết kiệm thời gian với LIKE</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Có quá nhiều biến thể cho các mô tả thời tiết, khiến truy vấn của Abby khá dài và khó gõ hết. Dùng chừng ấy chữ{' '}
      <code className="font-mono text-[12.5px]">OR</code> sẽ tốn khá nhiều thời gian. May thay, có một từ khóa tiết kiệm thời gian —{' '}
      <code className="font-mono text-[12.5px]">LIKE</code> — mà khi dùng cùng một <em className="font-bold">ký tự đại diện</em>, sẽ tìm
      một phần của chuỗi văn bản và trả về mọi chỗ khớp.
    </p>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Nếu Abby muốn tìm mọi thành phố có “warm” như một phần văn bản trong cột weather, cô ấy có thể viết truy vấn này với{' '}
      <code className="font-mono text-[12.5px]">LIKE</code>:
    </p>
    <div className="my-3 flex flex-wrap items-start gap-4">
      <CodeLine4 big parts={['SELECT city, weather\nFROM locations\n', { hl: "WHERE weather LIKE '%warm%'" }, ';']} />
      <Hand4 className="max-w-[40%]">
        <u>Ký tự đại diện ra tay:</u> Hai dấu phần trăm kẹp quanh từ “warm” bên trong cặp nháy đơn nghĩa là “warm” có thể đứng ở đầu,
        giữa, hoặc cuối chuỗi weather.
      </Hand4>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Khi Abby thử truy vấn trong console SQL của mình, cô ấy thấy vài lựa chọn mà mọi mô tả thời tiết đều chứa “warm”.
    </p>
    <div className="flex items-start gap-3">
      <Hand4 className="max-w-[26%] pt-10">→ Truy vấn này ngắn hơn nhiều so với truy vấn dài toàn OR của Abby.</Hand4>
      <Console4
        className="flex-1"
        lines={[
          { t: 'SELECT city, weather FROM locations', kind: 'cmd' },
          { t: "    -> WHERE weather LIKE '%warm%';" },
          { t: '+-------------------+---------------+' },
          { t: '| city              | weather       |' },
          { t: '+-------------------+---------------+' },
          { t: '| Boston            | warm to cold  |' },
          { t: '| Chicago           | warm to cold  |' },
          { t: '| Cancun            | warm, humid   |' },
          { t: '| Rio de Janeiro    | warm, humid   |' },
          { t: "| Martha's Vineyard | warm to cold  |" },
          { t: '| Sydney            | warm          |' },
          { t: '| Montreal          | warm to cold  |' },
          { t: '| Honolulu          | warm          |' },
          { t: '| Montauk           | warm to cool  |' },
          { t: '| Barcelona         | warm          |' },
          { t: '| Zagreb            | warm to cold  |' },
          { t: '| Cape Town         | mild to warm  |' },
          { t: '| Auckland          | mild to warm  |' },
          { t: '| San Diego         | warm          |' },
          { t: '+-------------------+---------------+' },
          { t: '14 rows in set (0.00 sec)' },
        ]}
      />
      <div className="max-w-[26%] space-y-4 pt-16">
        <Hand4 arrow="←">Đôi khi “warm” đứng ở đầu…</Hand4>
        <Hand4 arrow="←">…có khi đứng một mình…</Hand4>
        <Hand4 arrow="←">…hoặc ở cuối đoạn văn bản weather.</Hand4>
      </div>
    </div>

    {/* ============ idx39–41 — WILDCARDS ============ */}
    <HFH2 id="ch4-wildcard">Cho tôi mua một ký tự đại diện, cám ơn</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      <code className="font-mono text-[12.5px]">LIKE</code> thích kết đôi với hai ký tự đại diện: dấu phần trăm,{' '}
      <code className="font-mono text-[12.5px]">%</code>, và dấu gạch dưới, <code className="font-mono text-[12.5px]">_</code>. Ký tự đại
      diện là quân bài thay thế cho những ký tự thực sự ở đó. Và chúng có thể đại diện cho bất kỳ ký tự nào trong một chuỗi.
    </p>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Đúng như bạn thấy trong ví dụ, dấu phần trăm <code className="font-mono text-[12.5px]">%</code> có thể thay cho{' '}
      <em className="font-bold">bất kỳ số lượng ký tự chưa biết nào</em>, kể cả không ký tự nào.
    </p>
    <div className="my-3 flex flex-wrap items-center gap-5">
      <WildcardTile ch="%" />
      <CodeLine4 big parts={['SELECT city, country\nFROM locations\n', { hl: "WHERE country LIKE 'U%'" }, ';']} />
    </div>
    <div className="mb-3 flex flex-wrap gap-6">
      <Hand4 arrow="↑">Dấu phần trăm thay cho 0, 1, 2, hoặc bất kỳ số lượng ký tự chưa biết nào.</Hand4>
      <Hand4 arrow="↑">Mẫu này khớp mọi nước bắt đầu bằng chữ “U”, gồm USA, UK, và Uruguay.</Hand4>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Dấu gạch dưới, <code className="font-mono text-[12.5px]">_</code>, thay cho đúng <em className="font-bold">một ký tự chưa biết</em>.
    </p>
    <div className="my-3 flex flex-wrap items-center gap-5">
      <WildcardTile ch="_" />
      <CodeLine4 big parts={['SELECT city, country\nFROM locations\n', { hl: "WHERE country LIKE 'U_'" }, ';']} />
    </div>
    <div className="mb-3 flex flex-wrap gap-6">
      <Hand4 arrow="↑">Dấu gạch dưới đại diện cho đúng một ký tự chưa biết.</Hand4>
      <Hand4 arrow="↑">Chỉ những nước bắt đầu bằng “U” và có đúng một ký tự nữa, như UK, mới khớp.</Hand4>
    </div>
    <PersonScene
      pose="bench"
      bubble={
        <>
          Khoan đã. Vì sao trong ví dụ “warm” có hai dấu phần trăm, mà với các nước bắt đầu bằng “U” lại chỉ có một?
        </>
      }
    />
    <HFH3>Bạn có thể dùng bao nhiêu ký tự đại diện tùy thích.</HFH3>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Trong ví dụ “warm”, ta tìm những chuỗi chứa từ “warm”, và “warm” có thể đứng ở đầu chuỗi, ở cuối, hoặc đứng một mình. Nên ta có{' '}
      <code className="font-mono text-[12.5px]">%</code> ở cả đầu lẫn cuối vì ký tự có thể nằm ở cả hai chỗ. Trong ví dụ “U”, ta chỉ
      muốn những nước bắt đầu bằng “U”. Ký tự chỉ có thể đứng sau “U”, nên đó là nơi ta đặt dấu{' '}
      <code className="font-mono text-[12.5px]">%</code>.
    </p>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Bạn còn có thể dựng những mẫu phức tạp hơn nữa để dùng với <code className="font-mono text-[12.5px]">LIKE</code>. Ví dụ,
    </p>
    <div className="my-3">
      <Hand4 className="mb-1 text-center">Một ký tự đơn, tiếp theo là “a”</Hand4>
      <CodeLine4 big parts={[{ hl: "WHERE country LIKE '_a%a%'" }]} />
      <Hand4 className="mt-1 text-center">↖ Bất kỳ ký tự nào giữa hai chữ “a” và sau chữ “a” cuối</Hand4>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">khớp “Canada”, “Japan”, và “Tanzania”.</p>

    {/* ============ idx42 — KHÔNG CÓ CÂU HỎI NGỐC #4 ============ */}
    <HFBox kind="dumb">
      <p>
        <strong>H:</strong> Nếu chuỗi không có ký tự thừa nào ở chỗ ký tự đại diện thì sao?
      </p>
      <p>
        <strong>Đ:</strong> Dấu phần trăm vẫn hoạt động nhưng dấu gạch dưới thì không. Ví dụ, bạn khớp được “warm” bằng{' '}
        <code className="font-mono text-[12px]">'%warm%'</code> nhưng không khớp bằng{' '}
        <code className="font-mono text-[12px]">'_warm_'</code>.
      </p>
      <p>
        <strong>H:</strong> Chuyện hoa/thường có quan trọng không?
      </p>
      <p>
        <strong>Đ:</strong> Không. Hãy nhớ SQL không phân biệt hoa/thường. Nghĩa là bạn có thể tìm những từ bắt đầu bằng K bằng mẫu
        chuỗi <code className="font-mono text-[12px]">'K%'</code> hoặc <code className="font-mono text-[12px]">'k%'</code>. Cả hai đều
        khớp các từ có K hoa và k thường.
      </p>
      <p>
        <strong>H:</strong> Vì sao ta cần LIKE với mấy ký tự đại diện này thay vì dấu =?
      </p>
      <p>
        <strong>Đ:</strong> Dấu bằng và LIKE có chức năng khác nhau. Dấu bằng chỉ tìm khớp chính xác. Ví dụ,{' '}
        <code className="font-mono text-[12px]">WHERE weather = 'warm'</code> chỉ trả về những hàng có cột weather giống hệt từ
        “warm”. Và <code className="font-mono text-[12px]">WHERE travel_hours = 4</code> chỉ cho các hàng có travel_hours bằng đúng 4.
        Ngược lại, <code className="font-mono text-[12px]">LIKE</code> dành cho khớp mẫu. Với LIKE, bạn có thể tìm các chuỗi con hoặc
        bất kỳ mẫu văn bản nào bạn mơ ước được.
      </p>
      <p>
        <strong>H:</strong> Tôi có thể dùng LIKE cho các kiểu dữ liệu khác như giá trị số hay ngày tháng không?
      </p>
      <p>
        <strong>Đ:</strong> Được chứ. Cứ thoải mái dùng LIKE để tìm mẫu trong các cột số, ngày tháng, hoặc giờ giấc. Tuy nhiên khi
        dùng <code className="font-mono text-[12px]">LIKE</code>, bạn luôn phải bọc mẫu chuỗi trong một cặp nháy đơn. Mệnh đề WHERE
        này tìm mọi ngân sách bắt đầu bằng chữ số 2:
      </p>
      <SQLCode code={"WHERE budget LIKE '2%'"} />
      <p>
        Dù cột budget trong bảng locations chứa số nguyên, ta vẫn bọc mẫu tìm kiếm <code className="font-mono text-[12px]">'2%'</code>{' '}
        trong cặp nháy đơn.
      </p>
    </HFBox>

    {/* ============ idx43–44 — MÀI BÚT CHÌ #3 ============ */}
    <HFBox
      kind="pencil"
      solution={
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <LikeCup pattern={['WHERE name', 'LIKE', "'J%'"]} />
              <div className="flex-1 space-y-1 pt-2">
                <Hand4>Mẫu này khớp mọi tên bắt đầu bằng “J”.</Hand4>
                <HandAnswer lines={['Jimmy', 'Josh']} />
              </div>
            </div>
            <div className="flex items-start gap-3">
              <LikeCup pattern={['WHERE name', 'LIKE', "'Ti_'"]} />
              <div className="flex-1 space-y-1 pt-2">
                <HandAnswer lines={['Tim']} />
                <Hand4>Mẫu yêu cầu đúng một chữ cái sau “Ti”, nên Tina không dùng được.</Hand4>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <LikeCup pattern={['WHERE name', 'LIKE', "'T%a'"]} />
              <div className="flex-1 space-y-1 pt-2">
                <HandAnswer lines={['Tina', 'Tamara', 'Tonya']} />
                <Hand4>Thomas bắt đầu bằng “T” nhưng không kết thúc bằng “a”. Không khớp.</Hand4>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <LikeCup pattern={['WHERE name', 'LIKE', "'_im%'"]} />
              <div className="flex-1 space-y-1 pt-2">
                <HandAnswer lines={['Jimmy', 'Tim']} />
                <Hand4>Dấu phần trăm có thể thay cho không ký tự thừa nào, nên Tim vẫn ổn.</Hand4>
              </div>
            </div>
          </div>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Head First Cafe cuối cùng đã ra mắt dòng sinh tố mới kèm boosts. Nhưng ôi không! Máy in hóa đơn bị chuyển sang chế độ SQL
        LIKE, và tên mọi khách hàng đều biến thành các mẫu chuỗi. Bạn có thể giúp nối các khách đang chờ với đồ uống của họ và tránh
        thảm họa không? Không phải khách nào cũng đã gọi món, có người gọi nhiều món, và vài khách sẽ khớp cùng một thức uống.
      </p>
      <div className="my-3 rounded-md border border-stone-300 bg-white p-4 shadow-2xs">
        <div className="mb-2 font-sans text-[12px] font-bold uppercase tracking-wider text-stone-700">Khu vực khách chờ — CUSTOMER WAITING AREA</div>
        <Hand4 className="mb-3">
          Khách chờ: Jimmy · Tina · Tamara · Josh · Tonya · Tim · Thomas (Tim và Thomas đang ngồi bàn dùng laptop)
        </Hand4>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ['WHERE name', 'LIKE', "'J%'"],
            ['WHERE name', 'LIKE', "'Ti_'"],
            ['WHERE name', 'LIKE', "'T%a'"],
            ['WHERE name', 'LIKE', "'_im%'"],
          ].map((p, i) => (
            <div key={i} className="flex flex-col items-center">
              <LikeCup pattern={p} />
              <DotLines n={3} className="w-full" />
            </div>
          ))}
        </div>
        <FigCap n="4.3">Bốn cốc sinh tố mang mẫu LIKE chờ được nối với đúng khách hàng.</FigCap>
      </div>
    </HFBox>

    {/* ============ idx45–46 — IN / NOT IN ============ */}
    <HFH2 id="ch4-in">Hoặc là bạn IN…</HFH2>
    <PersonScene
      pose="tablet"
      bubble={
        <>
          Lại một cuộc gọi khẩn từ em Ben. Dù biết ơn những gợi ý ban đầu của tôi, giờ nó đã mở rộng tìm kiếm sang Canada, Mexico,
          France, và Spain. Tôi thương Ben lắm, nhưng mấy chữ OR này đang thành cực hình…
        </>
      }
      caption={<>Xem lại các gợi ý trước đó của Abby cho Ben ở phần OR bên trên.</>}
    />
    <div className="my-3 flex flex-wrap items-start gap-4">
      <CodeLine4
        big
        parts={[
          'SELECT city, country\nFROM locations\n',
          { hl: "WHERE\ncountry = 'Canada'" },
          '\n',
          { hl: 'OR' },
          '\n',
          { hl: "country = 'Mexico'" },
          '\n',
          { hl: 'OR' },
          '\n',
          { hl: "country = 'France'" },
          '\n',
          { hl: 'OR' },
          '\n',
          { hl: "country = 'Spain'" },
          ';',
        ]}
      />
      <Hand4 className="max-w-[30%] pt-8">↖ Mỗi nước một dòng thế này cơ đấy.</Hand4>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Thay vì chừng ấy chữ OR, ta có thể đơn giản hóa truy vấn bằng <em className="font-bold">từ khóa IN</em>. Hãy dùng{' '}
      <code className="font-mono text-[12.5px]">IN</code> với một tập giá trị đặt trong dấu ngoặc đơn. Khi giá trị cột khớp một trong
      các phần tử của tập, kết quả sẽ gồm hàng đó.
    </p>
    <div className="my-3 flex flex-wrap items-start gap-5">
      <div>
        <CodeLine4
          big
          parts={['SELECT city, country\nFROM locations\n', { hl: 'WHERE country IN' }, '\n', { hl: "('Canada', 'Mexico',\n'France', 'Spain')" }, ';']}
        />
        <div className="mt-2 flex gap-6">
          <Hand4 arrow="↑">Mọi khả năng khớp nằm trong này.</Hand4>
          <Hand4 arrow="↑">IN cho RDBMS biết một tập giá trị sắp xuất hiện.</Hand4>
        </div>
      </div>
      <div className="flex-1">
        <Console4
          lines={[
            { t: 'SELECT city, country FROM locations', kind: 'cmd' },
            { t: '    -> WHERE country IN' },
            { t: "    -> ('Canada', 'Mexico', 'France', 'Spain');" },
            { t: '+--------------+---------+' },
            { t: '| city         | country |' },
            { t: '+--------------+---------+' },
            { t: '| Cancun       | Mexico  |' },
            { t: "| St. John's   | Canada  |" },
            { t: '| Paris        | France  |' },
            { t: '| Montreal     | Canada  |' },
            { t: '| Toronto      | Canada  |' },
            { t: '| Barcelona    | Spain   |' },
            { t: '| Vancouver    | Canada  |' },
            { t: '| Quebec City  | Canada  |' },
            { t: '| Marseille    | France  |' },
            { t: '+--------------+---------+' },
            { t: '9 rows in set (0.00 sec)' },
          ]}
        />
        <Hand4 className="text-center">Những nơi này đều IN Canada, Mexico, France, hoặc Spain.</Hand4>
      </div>
    </div>
    <HFH2 id="ch4-not-in">…hoặc bạn NOT IN</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Dĩ nhiên, giờ Abby lại tò mò. Những nơi nào nằm ở các nước khác với những nước em trai cô ấy đang cân nhắc?
    </p>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Để tìm các thành phố ở những nước khác, ta có thể thêm từ khóa <code className="font-mono text-[12.5px]">NOT</code> vào câu IN của
      mình. <code className="font-mono text-[12.5px]">NOT</code> <em className="font-bold">cho bạn kết quả ngược lại</em>, mọi thứ không
      khớp tập hợp.
    </p>
    <PersonScene
      pose="silhouette"
      height={210}
      bubble={
        <>
          Một ngày bạn còn IN, ngày hôm sau bạn đã ~~OUT~~ NOT IN.
        </>
      }
    />
    <div className="my-3 flex flex-wrap items-center gap-4">
      <CodeLine4
        big
        parts={['SELECT city, country\nFROM locations\n', { hl: 'WHERE country NOT IN' }, '\n', { hl: "('Canada', 'Mexico',\n'France', 'Spain')" }, ';']}
      />
      <Hand4 className="max-w-[32%]">← Dùng NOT IN là báo cho phần mềm của bạn biết kết quả không nằm trong tập giá trị.</Hand4>
    </div>
    <div className="flex items-start gap-3">
      <Console4
        className="flex-1"
        torn
        lines={[
          { t: 'SELECT city, country FROM locations', kind: 'cmd' },
          { t: '    -> WHERE country NOT IN' },
          { t: "    -> ('Canada', 'Mexico', 'France', 'Spain');" },
          { t: '+-------------------+-----------+' },
          { t: '| city              | country   |' },
          { t: '+-------------------+-----------+' },
          { t: '| Boston            | USA       |' },
          { t: '| New Delhi         | India     |' },
          { t: '| Chicago           | USA       |' },
          { t: '| Rome              | Italy     |' },
          { t: '| Rio de Janeiro    | Brazil    |' },
          { t: '| London            | UK        |' },
          { t: "| Martha's Vineyard | USA       |" },
          { t: '| New Orleans       | USA       |' },
          { t: '| Princeton         | USA       |' },
          { t: '| Marrakesh         | Morocco   |' },
          { t: '| Sydney            | Australia |' },
          { t: '| Austin            | USA       |' },
        ]}
      />
      <div className="max-w-[34%] space-y-3 pt-10">
        <Hand4>↑ Bạn sẽ không tìm thấy nước nào trong nhóm đã cho ở trong kết quả.</Hand4>
        <Hand4 arrow="↙">Số nơi NOT IN những nước đó còn nhiều hơn số nơi IN chúng lắm…</Hand4>
      </div>
    </div>
    <HFBox kind="brain">
      <p>Vì sao có khi bạn lại chọn dùng NOT IN thay vì IN?</p>
    </HFBox>

    {/* ============ idx47–48 — NOT ============ */}
    <HFH2 id="ch4-not">Và đó CHƯA phải tất cả về NOT</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Bạn cũng có thể dùng <code className="font-mono text-[12.5px]">NOT</code> với{' '}
      <code className="font-mono text-[12.5px]">BETWEEN</code> và <code className="font-mono text-[12.5px]">LIKE</code>. Trong những trường
      hợp này, bạn có thể đặt <em className="font-mono text-[13px]">NOT ngay trước từ khóa</em>. Đây là vài ví dụ:
    </p>
    <div className="my-3 space-y-4 rounded-md border border-stone-300 bg-white p-4 shadow-2xs">
      <div>
        <CodeLine4 parts={['SELECT name FROM boosts\n', { hl: 'WHERE calories NOT BETWEEN 20 AND 80' }, ';']} />
        <div className="mt-1 flex flex-wrap gap-6">
          <Hand4 arrow="↑">Có chữ NOT ngay trước BETWEEN đấy.</Hand4>
          <Hand4 arrow="↖">Câu này tìm tên mọi món boost calo thấp hoặc cao bằng cách loại trừ những món giữa 20 và 80 calo.</Hand4>
        </div>
      </div>
      <div>
        <CodeLine4
          parts={['SELECT name FROM boosts\n', { hl: "WHERE benefits NOT LIKE '%Anti-inflammatory%'" }, '\n', { hl: "AND benefits NOT LIKE '%omega-3%" }, ';']}
        />
        <Hand4 className="mt-1" arrow="↖">
          Câu này tìm các món boost không có lợi ích “Anti-inflammatory” hay “omega-3”.
        </Hand4>
      </div>
    </div>

    {/* ============ idx49–50 — KHÔNG CÓ CÂU HỎI NGỐC #5 ============ */}
    <HFBox kind="dumb">
      <p>
        <strong>H:</strong> Nhưng tôi đã thấy NOT đứng ngay sau WHERE trong một truy vấn mà?
      </p>
      <p>
        <strong>Đ:</strong> Đúng, cách đó cũng chạy. Ở vị trí ấy, NOT phủ định điều kiện đứng sau nó. Nghĩa là các mệnh đề sau tương
        đương nhau:
      </p>
      <SQLCode code={"WHERE country NOT IN ('USA', 'Canada')\nWHERE NOT country IN ('USA', 'Canada')"} />
      <p>Bạn sẽ chỉ thấy NOT IN xuất hiện thường xuyên hơn thôi.</p>
      <p>
        <strong>H:</strong> NOT có hoạt động với các toán tử so sánh không?
      </p>
      <p>
        <strong>Đ:</strong> Có, nhưng bạn hầu như không cần đến vì các toán tử so sánh vốn đã có toán tử ngược. Hai cách sau cùng
        làm một việc:
      </p>
      <SQLCode code={"WHERE NOT country = 'USA'\nWHERE country <> 'USA'"} />
      <p>
        Dấu bằng (<code className="font-mono text-[12px]">=</code>) và dấu khác (<code className="font-mono text-[12px]">&lt;&gt;</code>)
        là cặp ngược nhau. Ngược của <code className="font-mono text-[12px]">&gt;</code> là{' '}
        <code className="font-mono text-[12px]">&lt;=</code>, và ngược của <code className="font-mono text-[12px]">&lt;</code> là{' '}
        <code className="font-mono text-[12px]">&gt;=</code>.
      </p>
      <p>
        <strong>H:</strong> Còn NOT với IS NULL thì hoạt động ra sao?
      </p>
      <p>
        <strong>Đ:</strong> Nếu muốn tìm những hàng không có giá trị NULL ở một cột nhất định, bạn có thể dùng NOT. Bạn có thể thử:
      </p>
      <SQLCode code={'WHERE NOT country IS NULL'} />
      <p>Nhưng cách này cũng chạy, và bạn sẽ gặp nó thường xuyên hơn:</p>
      <SQLCode code={'WHERE country IS NOT NULL'} />
      <p>
        <strong>H:</strong> Còn NOT với AND và OR thì sao?
      </p>
      <p>
        <strong>Đ:</strong> Bạn chắc chắn dùng được NOT với AND và OR như ta đã làm trong ví dụ boosts ở trên. Bạn chỉ phủ định từng
        điều kiện riêng lẻ trước khi nối chúng bằng AND hoặc OR. Câu này tìm các món boost có antioxidants nhưng không bắt đầu bằng
        “T”:
      </p>
      <SQLCode code={"SELECT * FROM boosts\nWHERE benefits LIKE '%antioxidants%'\nAND name NOT LIKE 't%';"} />
    </HFBox>

    {/* ============ idx51–55 — MÀI BÚT CHÌ #4 ============ */}
    <HFBox
      kind="pencil"
      solution={
        <>
          <div>
            <SQLCode code={'SELECT name FROM boosts\nWHERE NOT fat_g > 1;'} />
            <Hand4 className="mb-1">NOT ở đây là không cần thiết.</Hand4>
            <HandAnswer lines={['SELECT name FROM boosts', 'WHERE fat_g <= 1;']} note={<>Hãy chắc chắn dùng &lt;= để lấy cả những món có đúng 1 gam chất béo.</>} />
          </div>
          <div>
            <SQLCode code={"SELECT name FROM boosts\nWHERE NOT benefits = 'Rich in omega-3 fatty acids';"} />
            <HandAnswer lines={['SELECT name FROM boosts', "WHERE benefits <> 'Rich in omega-3 fatty acids';"]} />
          </div>
          <div>
            <SQLCode code={'SELECT name FROM boosts\nWHERE price <= 0.30 AND NOT price < 0.10;'} />
            <HandAnswer lines={['SELECT name FROM boosts', 'WHERE price BETWEEN 0.10 AND 0.30;']} />
          </div>
          <div>
            <SQLCode code={"SELECT name FROM boosts\nWHERE name IN ('chia seeds', 'cinnamon');"} />
            <Hand4 className="mb-1">Chỉ những món boost này bắt đầu bằng chữ “c”.</Hand4>
            <HandAnswer lines={['SELECT name FROM boosts', "WHERE name LIKE 'c%';"]} />
          </div>
          <div>
            <SQLCode code={"SELECT name FROM boosts\nWHERE calories LIKE '1__';"} />
            <Hand4 className="mb-1">
              Mẫu ‘1__’ tìm calo bắt đầu bằng 1 theo sau đúng 2 chữ số. Không món nào trong bảng boosts có 200 calo trở lên, nên ta an
              tâm viết &gt;= 100.
            </Hand4>
            <HandAnswer lines={['SELECT name FROM boosts', 'WHERE calories >= 100;']} />
          </div>
          <div>
            <SQLCode code={"SELECT name FROM boosts\nWHERE category <> 'Spices'\nAND category <> 'Antioxidant';"} />
            <HandAnswer
              lines={['SELECT name FROM boosts', "WHERE category NOT IN ('Spices', 'Antioxidant');"]}
              note={
                <>
                  WHERE NOT category IN ('Spices', 'Antioxidant') cũng chạy. — Liệu “honey” có xuất hiện trong những kết quả này
                  không?
                </>
              }
            />
          </div>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Viết lại mỗi truy vấn sau sao cho mệnh đề WHERE đơn giản nhất có thể. Bạn có thể dùng{' '}
        <code className="font-mono text-[12px]">AND</code>, <code className="font-mono text-[12px]">OR</code>,{' '}
        <code className="font-mono text-[12px]">NOT</code>, <code className="font-mono text-[12px]">BETWEEN</code>,{' '}
        <code className="font-mono text-[12px]">LIKE</code>, <code className="font-mono text-[12px]">IN</code>,{' '}
        <code className="font-mono text-[12px]">IS NULL</code>, và các toán tử so sánh để hỗ trợ.
      </p>
      <DataTable name="boosts" cols={BOOSTS_COLS} rows={BOOSTS_ROWS} />
      {[
        'SELECT name FROM boosts\nWHERE NOT fat_g > 1;',
        "SELECT name FROM boosts\nWHERE NOT benefits = 'Rich in omega-3 fatty acids';",
        'SELECT name FROM boosts\nWHERE price <= 0.30 AND NOT price < 0.10;',
        "SELECT name FROM boosts\nWHERE name IN ('chia seeds', 'cinnamon');",
        "SELECT name FROM boosts\nWHERE calories LIKE '1__';",
        "SELECT name FROM boosts\nWHERE category <> 'Spices'\nAND category <> 'Antioxidant';",
      ].map((q, i) => (
        <div key={i} className="mt-3">
          <SQLCode code={q} />
          <DotLines n={2} />
          {i === 0 && (
            <p className="text-[12px] italic text-stone-600">
              NOTE của sách: Bạn được phép giả định sẽ không có hàng nào thêm vào bảng boosts trong bài này.
            </p>
          )}
          {i === 4 && (
            <p className="text-[12px] italic text-stone-600">
              NOTE của sách: Ở đây có hai dấu gạch dưới. Mệnh đề này thực sự đang tìm gì?
            </p>
          )}
        </div>
      ))}
    </HFBox>

    {/* ============ idx56 — WHERE FOR THE WIN ============ */}
    <HFH2 id="ch4-win">WHERE mang về chiến thắng</HFH2>
    <div className="my-4 flex items-start gap-4">
      <Thought className="flex-1">
        <p>Không thể tin nổi là chúng ta đã làm được bấy nhiêu thứ với WHERE!</p>
        <p className="mt-2">
          Tôi đã chọn được một nơi trong nước Mỹ AND xứng đáng đi máy bay, đã giúp em trai tôi lên kế hoạch cho kỳ nghỉ gia đình IN
          một tập hợp các nước, và đã dùng LIKE để dựng danh sách những nơi thời tiết ấm áp cho chuyến đi tương lai.
        </p>
        <p className="mt-2">
          Cảm ơn vì tất cả sự trợ giúp của bạn. WHERE thật tuyệt vời, và tôi nghĩ mình sẽ còn bận rộn dài dài với việc tìm kiếm những
          địa điểm thỏa đủ thứ tiêu chí khác nhau.
        </p>
      </Thought>
      <div className="shrink-0 text-center">
        <InkPerson pose="hips" height={190} />
        <Hand4 className="mt-1">
          Abby,
          <br />
          một người hâm mộ mới của WHERE
        </Hand4>
      </div>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Nghe chừng Abby phấn chấn hơn nhiều ở cuối chương so với khi ta gặp cô ấy lúc mở đầu. Bạn đang tiến bộ vượt bậc. Thực tế, bạn
      đang nổi tiếng dần vì khả năng SQL của mình. Đây là Josh với một yêu cầu mới:
    </p>
    <div className="my-4 flex items-start gap-4">
      <div className="shrink-0 text-center">
        <InkPerson pose="josh" height={180} />
        <Hand4 className="mt-1">
          Josh,
          <br />
          bạn học cùng trường
          <br />
          và cộng tác viên tiềm năng
        </Hand4>
      </div>
      <Thought className="flex-1">
        <p>
          Này, tớ thấy cậu quanh khu giảng đường suốt, và chuyện cậu khớp đúng đơn hàng của tớ ở Head First Cafe thật quá đỉnh!
        </p>
        <p className="mt-2">
          Tớ đang nghĩ tới việc dựng một cơ sở dữ liệu SQL cho các nhà hàng quanh đây, nhưng thông tin thì đổi hoài… Chương sau nếu
          cậu không bận, cậu có thể vào hỗ trợ tớ một tay không?
        </p>
      </Thought>
    </div>

    {/* ============ idx57–58 — SQLCROSS ============ */}
    <HFBox kind="exercise" title="SQLcross — Ô CHỮ SQL">
      <p>Hãy lọc bỏ mọi tiếng ồn và điền vào ô chữ về chủ đề lọc các hàng SQL này.</p>
      <Crossword4 />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 font-sans text-[13px] font-bold text-stone-900">Hàng ngang (Across)</div>
          <ul className="space-y-2 font-serif text-[13px] leading-relaxed text-stone-800">
            {SQLCROSS4_ACROSS.map(([n, t]) => (
              <li key={n}>
                {n}. {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-1 font-sans text-[13px] font-bold text-stone-900">Hàng dọc (Down)</div>
          <ul className="space-y-2 font-serif text-[13px] leading-relaxed text-stone-800">
            {SQLCROSS4_DOWN.map(([n, t]) => (
              <li key={n}>
                {n}. {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-[12px] italic text-stone-600">→ Đáp án ở “Lời giải SQLcross” bên dưới.</p>
    </HFBox>

    {/* ============ idx58 — TOOLBOX ============ */}
    <HFH2 id="ch4-toolbox">Hộp công cụ SQL của bạn</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Lại thêm một ngăn nữa! Khi rong ruổi khắp Chương 4, bạn đã thu thập được vài kỹ năng quý giá cho hộp công cụ SQL của mình. Hãy
      xem những từ khóa và toán tử đặc biệt mới này và tự thưởng cho bản thân vì đã chấp nhận thử thách.
    </p>
    <div className="my-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <ToolboxNote4 cmd="AND" rotate={-2}>
        Kết hợp các câu điều kiện trong mệnh đề WHERE của bạn bằng cách thỏa TẤT CẢ các yêu cầu.
      </ToolboxNote4>
      <ToolboxNote4 cmd="OR" rotate={1}>
        Kết hợp các câu điều kiện trong mệnh đề WHERE của bạn bằng cách thỏa BẤT KỲ yêu cầu nào.
      </ToolboxNote4>
      <ToolboxNote4 cmd="IS NULL" rotate={-1}>
        Vì bạn không thể chọn trực tiếp một NULL bằng =, IS NULL giúp bạn tìm những hàng khuyết thông tin.
      </ToolboxNote4>
      <ToolboxNote4 cmd="LIKE (với % và _)" rotate={2}>
        Dùng LIKE cùng các ký tự đại diện để tìm kiếm xuyên qua các phần của chuỗi văn bản, con số, ngày tháng, hoặc giờ giấc.
      </ToolboxNote4>
      <ToolboxNote4 cmd="BETWEEN" rotate={-1}>
        Cho phép bạn chọn các khoảng giá trị, bao gồm cả hai đầu mút.
      </ToolboxNote4>
      <ToolboxNote4 cmd="IN" rotate={1}>Khớp với bất kỳ giá trị nào trong tập hợp được đưa ra.</ToolboxNote4>
      <ToolboxNote4 cmd="NOT" rotate={-2}>Phủ định kết quả của bạn và lấy các giá trị ngược lại.</ToolboxNote4>
    </div>

    {/* ============ idx59 — BULLET POINTS ============ */}
    <HFBox kind="stick" title="BULLET POINTS — ĐIỂM CHÍNH CHƯƠNG 4">
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Để hỏi những hàng thỏa nhiều hơn một yêu cầu, hãy nối các câu điều kiện của bạn bằng{' '}
          <code className="font-mono text-[12px]">AND</code>.
        </li>
        <li>
          Nếu thay vào đó bạn cần những hàng thỏa ít nhất một yêu cầu, hãy áp dụng <code className="font-mono text-[12px]">OR</code>.
        </li>
        <li>
          Đừng dùng <code className="font-mono text-[12px]">= NULL</code>; hãy tìm các giá trị khuyết thiếu bằng{' '}
          <code className="font-mono text-[12px]">IS NULL</code>.
        </li>
        <li>
          Hãy thử <code className="font-mono text-[12px]">BETWEEN</code> nếu bạn cần các giá trị trong một khoảng nhất định. Nó hoạt
          động cả với văn bản.
        </li>
        <li>
          Bạn có thể tìm mẫu chuỗi bằng <code className="font-mono text-[12px]">LIKE</code>. Dùng{' '}
          <code className="font-mono text-[12px]">%</code> thay cho bất kỳ số ký tự nào, và{' '}
          <code className="font-mono text-[12px]">_</code> đại diện đúng một ký tự chưa biết.
        </li>
        <li>
          Khi một cột cần khớp một trong một tập giá trị, hãy thử <code className="font-mono text-[12px]">IN</code> kèm các lựa chọn
          trong dấu ngoặc đơn.
        </li>
        <li>
          Lấy kết quả ngược lại bằng cách đưa <code className="font-mono text-[12px]">NOT</code> vào. Nó đi được với{' '}
          <code className="font-mono text-[12px]">IN</code>, <code className="font-mono text-[12px]">BETWEEN</code>,{' '}
          <code className="font-mono text-[12px]">LIKE</code>, <code className="font-mono text-[12px]">IS NULL</code>, và các toán tử so
          sánh.
        </li>
      </ul>
    </HFBox>

    {/* ============ idx60–61 — SQLCROSS SOLUTION ============ */}
    <HFBox kind="solution" title="LỜI GIẢI SQLCROSS" solution={<Crossword4 solution />} showSolutions={showSolutions}>
      <p>Hãy lọc bỏ mọi tiếng ồn và điền vào ô chữ về chủ đề lọc các hàng SQL này. (Từ ô chữ “SQLcross”)</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 font-sans text-[13px] font-bold text-stone-900">Hàng ngang (Across)</div>
          <ul className="space-y-2 font-serif text-[13px] leading-relaxed text-stone-800">
            {SQLCROSS4_ACROSS.map(([n, t]) => (
              <li key={n}>
                {n}. {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-1 font-sans text-[13px] font-bold text-stone-900">Hàng dọc (Down)</div>
          <ul className="space-y-2 font-serif text-[13px] leading-relaxed text-stone-800">
            {SQLCROSS4_DOWN.map(([n, t]) => (
              <li key={n}>
                {n}. {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-[12px] italic text-stone-600">
        Đáp án: 1 BETWEEN · 4 OR · 8 UNDERSCORE · 9 LIKE · 10 ANY ALL · dọc: 2 WILDCARD · 3 NOT IN · 5 NOT EQUAL · 6 ZERO · 7 NOT
        NULL. Bấm “Xem lời giải” để hiện ô chữ đã điền.
      </p>
    </HFBox>
    <p className={HB4}>— Hết Chương 4: Better WHERE Clauses — Filtering Rows —</p>
  </div>
);

export default SQLCh4P2;
