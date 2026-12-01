import React from 'react';
import { HFBox, HFH2, HFH3, FigCap } from './SQLBoxes';
import { SQLCode } from './SQLFigures1';
import { DataTable, CodeStrip, Anno } from './SQLFigures1B';
import {
  PersonScene,
  Console4,
  CodeLine4,
  Hand4,
  HandAnswer,
  BraceNote,
  DotLines,
  BOOSTS_COLS,
  BOOSTS_ROWS,
  SELECTED_BOOSTS_ROWS,
  Magnet4,
  InkPerson,
  Thought,
  FiresideRow,
  CondRow,
} from './SQLFigures4';

/* ==========================================================================
   SQL — CHƯƠNG 4 (BẢN ĐẦY ĐỦ), PHẦN 1: từ mở đầu chương đến IS NULL
   trong console (trang sách idx0 – idx29). KHÔNG CẮT BỚT NỘI DUNG.
   ========================================================================== */

export const SQLCh4P1: React.FC<{ showSolutions?: boolean }> = ({ showSolutions = false }) => (
  <div className="space-y-4">
    {/* ============ idx0 — MỞ ĐẦU CHƯƠNG ============ */}
    <section className="rounded-lg border border-stone-300 bg-white p-5 shadow-2xs">
      <p className="font-serif text-[14px] leading-relaxed text-stone-800">
        Đây là cơ hội để bạn đào sâu. Bạn đã thử dùng <code className="font-mono text-[12.5px]">WHERE</code> cho những bộ lọc hàng
        đơn giản, nhưng giờ bạn có thể thám hiểm chi tiết mệnh đề <code className="font-mono text-[12.5px]">WHERE</code> để xem nó
        thực sự làm được những gì.
      </p>
      <p className="mt-2 font-serif text-[14px] leading-relaxed text-stone-800">
        Trong chương này, bạn sẽ dùng <code className="font-mono text-[12.5px]">AND</code> để tìm những hàng thỏa hai hay nhiều yêu
        cầu. Bạn sẽ chuyển sang <code className="font-mono text-[12.5px]">OR</code> khi muốn các hàng thỏa bất kỳ điều kiện nào trong
        nhiều điều kiện. Và bạn thậm chí sẽ khai quật những báu vật toán tử mới để trợ giúp cuộc hành trình tìm kiếm các phần tử
        khuyết thiếu, các khoảng giá trị, hay các mẫu chuỗi văn bản.
      </p>
      <p className="mt-2 font-serif text-[14px] leading-relaxed text-stone-800">
        Vậy còn chờ gì nữa? Lật trang nào và để cuộc khai quật bắt đầu.{' '}
        <em className="font-bold">WHERE là người bạn thân mới của bạn.</em>
      </p>
    </section>

    {/* ============ idx1–3 — GIẤY TỜ THẤT LẠC ============ */}
    <HFH2 id="ch4-misplaced-id">Giấy tờ tùy thân thất lạc</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Úi chà, Abby trông chẳng vui chút nào. Hãy cùng ghé lại xem cô ấy đang gặp chuyện gì.
    </p>
    <PersonScene
      pose="arms-crossed"
      bubble={
        <>
          Katie vừa trúng hai vé khứ hồi miễn phí cho một chuyến đi chơi kéo dài cả tuần, vậy mà giờ tôi lại không tìm thấy hộ
          chiếu của mình?!
        </>
      }
    />
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">Ta có thể dùng một truy vấn SELECT với bộ lọc:</p>
    <CodeStrip className="my-2 block w-fit">WHERE country = 'USA'</CodeStrip>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      để tìm cho Abby vài địa điểm trong nội địa nước Mỹ — những nơi cô ấy không cần hộ chiếu khi đi lại. Đây là vài kết quả đầu tiên:
    </p>
    <div className="flex items-start gap-3">
      <Console4
        className="flex-1"
        torn
        lines={[
          { t: 'SELECT city, travel_mode FROM locations', kind: 'cmd' },
          { t: '    -> WHERE country = \'USA\';' },
          { t: '+------------------+--------------+' },
          { t: '| city             | travel_mode  |' },
          { t: '+------------------+--------------+' },
          { t: '| Boston           | car          |' },
          { t: '| Chicago          | plane        |' },
          { t: "| Martha's Vineyard| car          |" },
          { t: '| New Orleans      | car          |' },
          { t: '| Princeton        | car          |' },
          { t: '| Austin           | plane        |' },
          { t: '| Philadelphia     | train        |' },
          { t: '| Nashville        | car          |' },
          { t: '| Newport          | train        |' },
          { t: '+------------------+--------------+' },
        ]}
      />
      <Hand4 className="max-w-[38%] pt-16">
        ↖ Tất cả những nơi này đều ở nước Mỹ, nhưng không phải nơi nào cũng cần đi lại bằng máy bay.
      </Hand4>
    </div>

    <HFH3>Nhiều yêu cầu cho một hàng</HFH3>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Chúng ta đã tìm được các địa điểm trong nước Mỹ, nhưng Abby và cô bạn Katie đâu cần phải bay tới tất cả những nơi ta vừa
      thấy. Nếu ta thử một truy vấn SELECT nhưng dùng bộ lọc yêu cầu phải di chuyển bằng máy bay thì sao?
    </p>
    <CodeStrip className="my-2 block w-fit">WHERE travel_mode = 'plane'</CodeStrip>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">Những hàng đầu tiên của kết quả đó cho ta:</p>
    <div className="flex items-start gap-3">
      <Console4
        className="flex-1"
        lines={[
          { t: 'SELECT city, country FROM locations', kind: 'cmd' },
          { t: '    -> WHERE travel_mode = \'plane\';' },
          { t: '+------------------+------------+' },
          { t: '| city             | country    |' },
          { t: '+------------------+------------+' },
          { t: '| Chicago          | USA        |' },
          { t: '| Cancun           | Mexico     |' },
          { t: '| Rome             | Italy      |' },
          { t: '| Rio de Janeiro   | Brazil     |' },
          { t: '| London           | UK         |' },
          { t: '| Marrakesh        | Morocco    |' },
          { t: '+------------------+------------+' },
        ]}
      />
      <div className="max-w-[38%] pt-10">
        <BraceNote>nhiều hàng hơn nữa…</BraceNote>
        <Hand4 className="mt-2">
          Kết quả này gồm cả những nơi Abby không thể đến mà không cần hộ chiếu — đúng thứ cô ấy đang thiếu!
        </Hand4>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <InkPerson pose="laptop" height={120} />
      <Thought className="flex-1">
        Chà, muốn trả lời thì phải đối chiếu chéo kết quả của cả hai truy vấn này. Nhiều việc thế cơ chứ!
      </Thought>
    </div>
    <HFBox kind="brain">
      <p>
        Diễn đạt bằng lời lẽ giản dị, câu hỏi mà bạn đang cố trả lời bằng những truy vấn này là gì?
      </p>
    </HFBox>

    {/* ============ idx4–6 — KẾT HỢP TRUY VẤN BẰNG AND ============ */}
    <HFH2 id="ch4-combining">Kết hợp các truy vấn của bạn</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Ta có thể kết hợp hai thứ đang tìm kiếm — các thành phố nước Mỹ cần di chuyển bằng máy bay — vào một truy vấn duy nhất bằng
      từ khóa <code className="font-mono text-[12.5px]">AND</code>. Các hàng kết quả phải thỏa cả hai điều kiện.
    </p>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Truy vấn này thực chất hỏi SQL một nhóm gồm tất cả các nơi trong bảng của Abby nằm trong nước Mỹ. Đồng thời nó cũng hỏi một
      nhóm gồm tất cả các nơi cần di chuyển bằng máy bay. Sau đó truy vấn chỉ trả về những thành phố thuộc về cả hai nhóm.
    </p>
    <HFH3>Dùng AND để thỏa hai điều kiện</HFH3>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Khi các hàng trong bảng cần đáp ứng hai (hoặc nhiều) yêu cầu, hãy dùng từ khóa <code className="font-mono text-[12.5px]">AND</code>{' '}
      để nối các câu điều kiện trong bộ lọc WHERE của bạn. Cuối cùng, những hàng xuất hiện trong kết quả sẽ thỏa tất cả các điều
      kiện. Việc tìm các thành phố ở Mỹ mà Abby có thể bay tới trông như thế này:
    </p>
    <div className="my-3 rounded-md border border-stone-300 bg-white p-4 shadow-2xs">
      <DataTable
        name="locations"
        cols={['city', 'state', 'country', 'budget', 'weather', 'travel_mode']}
        rows={[
          ['Boston', 'MA', 'USA', '2000', 'warm to cold', 'car'],
          ['New Delhi', null, 'India', null, null, null],
          ['✓ Chicago', 'IL', 'USA', '1500', 'warm to cold', 'plane'],
          ['Cancun', null, 'Mexico', '2000', 'warm, humid', 'plane'],
          ['Rome', null, 'Italy', '3000', 'hot', 'plane'],
          ['Rio de Janeiro', null, 'Brazil', '2500', 'warm, humid', 'plane'],
          ["Martha's Vineyard", 'MA', 'USA', '1500', 'warm to cold', 'car'],
          ["St. John's", 'NU', 'Canada', '700', '…', '…'],
        ]}
      />
      <div className="mt-1 flex flex-wrap gap-3">
        <Hand4 className="max-w-[45%]">↑ Boston ở Mỹ nhưng không cần đi bằng máy bay — trượt!</Hand4>
        <Hand4 className="max-w-[45%]">↑ Rio cần máy bay nhưng không ở Mỹ — cũng trượt!</Hand4>
      </div>
      <FigCap n="4.1">Bảng locations của Abby: chỉ Chicago thỏa cả hai điều kiện USA và plane trong phần bảng nhìn thấy được.</FigCap>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Và đây là truy vấn SELECT Abby cần, áp dụng lên bảng locations của cô ấy:
    </p>
    <SQLCode code={"SELECT city, country, travel_mode\nFROM locations\nWHERE country = 'USA'\nAND travel_mode = 'plane';"} />
    <div className="flex items-start gap-3">
      <Console4
        className="flex-1"
        lines={[
          { t: 'SELECT city, country, travel_mode FROM locations', kind: 'cmd' },
          { t: "    -> WHERE country = 'USA'" },
          { t: "    -> AND travel_mode = 'plane';" },
          { t: '+-------------+---------+-------------+' },
          { t: '| city        | country | travel_mode |' },
          { t: '+-------------+---------+-------------+' },
          { t: '| Chicago     | USA     | plane       |' },
          { t: '| Austin      | USA     | plane       |' },
          { t: '| Miami       | USA     | plane       |' },
          { t: '| Honolulu    | USA     | plane       |' },
          { t: '| Seattle     | USA     | plane       |' },
          { t: '| Las Vegas   | USA     | plane       |' },
          { t: '| San Diego   | USA     | plane       |' },
          { t: '+-------------+---------+-------------+' },
          { t: '7 rows in set (0.00 sec)' },
        ]}
      />
      <div className="max-w-[36%] pt-14">
        <BraceNote>Mọi hàng trong kết quả đều vừa ở USA vừa đi bằng plane — thỏa cả hai điều kiện.</BraceNote>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <InkPerson pose="laptop" height={110} />
      <Thought className="flex-1">Nhưng còn những hàng có giá trị khuyết thiếu thì sao?</Thought>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      <strong>Câu hỏi tuyệt vời. Chúng không khớp.</strong>
    </p>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">Khi ta bao gồm:</p>
    <CodeStrip className="my-2 block w-fit">
      WHERE country = 'USA'
      <br />
      AND travel_mode = 'plane'
    </CodeStrip>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      thì chỉ những hàng có <code className="font-mono text-[12.5px]">country</code> <em className="font-bold">bằng chính xác</em>{' '}
      “USA” và <code className="font-mono text-[12.5px]">travel_mode</code> bằng chính xác “plane” mới xuất hiện trong kết quả. Nếu
      một hàng khuyết giá trị ở cột <code className="font-mono text-[12.5px]">country</code> hoặc cột{' '}
      <code className="font-mono text-[12.5px]">travel_mode</code>, hàng đó bị loại và không xuất hiện ở đầu ra. Tuy nhiên, nếu bạn
      thực sự muốn các giá trị khuyết thiếu, bạn vẫn chọn được chúng. Chúng tôi sẽ chỉ bạn cách làm điều đó ở phần sau của chương
      này.
    </p>

    {/* ============ idx7–8 — KHÔNG CÓ CÂU HỎI NGỐC #1 ============ */}
    <HFBox kind="dumb">
      <p>
        <strong>H:</strong> Nếu tôi dùng <code className="font-mono text-[12px]">AND</code> mà một trong hai điều kiện đúng nhưng điều
        kiện kia sai thì sao?
      </p>
      <p>
        <strong>Đ:</strong> Hàng đó sẽ không xuất hiện trong kết quả. Nếu bạn có nhiều điều kiện trong mệnh đề WHERE và nối chúng
        bằng <code className="font-mono text-[12px]">AND</code>, thì tất cả các điều kiện phải đúng để SQL trả về hàng đó.
      </p>
      <p>
        <strong>H:</strong> Khoan, bạn vừa nhắc tới nhiều điều kiện trong mệnh đề WHERE. Tôi có thể đưa vào nhiều hơn hai điều kiện
        không?
      </p>
      <p>
        <strong>Đ:</strong> Chắc chắn được. Cứ nối tất cả các điều kiện cần đúng bằng các chữ{' '}
        <code className="font-mono text-[12px]">AND</code>:
      </p>
      <SQLCode code={"SELECT * FROM my_table\nWHERE col1 = 'value1'\nAND col2 = 'value2'\nAND col3 = 'value3';"} />
      <p>
        <strong>H:</strong> Vậy tôi chỉ cần một từ khóa WHERE duy nhất bất kể tôi đưa vào bao nhiêu chữ AND?
      </p>
      <p>
        <strong>Đ:</strong> Đúng vậy. Nếu muốn lọc các hàng của bảng, bạn chỉ cần một mệnh đề WHERE, nghĩa là chỉ cần viết từ khóa{' '}
        <code className="font-mono text-[12px]">WHERE</code> một lần. Sau đó bạn thêm bao nhiêu điều kiện cũng được, nhưng hãy nối
        chúng bằng <code className="font-mono text-[12px]">AND</code> thay vì gõ lại WHERE.
      </p>
      <p>
        <strong>H:</strong> <code className="font-mono text-[12px]">AND</code> có bắt buộc phải viết hoa không?
      </p>
      <p>
        <strong>Đ:</strong> Bạn không bắt buộc phải viết hoa AND vì các lệnh SQL không phân biệt hoa/thường. Tuy vậy, viết hoa tất
        cả từ khóa SQL — kể cả <code className="font-mono text-[12px]">AND</code> — được coi là thực hành tốt vì giúp mã dễ đọc hơn.
      </p>
      <p>
        <strong>H:</strong> Nãy giờ ta mới chỉ có nhiều yêu cầu kiểu văn bản. AND có hoạt động với các cột chứa số không?
      </p>
      <p>
        <strong>Đ:</strong> Chắc chắn có. Bạn có thể dùng AND để nối nhiều điều kiện trên các cột số. Bạn cũng hoàn toàn có thể đặt
        một yêu cầu cho cột văn bản AND một yêu cầu khác cho cột số trong cùng mệnh đề WHERE.
      </p>
      <p>
        <strong>H:</strong> Còn các điều kiện bất đẳng thức thì sao? Tôi có thể nối chúng bằng AND không?
      </p>
      <p>
        <strong>Đ:</strong> Chắc chắn. Bạn có thể dùng bất kỳ toán tử so sánh nào (&lt;, &gt;, v.v…) ở bất cứ điều kiện nào của mệnh
        đề WHERE. Nếu bạn dùng AND giữa những điều kiện đó, mọi câu đều phải đúng thì SQL mới trả về hàng ấy.
      </p>
    </HFBox>

    {/* ============ idx9–13 — MÀI BÚT CHÌ #1 ============ */}
    <HFBox
      kind="pencil"
      solution={
        <>
          <p className="font-semibold">1) Tên và lợi ích của các món “Healthy Fats” dưới 130 calo mỗi khẩu phần:</p>
          <HandAnswer
            lines={['SELECT name, benefits FROM boosts', "WHERE category = 'Healthy Fats'", 'AND calories < 130;']}
            notePos="right"
            note={
              <>
                Truy vấn này hỏi tất cả các hàng có cột category bằng chính xác ‘Healthy Fats’ AND cột calories nhỏ hơn 130. (Ở lề
                trái sách ghi: bạn chỉ cần các cột name và benefits.)
              </>
            }
          />
          <p className="font-semibold">2) Tên và calo của những món giá dưới $0.50 nhưng có hơn 1 gam chất béo:</p>
          <HandAnswer
            lines={['SELECT name, calories FROM boosts', 'WHERE price < 0.50', 'AND fat_g > 1;']}
            notePos="right"
            note={<>Cứ thoải mái dùng các điều kiện trên cột số như một phần của mệnh đề WHERE có AND.</>}
          />
          <p className="font-semibold">3) Tên các loại gia vị cung cấp ít nhất 1 gam chất béo và hơn 5 calo mỗi khẩu phần:</p>
          <HandAnswer
            lines={['SELECT name FROM boosts', "WHERE category = 'Spices' AND fat_g >= 1 AND calories > 5;"]}
            note={<>Bạn cần ba điều kiện cho truy vấn này. Hãy nối bao nhiêu yêu cầu tùy thích bằng các từ khóa AND bổ sung.</>}
          />
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Sẵn sàng thử sức với AND chưa? Head First Cafe quyết định thêm vài lựa chọn để tăng cường dòng sinh tố của quán. Thông tin
        về những nguyên liệu thô đó nằm trong bảng boosts dưới đây. Hãy viết một truy vấn thỏa mãn từng yêu cầu liệt kê bên dưới.
      </p>
      <DataTable name="boosts" cols={BOOSTS_COLS} rows={BOOSTS_ROWS} />
      <p className="font-semibold">
        Viết truy vấn tìm tên và lợi ích (benefits) của các món “Healthy Fats” có ít hơn 130 calo mỗi khẩu phần.
      </p>
      <DotLines n={3} />
      <p className="font-semibold">Viết truy vấn tìm tên và calo của những món giá dưới $0.50 nhưng cung cấp hơn 1 gam chất béo.</p>
      <DotLines n={3} />
      <p className="font-semibold">
        Viết truy vấn tìm tên các loại gia vị (spices) cung cấp ít nhất 1 gam chất béo và hơn 5 calo mỗi khẩu phần.
      </p>
      <p className="text-[12px] italic text-stone-600">GHI CHÚ: Truy vấn này cần bao nhiêu điều kiện?</p>
      <DotLines n={3} />
      <p className="border-t border-stone-300 pt-2 text-[12px] italic text-stone-600">
        NOTE của sách: Chỉ chọn những cột bạn cần, và chú ý các dấu nháy đơn của bạn.
      </p>
    </HFBox>

    {/* ============ idx14–16 — OR ============ */}
    <HFH2 id="ch4-or">Tồn tại OR hay không tồn tại</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      <strong>Chính xác. Bạn cần OR.</strong> Từ nãy giờ bạn vẫn kết hợp các điều kiện trong mệnh đề WHERE bằng từ khóa{' '}
      <code className="font-mono text-[12.5px]">AND</code>, nghĩa là bạn chỉ muốn những hàng thỏa cả hai yêu cầu. Nếu thay vào đó bạn
      muốn tìm những hàng thỏa yêu cầu này <em>hoặc</em> yêu cầu kia, bạn có thể nối các câu điều kiện bằng từ khóa SQL{' '}
      <code className="font-mono text-[12.5px]">OR</code>.
    </p>
    <PersonScene
      pose="tablet"
      bubble={
        <>
          Em trai Ben vừa nhắn tin cho tôi. Nó muốn đưa cả nhà đi chơi tới Canada hoặc Mexico, và nó hỏi tôi có gợi ý nào cho nó
          không.
        </>
      }
    />
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Đây là cách Abby có thể tìm trong bảng locations của cô ấy những nơi ở Canada OR Mexico:
    </p>
    <div className="my-3 flex flex-wrap items-center gap-4">
      <CodeLine4
        big
        parts={[
          'SELECT city, country\nFROM locations\n',
          { hl: "WHERE country = 'Canada'" },
          '\n',
          { hl: 'OR' },
          '\n',
          { hl: "country = 'Mexico'" },
          ';',
        ]}
      />
      <div className="space-y-2">
        <Hand4 arrow="↗">Dùng từ khóa OR thay vì AND.</Hand4>
        <Hand4 arrow="←">Các hàng chỉ cần khớp một trong những điều kiện này.</Hand4>
      </div>
    </div>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Khi bạn dùng <code className="font-mono text-[12.5px]">OR</code>, các hàng chỉ cần thỏa một trong các câu điều kiện của bạn, nên
      gửi truy vấn này cho SQL sẽ trả về mọi thành phố ở <em className="font-bold">cả hai</em> nước quan tâm:
    </p>
    <div className="flex items-start gap-3">
      <Hand4 className="max-w-[30%] pt-10">→ Giờ ta dùng OR để nối hai điều kiện của mình lại.</Hand4>
      <Console4
        className="flex-1"
        lines={[
          { t: 'SELECT city, country FROM locations', kind: 'cmd' },
          { t: "    -> WHERE country = 'Canada' OR country = 'Mexico';" },
          { t: '+--------------+---------+' },
          { t: '| city         | country |' },
          { t: '+--------------+---------+' },
          { t: '| Cancun       | Mexico  |' },
          { t: "| St. John's   | Canada  |" },
          { t: '| Montreal     | Canada  |' },
          { t: '| Toronto      | Canada  |' },
          { t: '| Vancouver    | Canada  |' },
          { t: '| Quebec City  | Canada  |' },
          { t: '+--------------+---------+' },
          { t: '6 rows in set (0.00 sec)' },
        ]}
      />
      <BraceNote className="max-w-[30%] pt-16">
        Vì ta dùng OR, cột country chứa hoặc ‘Mexico’ hoặc ‘Canada’.
      </BraceNote>
    </div>

    {/* ============ idx17–19 — CODE MAGNETS ============ */}
    <HFBox
      kind="exercise"
      title="CODE MAGNETS — NAM CHÂM MÃ"
      solution={
        <>
          <p>
            Ôi không! Chúng tôi đã cẩn thận xếp sẵn mã SQL để truy vấn bảng locations lấy tên các thành phố hoặc cách dưới bốn giờ
            hoặc có thể đến bằng ô tô, nhưng toàn bộ nam châm rơi xuống sàn. Nhiệm vụ của bạn là ghép chúng lại để tái tạo câu
            lệnh.
          </p>
          <div className="space-y-2 rounded border border-stone-300 bg-stone-50 p-3">
            <div className="flex flex-wrap gap-2">
              <Magnet4>SELECT</Magnet4>
              <Magnet4 rotate={-2}>city</Magnet4>
              <Magnet4 rotate={1}>FROM locations</Magnet4>
            </div>
            <div className="flex flex-wrap gap-2">
              <Magnet4 rotate={-1}>WHERE</Magnet4>
            </div>
            <div className="flex flex-wrap gap-2">
              <Magnet4 rotate={1}>travel_hours</Magnet4>
              <Magnet4 rotate={-2}>&lt; 4</Magnet4>
            </div>
            <div className="flex flex-wrap gap-2">
              <Magnet4>OR</Magnet4>
            </div>
            <div className="flex flex-wrap gap-2">
              <Magnet4 rotate={-1}>travel_mode</Magnet4>
              <Magnet4 rotate={1}>= 'car'</Magnet4>
              <span className="self-center font-mono text-[12px] font-bold">;</span>
            </div>
          </div>
          <Hand4>Bạn chỉ cần một từ khóa WHERE cho truy vấn này.</Hand4>
          <Hand4>Nối hai câu này bằng OR để tìm các hàng thỏa một trong hai yêu cầu.</Hand4>
          <Hand4>Điều kiện này đúng khi cột travel_hours nhỏ hơn 4… và điều kiện kia đúng nếu cột travel_mode là ‘car’.</Hand4>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Ôi không! Chúng tôi đã cẩn thận xếp sẵn mã SQL để truy vấn bảng locations lấy tên các thành phố hoặc cách dưới bốn giờ đồng
        hồ hoặc có thể đến được bằng ô tô, nhưng toàn bộ nam châm đã rơi xuống sàn. Nhiệm vụ của bạn là ghép chúng lại với nhau để
        tái tạo câu lệnh. Cẩn thận nhé: vài mẩu nam châm thừa không cần dùng đã bị trộn lẫn vào. Thêm bao nhiêu dấu phẩy và dấu chấm
        phẩy tùy nghi.
      </p>
      <div className="relative my-4 min-h-[260px] rounded border border-dashed border-stone-400 bg-stone-50 p-4">
        <Hand4 className="absolute right-3 top-2 max-w-[45%]">↓ Hãy sắp xếp lại những mẩu nam châm này vào đây để truy vấn chạy được.</Hand4>
        <div className="grid max-w-[70%] grid-cols-2 gap-x-6 gap-y-4 pt-6">
          <Magnet4 rotate={-2}>WHERE</Magnet4>
          <Magnet4 rotate={3}>&gt;= 4</Magnet4>
          <Magnet4 rotate={-1}>travel_mode</Magnet4>
          <Magnet4 rotate={2}>AND</Magnet4>
          <Magnet4 rotate={-3}>travel_hours</Magnet4>
          <Magnet4 rotate={1}>WHERE</Magnet4>
          <Magnet4 rotate={-2}>&lt; 4</Magnet4>
          <Magnet4 rotate={2}>SELECT</Magnet4>
          <Magnet4 rotate={-1}>OR</Magnet4>
          <Magnet4 rotate={3}>country</Magnet4>
          <Magnet4 rotate={-3}>city</Magnet4>
          <Magnet4 rotate={1}>FROM locations</Magnet4>
          <Magnet4 rotate={-2}>&lt;&gt; 'USA'</Magnet4>
          <Magnet4 rotate={2}>= 'car'</Magnet4>
        </div>
      </div>
    </HFBox>

    {/* ============ idx20 — KHÔNG CÓ CÂU HỎI NGỐC #2 ============ */}
    <HFBox kind="dumb">
      <p>
        <strong>H:</strong> Thứ tự các câu điều kiện của tôi có quan trọng không?
      </p>
      <p>
        <strong>Đ:</strong> Không, thứ tự không quan trọng. Bạn nhận được cùng kết quả dù viết các điều kiện theo thứ tự nào. Ví dụ,
      </p>
      <SQLCode code={"WHERE travel_mode = 'car'\nOR travel_hours < 4"} />
      <p>cho bạn cùng các thành phố như trong bài tập Code Magnets. Thứ tự các điều kiện AND của bạn cũng không quan trọng.</p>
      <p>
        <strong>H:</strong> Nếu tôi dùng OR mà một hàng thỏa cả hai câu điều kiện thì sao?
      </p>
      <p>
        <strong>Đ:</strong> Khi đó hàng ấy vẫn xuất hiện trong kết quả, đúng một lần.
      </p>
      <p>
        <strong>H:</strong> Tôi có thể dùng OR với nhiều hơn hai điều kiện không?
      </p>
      <p>
        <strong>Đ:</strong> Được chứ. Giống như với AND, bạn có thể nối bao nhiêu câu tùy thích bằng OR. Khi đó chỉ cần một câu đúng
        là hàng xuất hiện trong kết quả.
      </p>
      <p>
        <strong>H:</strong> Giữa AND và OR thực sự có khác biệt không? Chẳng phải chúng làm được việc giống nhau sao?
      </p>
      <p>
        <strong>Đ:</strong> Có khác biệt. Dù cả hai từ khóa AND và OR đều xuất hiện trong mệnh đề WHERE, chức năng của chúng khác
        nhau. Mọi điều kiện nối bằng AND phải đúng để hàng được đưa vào kết quả. Ngược lại, với OR bạn chỉ cần một câu đúng. Nhưng
        đừng chỉ nghe chúng tôi nói, hãy nghe chính AND và OR trình bày thêm…
      </p>
    </HFBox>

    {/* ============ idx21–23 — FIRESIDE CHATS ============ */}
    <div className="my-4 rounded-lg border border-stone-400 bg-white p-5 shadow-2xs">
      <div className="mb-1 font-sans text-[11px] font-bold uppercase tracking-wider text-stone-500">FIRESIDE CHATS — TRÒ CHUYỆN BÊN LÒ SƯỞI</div>
      <HFH2 id="ch4-fireside">Chuyện tối nay: AND và OR so tài cao thấp</HFH2>
      <div className="mb-3 grid grid-cols-2 gap-4 border-b border-stone-300 pb-2 font-mono text-[13px] font-bold text-stone-900">
        <div>AND</div>
        <div>OR</div>
      </div>
      <div className="space-y-4">
        <FiresideRow
          left={
            <>
              Không thể tin nổi là tôi lại bị mời tham gia buổi Trò chuyện bên lò sưởi này. Giữa chúng ta làm gì có điểm nào để so
              sánh! Rõ ràng tôi là cách thượng đẳng hơn để nối các câu điều kiện. Tôi bảo đảm kết quả của bạn thỏa TẤT CẢ các yêu
              cầu cần thiết.
            </>
          }
        />
        <FiresideRow right={<>Trừ khi thứ bạn thật sự cần là tìm những hàng thỏa BẤT KỲ yêu cầu nào.</>} />
        <FiresideRow left={<>Trời đất, ngớ ngẩn thật. Ai mà lại cần làm thế chứ?</>} />
        <FiresideRow
          right={
            <>
              Thì này, anh bạn chậm tiêu, để tìm những món thuộc một trong vài nhóm chứ sao. Như các thành phố ở Canada, USA, hay
              Mexico… hoặc các nguyên liệu boost hỗ trợ “Protein” hay “Energy.” Trong những tình huống đó thì anh hoàn toàn vô dụng.
            </>
          }
        />
        <FiresideRow
          left={
            <>
              Ờ, tôi đoán vậy. Và tôi cũng chẳng thèm tham gia vào những trường hợp đặc biệt đó. Nhưng nếu ai đó có những món cực kỳ
              cụ thể trong đầu thì sao, chẳng hạn các nơi cần đi bằng máy bay, nằm trong nước Mỹ, AND có thời tiết “warm to cold”?
            </>
          }
        />
        <FiresideRow
          right={
            <>
              Ờ được, được rồi. Thu hẹp phạm vi là sở trường của anh. Nhưng tôi hữu ích hơn cho các yêu cầu rộng. Không chỉ nhóm văn
              bản mà cả con số. Ví dụ, các lựa chọn boost ít calo hoặc giá thấp.
            </>
          }
        />
        <FiresideRow left={<>Anh làm việc trên nhiều cột chứ?</>} />
        <FiresideRow right={<>Tất nhiên! Tôi đâu phải hạng chỉ có một tài vặt. Tôi cho là chúng ta quả có điểm chung đó.</>} />
        <FiresideRow
          left={<>Ừ, có lẽ buổi trò chuyện này cũng có ý nghĩa thật. Chúng ta giống nhau, nhưng đủ khác biệt để đem lại lợi ích đa dạng.</>}
        />
        <FiresideRow
          right={
            <>
              Chà… <code className="font-mono text-[12px]">WHERE sappy_score &gt;= 100 AND gone_soft = 'yes';</code>
            </>
          }
        />
      </div>
    </div>

    {/* ============ idx23b–24 — KHÁC BIỆT GIỮA AND VÀ OR ============ */}
    <HFH2 id="ch4-and-or-diff">Khác biệt giữa AND và OR</HFH2>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Vẫn cần thuyết phục thêm? Dưới đây là một trích đoạn của bảng boosts cùng các truy vấn minh họa mọi tổ hợp điều kiện có thể —
      định giá đúng hoặc sai — với AND và OR giữa chúng.
    </p>
    <DataTable name="selected_boosts" cols={BOOSTS_COLS} rows={SELECTED_BOOSTS_ROWS} />
    <div className="my-3 rounded-md border border-stone-300 bg-white p-4 shadow-2xs">
      <div className="mb-2 font-mono text-[12px] text-stone-500">SELECT category FROM selected_boosts</div>
      <div className="mb-1 text-right font-sans text-[12px] font-bold text-stone-800">Results</div>
      <CondRow
        cond="name = 'chia seeds'"
        op="AND"
        cond2="fat_g = 9"
        result="Healthy Fats"
        noteAbove={<>Đúng, hàng đầu tiên khớp. — Hàng đầu tiên cũng khớp cả vế này.</>}
      />
      <CondRow cond="name = 'chia seeds'" op="OR" cond2="fat_g = 9" result="Healthy Fats" />
      <CondRow
        cond="name = 'chia seeds'"
        op="AND"
        cond2="fat_g = 3"
        result={null}
        noteAbove={<>Chẳng có gì khớp điều kiện này.</>}
      />
      <CondRow cond="name = 'chia seeds'" op="OR" cond2="fat_g = 3" result="Healthy Fats" />
      <CondRow
        cond="name = 'coconut water'"
        op="AND"
        cond2="fat_g = 9"
        result={null}
        noteAbove={<>Ở đây cũng chẳng khớp gì.</>}
      />
      <CondRow cond="name = 'coconut water'" op="OR" cond2="fat_g = 9" result="Healthy Fats" />
      <CondRow cond="name = 'coconut water'" op="AND" cond2="fat_g = 3" result={null} />
      <CondRow cond="name = 'coconut water'" op="OR" cond2="fat_g = 3" result={null} />
      <FigCap n="4.2">Mọi tổ hợp đúng/sai của hai điều kiện khi nối bằng AND và OR.</FigCap>
    </div>

    {/* ============ idx25–26 — BE THE CONDITIONAL ============ */}
    <HFBox
      kind="exercise"
      title="BE THE CONDITIONAL — HÓA THÂN LÀM ĐIỀU KIỆN"
      solution={
        <>
          <div className="mb-1 font-mono text-[12px] text-stone-500">SELECT category FROM selected_boosts</div>
          <Hand4 className="mb-2">Ký hiệu này nghĩa là “không bằng”.</Hand4>
          <HandAnswer lines={["WHERE name = 'chia seeds' AND fat_g <> 2;"]} notePos="right" note={<>Healthy Fats</>} />
          <HandAnswer lines={["WHERE name = 'chia seeds' AND fat_g = 0;"]} notePos="right" note={<>No results</>} />
          <HandAnswer lines={["WHERE name = 'coconut water' AND fat_g >= 2;"]} notePos="right" note={<>No results</>} />
          <HandAnswer lines={["WHERE name = 'chia seeds' OR fat_g < 2;"]} notePos="right" note={<>Healthy Fats, Spices, NULL</>} />
          <HandAnswer lines={["WHERE name = 'chia seeds' OR fat_g = 5;"]} notePos="right" note={<>Healthy Fats</>} />
          <HandAnswer lines={["WHERE name = 'coconut water' OR fat_g = 0;"]} notePos="right" note={<>NULL</>} />
          <Hand4 className="text-center">Hai trong số các truy vấn trả về NULL trong kết quả.</Hand4>
        </>
      }
      showSolutions={showSolutions}
    >
      <div className="flex items-center gap-4">
        <InkPerson pose="lotus" height={150} />
        <p className="flex-1 font-serif text-[13.5px] font-bold leading-relaxed text-stone-800">
          Nhiệm vụ của bạn là hóa thân làm điều kiện và xác định xem bạn có đạt được sự bình an nội tâm cùng một kết quả từ bảng
          selected_boosts hay không. Để tích thêm karma, hãy ghi lại vì sao hai trong số các kết quả lại hơi khác biệt so với phần
          còn lại.
        </p>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-[1fr_auto]">
        <div className="font-mono text-[12px] text-stone-500">SELECT category FROM selected_boosts</div>
        <div className="font-sans text-[12.5px] font-bold text-stone-800">Bạn có nhận được kết quả không? Nếu có, là gì?</div>
      </div>
      <div className="mt-2 space-y-3">
        {[
          "WHERE name = 'chia seeds' AND fat_g <> 2;",
          "WHERE name = 'coconut water' AND fat_g >= 2;",
          "WHERE name = 'chia seeds' AND fat_g = 0;",
          "WHERE name = 'chia seeds' OR fat_g < 2;",
          "WHERE name = 'chia seeds' OR fat_g = 5;",
          "WHERE name = 'coconut water' OR fat_g = 0;",
        ].map((q) => (
          <div key={q} className="flex items-end justify-between gap-6">
            <div className="font-mono text-[12.5px] font-bold text-stone-900">{q}</div>
            <div className="w-40 border-b border-dotted border-stone-500" />
          </div>
        ))}
      </div>
    </HFBox>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Những giá trị <code className="font-mono text-[12.5px]">NULL</code> đó có thể gây rắc rối cho bạn trong các truy vấn tương lai
      khi bạn cần sắp xếp các hàng hoặc tìm thông tin cụ thể. Và hóa ra,{' '}
      <em className="font-bold">bạn không thể chọn trực tiếp một NULL bằng ký hiệu bằng</em>.
    </p>

    {/* ============ idx27–28 — IS NULL ============ */}
    <HFH2 id="ch4-is-null">Dùng IS NULL để tìm các giá trị NULL</HFH2>
    <PersonScene
      pose="hips"
      bubble={<>Ý bạn là sao, không thể trực tiếp tìm NULL bằng ký hiệu bằng?</>}
    />
    <DataTable name="boosts_info" cols={['name', 'category']} rows={[['chia seeds', 'Healthy Fats'], ['protein power', 'Protein'], ['turmeric', 'Spices'], ['honey', null]]} />
    <HFBox kind="note">
      <p>NULL của chúng ta đây rồi.</p>
    </HFBox>
    <HFH3>Bạn không thể chọn trực tiếp một giá trị NULL.</HFH3>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Hãy nhớ rằng <code className="font-mono text-[12.5px]">NULL</code> không bằng bất cứ thứ gì, kể cả chính{' '}
      <code className="font-mono text-[12.5px]">NULL</code>. NULL đại diện cho dữ liệu khuyết thiếu, hoàn toàn chưa biết. Nên không
      truy vấn nào sau đây hoạt động:
    </p>
    <div className="my-3 space-y-3 rounded-md border border-stone-300 bg-white p-4 shadow-2xs">
      <div className="flex items-center gap-4">
        <CodeLine4 parts={['SELECT name FROM boosts_info WHERE category = ', { hl: 'NULL' }, ';']} />
        <span className="text-[22px] font-bold text-stone-500">✗</span>
        <Hand4 className="max-w-[45%]">← Cách này không được. Không gì có thể bằng NULL. Đó là một giá trị không xác định.</Hand4>
      </div>
      <div className="flex items-center gap-4">
        <CodeLine4 parts={['SELECT name FROM boosts_info WHERE category = ', { hl: "''" }, ';']} />
        <span className="text-[22px] font-bold text-stone-500">✗</span>
        <Hand4 className="max-w-[45%]">← Cách này cũng không được vì NULL không giống như một chuỗi rỗng.</Hand4>
      </div>
      <div className="flex items-center gap-4">
        <CodeLine4 parts={['SELECT name FROM boosts_info WHERE category = ', { hl: "'NULL'" }, ';']} />
        <span className="text-[22px] font-bold text-stone-500">✗</span>
        <Hand4 className="max-w-[45%]">← Không nhé. Cố gắng tốt đấy nhưng NULL không phải một chuỗi văn bản.</Hand4>
      </div>
    </div>
    <HFH3>Nhưng bạn có thể chọn nó bằng các toán tử đặc biệt.</HFH3>
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      <code className="font-mono text-[12.5px]">NULL</code> <em className="font-bold">không bằng</em> bất cứ thứ gì, nhưng toán tử đặc
      biệt của SQL, <code className="font-mono text-[12.5px]">IS NULL</code>, có thể giúp bạn tìm các giá trị khuyết thiếu của mình.
    </p>
    <div className="my-3 flex flex-wrap items-center gap-4">
      <Hand4 className="max-w-[26%]">Cuối cùng! Truy vấn này trả về “honey”.</Hand4>
      <CodeLine4 big parts={['SELECT name FROM boosts_info\nWHERE\ncategory ', { hl: 'IS NULL' }, ';']} />
      <div className="max-w-[30%] space-y-1">
        <Hand4 arrow="←">Cách duy nhất để chọn trực tiếp một giá trị NULL là dùng IS NULL.</Hand4>
        <Hand4 arrow="↑">Những từ này không phải chuỗi văn bản, nên chúng không có dấu nháy.</Hand4>
      </div>
    </div>

    {/* ============ idx29 — IS NULL TRONG CONSOLE ============ */}
    <HFH2 id="ch4-is-null-console">IS NULL trong console của bạn</HFH2>
    <PersonScene
      pose="phone"
      side="left"
      bubble={
        <>
          Tôi vẫn cần chốt một nơi trong nước Mỹ mà tôi có thể bay tới. Nhưng nếu các giá trị NULL đang khiến tôi bỏ lỡ những điểm
          đến tiềm năng thì sao?
        </>
      }
    />
    <p className="font-serif text-[14px] leading-relaxed text-stone-800">
      Hãy giúp Abby bằng cách tìm các thành phố nước Mỹ có <code className="font-mono text-[12.5px]">NULL</code> ở cột{' '}
      <code className="font-mono text-[12.5px]">travel_mode</code>:
    </p>
    <div className="flex items-start gap-3">
      <Console4
        className="flex-1"
        lines={[
          { t: 'SELECT city, country, travel_mode FROM locations', kind: 'cmd' },
          { t: "    -> WHERE country = 'USA' AND travel_mode IS NULL;" },
          { t: '+-----------+---------+-------------+' },
          { t: '| city      | country | travel_mode |' },
          { t: '+-----------+---------+-------------+' },
          { t: '| New York  | USA     | NULL        |' },
          { t: '| Denver    | USA     | NULL        |' },
          { t: '+-----------+---------+-------------+' },
          { t: '2 rows in set (0.00 sec)' },
        ]}
      />
      <Hand4 className="max-w-[34%] pt-14">↑ IS NULL đây rồi, để tìm các giá trị NULL trong travel_mode.</Hand4>
    </div>
    <Hand4 className="text-center">
      ↑ Mọi kết quả đều có USA ở cột country và NULL ở cột travel_mode. Biết đâu Abby sẽ thích một chuyến bay tới Denver.
    </Hand4>
    <Anno className="text-center">— hết Phần 1, xem tiếp Phần 2: khoảng giá trị, BETWEEN, LIKE, IN và NOT —</Anno>
  </div>
);

export default SQLCh4P1;
