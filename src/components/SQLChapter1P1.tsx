import React from 'react';
import {
  Anno,
  Blank,
  CodeStrip,
  DataTable,
  DbCylinder,
  HandNote,
  HB,
  Speech,
  StepBadge,
} from './SQLFigures1B';
import { HFBox, HFH2, HFH3, FigCap } from './SQLBoxes';
import { SQLCode, SQLConsole } from './SQLFigures1';

/* ==========================================================================
   CHƯƠNG 1 — PHẦN 1 (trang sách 1 → ~48): từ mở đầu tới "Steps for
   creating a general SQL table". DỊCH ĐẦY ĐỦ, KHÔNG CẮT BỚT.
   ========================================================================== */

export const SQLCh1P1: React.FC<{ showSolutions?: boolean }> = ({ showSolutions = false }) => (
  <div className="font-serif text-[13.5px] leading-relaxed text-stone-800">
    {/* ================= MỞ ĐẦU (Hình 1-1) ================= */}
    <HFH2>Mở đầu: Đã đến lúc đưa trật tự vào dữ liệu của bạn</HFH2>
    <p>
      Ngày nay, gần như mọi khía cạnh của cuộc sống đều dính tới dữ liệu: các ứng dụng trên điện
      thoại, cách bảng tin mạng xã hội của bạn hiện ra, và cả những ghi chép tỉ mỉ về thói quen dùng
      chỉ nha khoa của bạn. Nhưng tất cả thông tin đó chỉ hữu ích khi được sắp xếp theo một cách có
      ý nghĩa, để bạn tìm được thứ mình muốn, vào đúng lúc mình muốn.
    </p>
    <p>
      Bạn cần một hệ thống giúp lưu trữ và tổ chức dữ liệu, và bạn cần nó ngay bây giờ. Các{' '}
      <b>bảng (table)</b> cho phép bạn thiết lập luật lệ và trật tự, nhào nặn những mẩu thông tin rời
      rạc thành tài sản giá trị, sẵn sàng để khai thác tìm hiểu sâu. Vậy nên hãy lật trang, bước vào
      trong, và sẵn sàng tận hưởng thế giới ngăn nắp của các cơ sở dữ liệu quan hệ.
    </p>

    {/* ================= DEFINING YOUR DATA ================= */}
    <HFH2>Định hình dữ liệu của bạn</HFH2>
    <Speech>
      Tôi yêu du lịch và mơ về những nơi xa xôi. Khi nảy ra ý tưởng cho chuyến phiêu lưu tiếp theo,
      tôi phải ghi vội lại — bất kể tôi đang ở đâu.
      <br />
      <br />
      Giờ tôi có kha khá ghi chú rồi, và tôi thực sự cần tổ chức lại tất cả những ghi chú mình đã
      viết…
    </Speech>
    <div className="my-3 flex flex-wrap items-start justify-center gap-4">
      <div className="font-sans text-[11px] italic text-stone-500">
        Abby,
        <br />
        New York City,
        <br />
        người mê du lịch
      </div>
      <HandNote
        spiral
        rotate={-1}
        lines={[
          'Paris, France',
          'Budget: $2,500',
          'Mild to cool weather (mát mẻ đến hơi lạnh)',
          '7-hour plane ride (bay 7 tiếng)',
          'Activities: Visit museums, Shopping',
          'Attractions: Eiffel Tower, Louvre Museum, Notre-Dame',
        ]}
      />
    </div>
    <Anno className="text-center">↑ Chỉ một trong số các ghi chú du lịch của Abby (Hình 1-2)</Anno>
    <p>
      Abby đã tích lũy được một bộ sưu tập khá lớn gồm sổ tay, mẩu giấy và các loại ghi chép khác. Bộ sưu
      tập bắt đầu trở nên quá tải. Nó lớn tới mức cô không thể tìm lại toàn bộ chi tiết cho các
      chuyến đi của mình nữa — thật đáng buồn, vì năm nay cô muốn thực hiện một chuyến đi lớn. Hãy
      giúp cô một tay để cô trở lại với những cuộc phiêu lưu!
    </p>

    {/* collage ghi chú — Hình 1-2 */}
    <div className="my-4 rounded-md border border-stone-300 bg-[#fbf7ee] p-3">
      <div className="mb-2 text-center font-sans text-[11px] italic text-stone-500">Một vài ghi chú của Abby</div>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['Vancouver, Canada', 'Sẵn sàng chi $2,500', 'Mát đến lạnh — mang áo len!', 'Bay 4 tiếng', 'Activities: Trượt tuyết, Leo núi', 'Attractions: Stanley Park, Whistler'],
            ['Marrakech, Morocco', 'Chắc bay 7 tiếng', 'Budget: $1,000', 'Trời nóng', 'Activities: Cưỡi lạc đà, Leo núi', 'Attractions: Jardin Majorelle, Kasbah Mosque'],
            ['Tokyo, Japan', 'Đủ cả bốn mùa', 'Bay 13 tiếng', 'Activities: Thăm đền, Ăn sushi', 'Attractions: Chợ cá Tsukiji, Shibuya Crossing', 'Ngân sách nên là $4,000.'],
            ['Rio de Janeiro, Brazil', 'Ấm, ẩm', 'Bay 9 tiếng', 'Thử gọi món bằng tiếng Bồ hoặc đi bộ đường dài', 'Attractions: Copacabana', 'Budget: $1,500'],
            ['Newport, USA', 'Khoảng $1,000', 'Trời mát', 'Đi tàu khoảng 3 tiếng', 'Activities: Đạp xe, Tham quan dinh thự', 'Attractions: The Breakers, Cliff Walk'],
            ['Philadelphia, USA', 'Nhớ xem một trận hockey và ăn cheesesteak', 'Nóng chờ xem Independence Hall, Liberty Bell', 'Budget: $1,000', 'Nóng đến lạnh', 'Đi tàu 1 tiếng'],
            ['Honolulu, USA', 'Budget: $3,000', 'Trời ấm', 'Bay 10 tiếng', 'Activities: Lướt sóng, Lặn ống thở', 'Attractions: Pearl Harbor, Bãi biển Waikiki'],
            ['Istanbul, Turkey', 'Budget: $2,500', 'Mát đến nóng', 'Activities: Leo núi đá, chèo ván', 'Attractions: Grand Bazaar, Blue Mosque', 'Bay 10 tiếng'],
            ['Miami, USA', 'Bay 1 tiếng', 'Attractions: Everglades National Park', 'Activities: Đi thuyền máy, Ăn đồ Cuba', 'Trời rất nóng', 'Budget: $1,000'],
            ['Sydney, Australia', 'Budget: $4,000', 'Trời ấm', 'Bay 20 tiếng', 'Activities: Khám phá hoang dã, Nhảy dù', 'Attractions: Opera House, Bondi Beach'],
            ['Boston, USA', 'Ấm đến lạnh', 'Budget: $2,000', 'Attractions: Freedom Trail, Fenway Park', 'Thăm di tích, Đi thuyền buồm', '4 tiếng đi xe'],
            ['Athens, Greece', 'Mát đến nóng', 'Bay 11 tiếng', 'Budget: $3,000', 'Có thể khám phá di tích hoặc nếm đồ Hy Lạp', 'Muốn xem Acropolis, Parthenon, Santorini'],
            ['New Orleans, USA', 'Budget: $2,000', 'Mát đến nóng', 'Đi xe 20 tiếng', 'Activities: Mardi Gras, Jazz', 'Attractions: French Quarter, Garden District'],
            ['Rome, Italy', 'Ngân sách $3,000', 'Nóng', '9 tiếng bay', 'Tour, Ăn uống', 'Colosseum, Trevi Fountain'],
            ['Chicago, USA', 'Budget: $1,600', 'Ấm đến lạnh', 'Bay 4 tiếng', 'Activities: Tour thuyền kiến trúc', 'Attractions: Willis Tower, Navy Pier'],
            ['Bangkok, Thailand', 'Muốn khám phá đền và ăn đồ đường phố', 'Đừng bỏ lỡ Grand Palace và Wat Pho', 'Budget: $2,000', 'Nóng, ẩm', 'Bay 20 tiếng'],
            ['Cancun, Mexico', 'Budget: $1,200', 'Ấm, ẩm', 'Bay 5 tiếng', 'Lặn ống thở', 'Chichen Itza, Xcaret Park'],
            ['Dubai, United Arab Emirates', 'Budget: $3,000', 'Nhớ đi safari sa mạc, mua sắm', 'Muốn xem Dubai Mall, Palm Jumeirah', 'Bay dài'],
            ['Prague, Czech Republic', 'Budget: $2,000', 'Trời sẽ lạnh', 'Chắc bay 8 tiếng', 'Activities: Nếm bia Séc, Walking tour', 'Attractions: Prague Castle, Charles Bridge'],
            ['London, UK', 'Budget: $3,000', 'Mát, mưa', 'Bay 7 tiếng', 'Activities: Walking tour, Xem bảo tàng', 'Attractions: Tháp London, Big Ben'],
            ['Barcelona, Spain', 'Budget: $2,500', 'Trời ấm', 'Bay 8 tiếng', 'Activities: Ăn tapas, thăm công viên', 'Attractions: La Sagrada Familia'],
            ['Cape Town, South Africa', 'Bay 14 tiếng', 'Budget: $1,000', 'Activities: Leo núi, thăm chim cánh cụt', 'Attractions: Kirstenbosch, V&A Waterfront', 'Mát đến ấm'],
          ] as string[][]
        ).map((n, i) => (
          <HandNote key={i} lines={n} rotate={i % 3 === 0 ? -1.5 : i % 3 === 1 ? 1 : 0} className="max-w-[190px] flex-1" />
        ))}
      </div>
    </div>
    <FigCap n="1-2" />

    <HFBox kind="brain" title="BRAIN POWER — Hình 1-3, 1-4">
      <p>Có cách nào tốt hơn để tổ chức chỗ thông tin này không?</p>
      <p>Bạn có ghi chú nào giống thế này mà cần một hệ thống tổ chức tốt hơn không?</p>
    </HFBox>

    <Speech className="max-w-xs">Ừ nhỉ, còn database thì sao? Chẳng phải đó chính là chủ đề cuốn sách này sao?</Speech>
    <FigCap n="1-5" />
    <p>
      Chuẩn luôn. Một <b>database</b> chính xác là thứ chúng ta cần. Database mang trật tự tới cho dữ
      liệu hỗn loạn. Nó là bản biểu diễn số của toàn bộ ghi chú và sổ sách của bạn. Khi tạo một
      database, bạn có thể cấu trúc thông tin theo một định dạng gọn gàng và logic. Và một khi dữ
      liệu đã được tổ chức, bạn có thể dễ dàng truy cập nội dung database bất cứ khi nào cần!
    </p>
    <p>
      Nhưng trước khi tạo database cho thông tin du lịch của Abby, bạn cần hình dung rõ hơn mình
      muốn lưu những loại dữ liệu nào và một vài cách phân loại chúng.
    </p>

    {/* ============ SHARPEN YOUR PENCIL #1 ============ */}
    <HFBox
      kind="pencil"
      title="SHARPEN YOUR PENCIL — Hình 1-6"
      solution={
        <>
          <p className="font-bold">Nhãn cho từng danh mục (Hình 1-8):</p>
          <ol className="list-decimal space-y-0.5 pl-5">
            <li>City</li>
            <li>Country</li>
            <li>Budget</li>
            <li>Weather</li>
            <li>Travel Mode</li>
            <li>Travel Hours</li>
            <li>Activities</li>
            <li>Attractions</li>
          </ol>
          <p>
            <i>Chú thích của sách:</i> “Chúng tôi tách city và country ra riêng. Điều này giúp dữ
            liệu dễ sắp xếp hoặc lọc hơn về sau.” — “Abby đã tự đặt tên danh mục cho một số thông
            tin: ‘Budget’, ‘Activities’ và ‘Attractions’.” — “Chúng ta cần danh mục ‘Travel Mode’
            vì các nơi có thể đến bằng máy bay, tàu hỏa hoặc ô tô.”
          </p>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Dưới đây là một vài ghi chú của Abby. Các mục này có những loại thông tin nào chung với nhau?
        Hãy đặt cho mỗi danh mục thông tin một nhãn mô tả và viết các nhãn đó vào chỗ trống bên
        dưới. Chúng tôi đã điền sẵn vài nhãn để bạn bắt đầu.
      </p>
      <div className="flex flex-wrap gap-2">
        <HandNote spiral lines={['Tokyo, Japan', 'Đủ cả bốn mùa', 'Bay 13 tiếng', 'Activities: Thăm đền, Ăn sushi', 'Attractions: Chợ cá Tsukiji, Shibuya Crossing', 'Ngân sách nên là $4,000.']} />
        <HandNote rotate={2} lines={['Istanbul, Turkey', 'Budget: $2,500', 'Mát đến nóng', 'Activities: Leo núi đá, chèo ván', 'Attractions: Grand Bazaar, Blue Mosque', 'Bay 10 tiếng']} />
        <HandNote rotate={-2} lines={['Barcelona, Spain', 'Budget: $2,500', 'Trời ấm', 'Bay 8 tiếng', 'Activities: Ăn tapas, thăm công viên', 'Attractions: La Sagrada Familia']} />
        <HandNote spiral rotate={1} lines={['Boston, USA', 'Ấm đến lạnh', 'Budget: $2,000', 'Attractions: Freedom Trail, Fenway Park', 'Activities: Thăm di tích, Đi thuyền buồm', '4 tiếng đi xe']} />
      </div>
      <div className="mx-auto my-2 w-fit space-y-1 font-sans text-[12px] text-stone-800">
        <Blank w="w-56" />
        <br />
        <Blank w="w-56" />
        <br />
        <span className="font-bold">Budget</span> <Blank w="w-40" />
        <br />
        <span className="font-bold">Weather</span> <Blank w="w-40" />
        <br />
        <Blank w="w-56" />
        <br />
        <Blank w="w-56" />
        <br />
        <Blank w="w-56" />
        <br />
        <Blank w="w-56" />
      </div>
      <Anno arrow="↑">“Budget” nối với dòng ngân sách của cả bốn ghi chú.</Anno>
    </HFBox>

    {/* ============ CATEGORIES ============ */}
    <HFH2>Hãy nghĩ về dữ liệu của bạn theo các danh mục</HFH2>
    <p>
      Hãy nhìn dữ liệu du lịch của Abby theo một cách mới. Tưởng tượng cắt một trang sổ tay của cô
      ấy ra, rồi trải các mảnh theo chiều ngang như thế này:
    </p>
    <div className="my-3 flex flex-wrap items-center justify-center gap-1">
      {['Boston', 'USA', '$2,000', 'Warm to cold', 'Car', '4', 'Visit historic sites, Sailing', 'Freedom Trail, Fenway Park'].map((t, i) => (
        <span key={i} className="border border-stone-400 bg-white px-2 py-1 font-sans text-[11px] text-stone-800 shadow-sm" style={{ transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
          {t}
        </span>
      ))}
    </div>
    <FigCap n="1-10" />
    <p>Bây giờ lấy các nhãn bạn vừa đặt cho từng danh mục, và đặt chúng lên phía trên các mẩu thông tin tương ứng như thế này:</p>
    <div className="my-3 space-y-1">
      <div className="flex flex-wrap items-center justify-center gap-1">
        {['City', 'Country', 'Budget', 'Weather', 'Travel Mode', 'Travel Hours', 'Activities', 'Attractions'].map((t, i) => (
          <span key={i} className="border border-stone-400 bg-white px-2 py-1 font-sans text-[11px] font-bold text-stone-800 shadow-sm" style={{ transform: `rotate(${i % 2 ? -1 : 1}deg)` }}>
            {t}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {['Boston', 'USA', '$2,000', 'Warm to cold', 'Car', '4', 'Visit historic sites, Sailing', 'Freedom Trail, Fenway Park'].map((t, i) => (
          <span key={i} className="border border-stone-400 bg-white px-2 py-1 font-sans text-[11px] text-stone-800 shadow-sm" style={{ transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
    <FigCap n="1-11" />

    <HFH2>Dựng một bảng thông tin</HFH2>
    <p>
      Bạn có thể lặp lại đúng quy trình này cho từng ghi chú du lịch của Abby, và cuối cùng bạn sẽ
      có một <b>bảng (table)</b> thông tin với các <b>cột (column)</b> và các <b>hàng (row)</b>. Dưới
      đây là một vài bản ghi trong một chiếc bảng xinh xắn:
    </p>
    <DataTable
      cols={['city', 'country', 'budget', 'weather', 'travel_mode', 'travel_hours', 'activities', 'attractions']}
      rows={[
        ['Boston', 'USA', '$2,000', 'warm to cold', 'car', '4', 'Visit historic sites, Sailing', 'Freedom Trail, Fenway Park'],
        ['Rome', 'Italy', '$3,000', 'mild to hot', 'plane', '9', 'Historical tour, Eat food', 'Colosseum, Trevi Fountain'],
        ['Bangkok', 'Thailand', '$2,000', 'hot and humid', 'plane', '20', 'Explore temples, Eat street food', 'Grand Palace, Wat Pho'],
        ['Newport', 'USA', '$1,000', 'cool', 'train', '3', 'Biking, Tour mansions', 'The Breakers, Cliff Walk'],
      ]}
    />
    <Anno arrow="↘">Cột country — giữa các từ có dấu gạch nối; ta sẽ nói kỹ hơn sớm thôi.</Anno>
    <Anno arrow="↗">Bạn chắc đã thấy dữ liệu kiểu này trong Excel, nhưng chính xác thì cột và hàng chứa gì?</Anno>
    <Anno className="text-center">↖ Toàn bộ thông tin về Newport lấp đầy một hàng.</Anno>
    <FigCap n="1-12" />

    {/* ============ WHAT IS SQL ============ */}
    <HFH2>SQL là gì?</HFH2>
    <p>
      Bạn đang học được những điều tuyệt vời về cách tổ chức thông tin từ nhiều tài liệu thành các
      danh mục dữ liệu và sắp xếp chúng vào một bảng dạng lưới. Có thể bạn đã làm việc với dữ liệu
      như vậy trong các phần mềm bảng tính như Excel hay Google Sheets. Trong cuốn sách này, chúng
      ta sẽ dùng SQL để tạo bảng cũng như tìm lại thông tin đã đặt vào đó. Vậy SQL là gì?
    </p>
    <Speech className="max-w-xs">Khá chắc là SQL nằm đâu đó trong này…</Speech>
    <FigCap n="1-13">máy tính để bàn đang tìm SQL</FigCap>
    <p>
      SQL là một ngôn ngữ lập trình để lưu trữ và truy xuất dữ liệu dạng bảng (tabular); và “dạng
      bảng” chỉ đơn giản nghĩa là thông tin bạn có thể viết vào một bảng gồm các hàng và các cột.
      Dù ra đời từ những năm 1970, SQL vẫn rất phổ biến trong môi trường làm việc ngày nay.
    </p>
    <p>
      Bạn có thể đọc “SQL” bằng cách đánh vần từng chữ cái “S-Q-L”, hoặc đọc nghe như từ “sequel”.
      Người ta thường nói nó viết tắt của <b>Structured Query Language</b>, dù câu chuyện nguồn gốc
      của nó hơi khác chút ít.
    </p>
    <HFBox kind="watchit" title="WATCH IT! — Hình 1-14, 1-15">
      <p className="font-bold">Bạn sẽ cần SQL.</p>
      <p>
        Bạn có thể lập trình SQL qua nhiều nền tảng và công cụ khác nhau. Hãy nhớ đọc phần giới
        thiệu của cuốn sách và xem Phụ lục II (Appendix II) để cài một ứng dụng làm việc với SQL
        trên máy tính của bạn.
      </p>
    </HFBox>

    {/* ============ ANATOMY ============ */}
    <HFH2>Giải phẫu một chiếc bảng</HFH2>
    <p>
      Trong SQL, dữ liệu được tổ chức thành các <b>bảng (table)</b>. Mỗi bảng chứa các danh mục
      thông tin gọi là <b>cột (column)</b> và các <b>hàng (row)</b> bản ghi riêng lẻ.
    </p>
    <DataTable
      cols={['column1', 'column2', 'column3']}
      rows={[
        ['row1_data', 'row1_data', 'row1_data'],
        ['row2_data', 'row2_data', 'row2_data'],
        ['row3_data', 'row3_data', 'row3_data'],
        ['row4_data', 'row4_data', 'row4_data'],
      ]}
      className="max-w-md"
    />
    <Anno arrow="↘">Mỗi cột sẽ có một kiểu dữ liệu, như văn bản hoặc số.</Anno>
    <Anno arrow="↗">Thông thường, bảng của bạn sẽ có rất, rất nhiều hàng.</Anno>
    <FigCap n="1-16" />
    <HFH3>Mỗi column đại diện cho một danh mục thông tin.</HFH3>
    <p>
      Nhớ các danh mục bạn đã nghĩ ra cho ghi chú du lịch của Abby chứ? Mỗi danh mục trở thành một{' '}
      <b>cột</b> trong bảng của bạn. Ví dụ, trong cột về phương tiện di chuyển, bạn có thể thấy các
      giá trị: plane, train, car. Đôi khi bạn sẽ gặp từ <b>field</b> thay cho column — chúng cùng
      nghĩa.
    </p>
    <div className="my-3 flex flex-wrap justify-center gap-4">
      {['column1', 'column2', 'column3'].map((c, i) => (
        <div key={i} className="w-32">
          <div className="border border-stone-500 bg-stone-200 px-2 py-1 text-center font-sans text-[12px] font-bold">{c}</div>
          {['row1_data', 'row2_data', 'row3_data', 'row4_data'].map((r, j) => (
            <div key={j} className="border border-t-0 border-stone-500 px-2 py-1 text-center font-sans text-[11px]">
              {r}
            </div>
          ))}
        </div>
      ))}
    </div>
    <Anno arrow="↘">Cột này có thể chứa dữ liệu “Travel Mode”.</Anno>
    <FigCap n="1-17" />
    <HFH3>Mỗi row đại diện cho một bản ghi riêng lẻ.</HFH3>
    <p>
      Một <b>hàng</b> của bảng chứa toàn bộ thông tin về một đối tượng riêng lẻ. Trong bảng của
      Abby, mỗi hàng sẽ là toàn bộ dữ liệu về một thành phố cô muốn đến. Đây là ví dụ về dữ liệu có
      thể nằm trong một hàng: Sydney, Australia, $4,000, warm, plane. Và một hàng thường được gọi
      là một <b>record</b>.
    </p>
    <div className="my-3 mx-auto w-fit space-y-1.5">
      <div className="flex gap-1.5">
        {['column1', 'column2', 'column3'].map((c) => (
          <div key={c} className="w-28 border border-stone-500 bg-stone-200 px-2 py-1 text-center font-sans text-[12px] font-bold">
            {c}
          </div>
        ))}
      </div>
      {[1, 2, 3, 4].map((r) => (
        <div key={r} className="flex gap-1.5">
          {[1, 2, 3].map((c) => (
            <div key={c} className="w-28 border border-stone-500 bg-white px-2 py-1 text-center font-sans text-[11px]">
              row{r}_data
            </div>
          ))}
        </div>
      ))}
    </div>
    <Anno arrow="↗">Hàng này có thể là thông tin về Sydney, Australia.</Anno>
    <FigCap n="1-18" />

    {/* ============ TRAVEL TABLE ============ */}
    <HFH2>Một bảng dữ liệu du lịch</HFH2>
    <p>Như bạn chắc đã đoán, chúng ta sẽ tổ chức ghi chú du lịch của Abby vào một bảng.</p>
    <p>
      Mỗi <b>cột</b> của bảng đó sẽ chứa chi tiết về một khía cạnh cụ thể trong kế hoạch của cô,
      chẳng hạn ngân sách dự kiến cho từng địa điểm hay những điểm tham quan cô định xem ở mỗi điểm
      dừng.
    </p>
    <p>
      Mỗi <b>hàng</b> sẽ cung cấp toàn bộ thông tin gắn với một thành phố duy nhất mà Abby muốn
      đến. Ví dụ, mọi chi tiết du lịch về Boston trải khắp hàng trên cùng của đoạn bảng này:
    </p>
    <DataTable
      name="locations"
      cols={['city', 'country', 'budget', 'weather', 'travel_mode', 'travel_hours', 'activities', 'attractions']}
      rows={[
        ['Boston', 'USA', '$2,000', 'warm to cold', 'car', '4', 'Visit historic sites, Sailing', 'Freedom Trail, Fenway Park'],
        ['Rome', 'Italy', '$3,000', 'mild to hot', 'plane', '9', 'Historical tour, Eat food', 'Colosseum, Trevi Fountain'],
        ['Bangkok', 'Thailand', '$2,000', 'hot and humid', 'plane', '20', 'Explore temples, Eat street food', 'Grand Palace, Wat Pho'],
        ['Newport', 'USA', '$1,000', 'cool', 'train', '3', 'Biking, Tour mansions', 'The Breakers, Cliff Walk'],
      ]}
    />
    <Anno arrow="↓">Giờ bạn đã biết các danh mục trong ghi chú của Abby được gọi là column…</Anno>
    <Anno arrow="↓">…và rằng dữ liệu của từng mục riêng lẻ có thể đặt vào một hàng duy nhất gọi là record.</Anno>
    <Anno arrow="↘">Mỗi bảng bạn tạo cũng sẽ có một tên nói lên bảng chứa gì.</Anno>
    <FigCap n="1-19" />
    <p>
      Chưa vội đâu. Trước tiên chúng ta cần nói về database. Bạn đã biết tất cả về bảng, cột và
      hàng, nhưng mỗi bảng phải thuộc về một database. Sau một bài tập nhanh, hãy cùng nói về chúng
      trước khi đi xa hơn.
    </p>

    {/* ============ BE THE TABLE ============ */}
    <HFBox
      kind="exercise"
      title="BE the table — Hình 1-20 → 1-23"
      solution={
        <>
          <p className="font-bold">BE the table Solution (Hình 1-24, 1-25):</p>
          <p>
            Nhiệm vụ của bạn là điền phần còn lại của bảng bằng thông tin mua cà phê và đặt tên mô
            tả cho bảng cùng các cột.
          </p>
          <DataTable
            name="coffee_purchases"
            cols={['shop', 'drink', 'price', 'date', 'time']}
            rows={[
              ['Starbuzz Coffee', 'latte', '$4.50', 'October 30th', '8:17 am'],
              ['Perk Place', 'decaf cappuccino', '$3.00', 'December 2nd', '2:32 pm'],
              ['Starbuzz Coffee', 'mocha', '$4.25', 'November 13th', '9:41 am'],
              ['Little Italy Café', 'double espresso', '$3.25', 'November 8th', '10:24 am'],
            ]}
          />
          <p>
            <i>Chú thích:</i> “Bạn sẽ muốn một tên bảng nói rõ bảng chứa thông tin gì.” — “Đừng lo
            nếu tên cột của bạn không khớp chính xác với chúng tôi.” — “Chúng tôi giữ lại dấu đô
            la; bạn có thể đã bỏ chúng.”
          </p>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Bên dưới là vài ghi chú về các lần mua cà phê và một chiếc bảng. Nhiệm vụ của bạn là làm
        chiếc bảng mới hình thành một nửa: điền mọi phần còn thiếu. Sau khi hoàn thành, lật trang để
        xem bạn đã “hòa làm một” với bảng chưa.
      </p>
      <div className="flex flex-wrap gap-2">
        <HandNote rotate={-2} lines={['Starbuzz Coffee', 'latte', '$4.50', 'October 30th', '8:17 am']} />
        <HandNote rotate={2} lines={['Perk Place', 'December 2nd', '2:32 pm', 'decaf cappuccino', '$3.00']} />
        <HandNote rotate={-1} lines={['Starbuzz Coffee', '$4.25', 'mocha', '9:41 am', 'November 13th']} />
        <HandNote rotate={1} lines={['double espresso', '$3.25', 'November 8th', '10:24 am', 'Little Italy Café']} />
      </div>
      <Anno arrow="↓">Đặt nhãn danh mục mô tả cho mỗi cột và đặt tên cho bảng của bạn.</Anno>
      <DataTable
        cols={['shop', '', '', '', '']}
        rows={[
          [null, 'latte', null, null, null],
          ['Perk Place', null, null, 'December 2nd', null],
          [null, null, null, null, null],
          [null, null, null, null, '10:24 am'],
        ]}
        emptyStyle="blank"
      />
    </HFBox>

    {/* ============ WHAT'S A DATABASE ============ */}
    <HFH2>Database là gì?</HFH2>
    <p>
      Tới đây bạn đã học về các bảng dữ liệu. Mỗi cột bảng chứa một danh mục thông tin, và mỗi hàng
      bảng chứa thông tin của một bản ghi riêng lẻ. Nhưng bạn cũng cần một vật chứa cho chính chiếc
      bảng, và đó là lúc <b>database</b> xuất hiện.
    </p>
    <div className="my-3 flex justify-center">
      <div className="h-40 w-32 rounded-[50%_50%_50%_50%/12%_12%_12%_12%] border-2 border-stone-600 bg-gradient-to-b from-stone-100 to-stone-300 shadow-md" />
    </div>
    <Anno arrow="←">Database thường được vẽ bằng hình trụ trong sơ đồ. Nên khi thấy một hình trụ thế này, hãy nghĩ tới database.</Anno>
    <FigCap n="1-26" />
    <div className="my-3 bg-stone-200 px-4 py-3 font-sans text-[14px] font-bold text-stone-900 shadow-sm">
      Một database là vật chứa giữ các bảng và những cấu trúc SQL khác liên quan tới các bảng đó.
    </div>
    <Anno arrow="↑">Bạn chưa biết về các cấu trúc khác này, nhưng chúng ta sẽ quay lại với chúng.</Anno>
    <FigCap n="1-27" />
    <p>
      Tới giờ chúng ta mới nói về các bảng đơn lẻ — như bảng du lịch của Abby — nhưng phần lớn thời
      gian bạn sẽ có nhiều bảng thông tin liên quan nhau. Một database có thể giữ tất cả các bảng
      đó ở một nơi để bạn theo dõi chúng và dễ dàng liên kết chúng với nhau.
    </p>
    <FigCap n="1-28" />
    <HFBox kind="note">
      <p>
        Làm như vậy chứa RẤT nhiều sức mạnh, nhưng chúng ta sẽ nói thêm về điều đó sau này.
      </p>
    </HFBox>
    <HFH3>Các database chứa thông tin liên quan</HFH3>
    <p>
      Mọi bảng trong một database nên liên quan và kết nối với nhau theo cách nào đó. Ví dụ, các
      lần mua cà phê bạn vừa làm việc có thể thuộc về một database chứa thông tin về những nơi bạn
      thích mua sắm:
    </p>
    <DbCylinder name="my_shops">
      <DataTable
        name="coffee_purchases"
        cols={['shop', 'drink', 'price', 'date', 'time']}
        rows={[
          ['Starbuzz Coffee', 'latte', '$4.50', 'October 30th', '8:17 am'],
          ['Perk Place', 'decaf cappuccino', '$3.00', 'December 2nd', '2:32 pm'],
          ['Starbuzz Coffee', 'mocha', '$4.25', 'November 13th', '9:41 am'],
          ['Little Italy Café', 'double espresso', '$3.25', 'November 8th', '10:24 am'],
        ]}
      />
      <DataTable
        name="gift_ideas"
        cols={['person', 'item', 'price', 'shop']}
        rows={[
          ['Aunt Carol', 'blue sweater', '$35', 'Anytime Gifts'],
          ['Ronnie', 'disco record', '$25', 'Bluebird'],
          ['Ela', 'gardening gloves', '$20', 'Garden Supply'],
          ['Grandma', 'flamingo brooch', '$49', "Alice's Attic"],
          ['Megan', 'candlesticks', '$39', "Alice's Attic"],
        ]}
      />
      <DataTable
        name="shop_reviews"
        cols={['shop', 'rating', 'comments']}
        rows={[
          ["Alice's Attic", '5', 'great vintage finds'],
          ['Perk Place', '3.5', 'cheap coffee, but too bitter'],
          ['Little Italy Café', '5', 'delicious coffee and dessert'],
          ['Bluebird', '4', 'nice record shop, but expensive'],
          ['Anytime Gifts', '1.5', 'overpriced and poor selection'],
          ['Starbuzz Coffee', '4', 'solid choice for quick coffee'],
          ['Garden Supply', '3.5', 'good lawn supplies'],
        ]}
      />
    </DbCylinder>
    <Anno arrow="↘">Đây là một database có ba bảng bên trong. Database tên là “my_shops”.</Anno>
    <Anno arrow="↘">Tên database và tên bảng thường không viết hoa.</Anno>
    <Anno arrow="↗">Bảng chứa đánh giá về các cửa hàng khác nhau.</Anno>
    <Anno arrow="↑">Bảng chứa ý tưởng quà tặng và các cửa hàng nơi có thể mua những món đó.</Anno>
    <FigCap n="1-29" />

    <HFBox kind="brain" title="BRAIN POWER — Hình 1-30">
      <p>Bạn có nghĩ ra database nào mình tiếp xúc hằng ngày không?</p>
      <p>Bạn nghĩ chúng chứa những bảng nào? Và những bảng đó có các cột gì?</p>
    </HFBox>

    {/* ============ SYP #2 ============ */}
    <HFBox
      kind="pencil"
      title="SHARPEN YOUR PENCIL — Hình 1-31"
      solution={
        <>
          <p className="font-bold">Lời giải (Hình 1-33):</p>
          <ul className="list-disc space-y-1 pl-5 font-mono text-[12px]">
            <li>library_db → books: ISBN, title, author, genre</li>
            <li>library_db → members: first_name, last_name, member_id, email, address</li>
            <li>bank_db → customers: first_name, last_name, address, account_number, ssn</li>
            <li>bank_db → transactions: transaction_id, date, time, amount, account_number</li>
            <li>ecommerce_db → products: product_id, name, price, description</li>
            <li>ecommerce_db → orders: order_id, date, time, customer_id</li>
          </ul>
          <p>
            <i>Chú thích:</i> “Đừng lo nếu đáp án tên cột của bạn không khớp chính xác với chúng
            tôi.” — “Tên người thường được tách thành nhiều cột để hỗ trợ sắp xếp.” — “Bảng SQL
            thường gồm các số ID để định danh duy nhất từng phần tử.” — “Có thể bạn cũng nghĩ tới
            một bảng cho thông tin khách hàng.”
          </p>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Hãy xem các database và bảng dưới đây. Nghĩ về các danh mục thông tin bạn có thể tìm thấy
        trong mỗi bảng. Hãy đề xuất các cột khả dĩ cho từng bảng. Với database cuối cùng, hãy đề
        xuất cả hai bảng có thể có. Chúng tôi đã làm bảng đầu tiên để bạn khởi động.
      </p>
      <div className="space-y-3">
        <DbCylinder name="library_db">
          <div className="font-mono text-[11.5px]">books · members</div>
        </DbCylinder>
        <div className="space-y-1 font-mono text-[12px]">
          <div>
            books <Blank filled="ISBN, title, author, genre" w="w-72" />
          </div>
          <div>
            members <Blank w="w-72" />
          </div>
        </div>
        <DbCylinder name="bank_db">
          <div className="font-mono text-[11.5px]">customers · transactions</div>
        </DbCylinder>
        <div className="space-y-1 font-mono text-[12px]">
          <div>
            customers <Blank w="w-72" />
          </div>
          <div>
            transactions <Blank w="w-72" />
          </div>
        </div>
        <DbCylinder name="ecommerce_db">
          <div className="font-mono text-[11.5px]">(hai bảng chờ bạn đặt tên)</div>
        </DbCylinder>
        <div className="space-y-1 font-mono text-[12px]">
          <div>
            <Blank w="w-72" />
          </div>
          <div>
            <Blank w="w-72" />
          </div>
        </div>
      </div>
      <Anno arrow="↘">“db” là cách viết tắt phổ biến của database.</Anno>
      <Anno arrow="↑">Một doanh nghiệp eCommerce sẽ cần những bảng nào?</Anno>
    </HFBox>

    {/* ============ RELATIONAL ============ */}
    <HFH2>Đúng vậy, chúng ta sẵn sàng rồi!</HFH2>
    <p>Abby đã kiên nhẫn đủ lâu, và cuối cùng đã đến lúc biến ghi chú du lịch của cô thành một cơ sở dữ liệu quan hệ.</p>
    <p>
      Một cơ sở dữ liệu quan hệ (relational database) gồm thông tin ở định dạng bảng. Điều đó chỉ
      có nghĩa dữ liệu sẽ được lưu trong các bảng có hàng và cột, giống hệt những bảng chúng ta vừa
      nói tới.
    </p>
    <FigCap n="1-34, 1-35" />
    <p>
      Bạn sắp tạo một database rồi tạo một bảng để lưu các mục du lịch của Abby. Nhưng trước tiên,
      hãy bảo đảm bạn đã cài phần mềm cần thiết.
    </p>
    <HFBox kind="watchit" title="WATCH IT! — Hình 1-36">
      <p className="font-bold">Nếu bạn không dùng MySQL, kết quả có thể khác đôi chút.</p>
      <p>
        Chúng ta dùng MySQL để làm việc với các database. Nếu bạn dùng một hệ quản trị cơ sở dữ
        liệu (DBMS) khác, các lệnh trong sách này có thể trông hơi khác trên máy của bạn. Xem Phụ
        lục II để biết hướng dẫn cài MySQL lên máy chủ của bạn.
      </p>
    </HFBox>

    {/* ============ TAKE COMMAND ============ */}
    <HFH2>Cầm lệnh lên nào!</HFH2>
    <p>
      Đã đến lúc lập trình. Như bạn chắc đã nhận ra, cuốn sách này nói về SQL — một ngôn ngữ lập
      trình để điều khiển và truy vấn dữ liệu dạng bảng. Nhưng bạn sẽ cần một công cụ hệ quản trị
      cơ sở dữ liệu quan hệ (RDBMS) để dùng SQL. Chúng ta dùng MySQL làm RDBMS trong sách này,
      nhưng bạn hoàn toàn có thể dùng hệ khác nếu thích.
    </p>
    <div className="my-3 flex flex-wrap items-center justify-center gap-6 font-sans text-[12px] font-bold text-stone-800">
      <div className="text-center">
        <div className="mx-auto mb-1 w-fit rounded-md border-2 border-stone-700 bg-white px-4 py-3 text-[20px]">💬</div>
        SQL là một ngôn ngữ.
      </div>
      <div className="text-center">
        <div className="mx-auto mb-1 w-fit rounded-md border-2 border-stone-700 bg-white px-4 py-3 text-[20px]">📖</div>
        RDBMS là công cụ dùng ngôn ngữ SQL.
      </div>
    </div>
    <Anno arrow="↘">Hãy tưởng tượng SQL như tiếng Pháp…</Anno>
    <Anno arrow="↘">…và MySQL như cuốn sách Les Misérables viết bằng tiếng Pháp.</Anno>
    <Anno arrow="↑">Cảm ơn người dùng Reddit Eleventhousand vì nền tảng của phép so sánh tuyệt vời này!</Anno>
    <FigCap n="1-37" />
    <p>
      Khởi động RDBMS của bạn và mở một cửa sổ dòng lệnh hoặc một môi trường đồ họa nơi bạn có thể
      dùng SQL để giao tiếp với RDBMS. Đây là cửa sổ terminal của chúng tôi sau khi khởi động
      MySQL:
    </p>
    <SQLConsole
      lines={[
        { t: 'Welcome to the MySQL monitor.  Commands end with ; or \\g.' },
        { t: 'Your MySQL connection id is 1' },
        { t: 'Server version: 8.1.0 MySQL Community Server - GPL' },
        { t: '' },
        { t: 'Copyright (c) 2000, 2023, Oracle and/or its affiliates.' },
        { t: '' },
        { t: 'Oracle is a registered trademark of Oracle Corporation and/or its' },
        { t: 'affiliates. Other names may be trademarks of their respective owners.' },
        { t: '' },
        { t: "Type 'help;' or '\\h' for help. Type '\\c' to clear the current input" },
        { t: 'statement.' },
        { t: '' },
        { t: '', kind: 'cmd' },
      ]}
    />
    <Anno arrow="↑">Phần ngoặc nhọn này là dấu nhắc lệnh (command prompt). Bạn sẽ gõ lệnh ngay sau nó.</Anno>
    <FigCap n="1-38" />

    {/* ============ FIRST COMMANDS ============ */}
    <HFH2>Những lệnh SQL đầu tiên của bạn</HFH2>
    <p>
      Hãy đưa thông tin du lịch của Abby vào SQL. Trước tiên bạn cần bắt đầu với một database sẽ
      chứa tất cả các bảng của bạn.
    </p>
    <p>
      <StepBadge n={1} />
      Gõ dòng mã sau để tạo một database tên là <span className="font-mono font-bold">travel_db</span>, rồi nhấn enter để thực thi lệnh.
    </p>
    <HFBox kind="note">
      <p>Dấu cách không được phép xuất hiện trong tên database hoặc tên bảng SQL, nên bạn có thể dùng dấu gạch dưới thay thế.</p>
    </HFBox>
    <CodeStrip>CREATE DATABASE travel_db;</CodeStrip>
    <Anno arrow="↑">CREATE DATABASE là lệnh.</Anno>
    <Anno arrow="↑">travel_db là tên của database.</Anno>
    <Anno arrow="↓">Lệnh của bạn phải kết thúc bằng dấu chấm phẩy.</Anno>
    <SQLConsole
      lines={[
        { t: 'CREATE DATABASE travel_db;', kind: 'cmd' },
        { t: 'Query OK, 1 row affected (0.04 sec)' },
      ]}
    />
    <Anno arrow="↑">Đây là phản hồi từ RDBMS, cho bạn biết lệnh đã thành công.</Anno>
    <FigCap n="1-39" />
    <p>
      <StepBadge n={2} />
      Bây giờ bảo RDBMS thực sự <b>dùng (use)</b> database đó.
    </p>
    <CodeStrip>USE travel_db;</CodeStrip>
    <SQLConsole
      lines={[
        { t: 'USE travel_db;', kind: 'cmd' },
        { t: 'Database changed' },
      ]}
    />
    <Anno arrow="↑">Bạn đã chuyển vào travel_db, nên mọi thứ ta làm từ giờ sẽ diễn ra bên trong database đó.</Anno>
    <FigCap n="1-40" />

    {/* ============ CREATING A TABLE ============ */}
    <HFH2>Tạo một bảng SQL</HFH2>
    <p>
      Giờ bạn đã có database cho thông tin du lịch của Abby, đã đến lúc tạo một bảng giá trị. Hãy
      khởi động bằng cách dựng một phiên bản thu nhỏ của bộ dữ liệu đầy đủ.
    </p>
    <p>
      Giả sử bạn muốn tạo một bảng cho vài thành phố Abby muốn đến cùng quốc gia của chúng. Dưới
      đây là một lệnh duy nhất để gõ vào cửa sổ console. Khi gõ xong, bạn nhấn enter để bảo RDBMS
      tiến hành thực thi lệnh.
    </p>
    <DataTable
      name="city_list"
      cols={['city', 'country']}
      rows={[
        ['Boston', 'USA'],
        ['Rome', 'Italy'],
        ['Bangkok', 'Thailand'],
        ['Newport', 'USA'],
        ['Cape Town', 'South Africa'],
        ['Sydney', 'Australia'],
      ]}
      className="max-w-sm"
    />
    <FigCap n="1-41" />
    <SQLCode
      title="Lệnh tạo bảng city_list"
      code={`CREATE TABLE city_list
(
  city VARCHAR(25),
  country VARCHAR(20)
);`}
    />
    <Anno arrow="↑">CREATE TABLE là lệnh; city_list là tên bảng mới.</Anno>
    <Anno arrow="↑">Dấu mở ngoặc đơn bắt đầu danh sách cột; mỗi dòng là một tên cột kèm kiểu dữ liệu, ngăn bằng dấu phẩy.</Anno>
    <Anno arrow="↑">Dấu đóng ngoặc đơn kết thúc danh sách; dấu chấm phẩy kết thúc lệnh.</Anno>
    <FigCap n="1-42" />

    {/* ============ SYP Example 1-1 ============ */}
    <HFBox
      kind="pencil"
      title="SHARPEN YOUR PENCIL — Ví dụ 1-1: Viết SQL dễ thế sao"
      solution={
        <>
          <p className="font-bold">Lời giải (Ví dụ 1-2, Hình 1-48):</p>
          <table className="w-full border-collapse border border-stone-400 text-[11.5px]">
            <thead>
              <tr>
                <th className="border border-stone-400 bg-stone-800 px-2 py-1 text-left text-white">Code does…</th>
                <th className="border border-stone-400 bg-stone-800 px-2 py-1 text-left text-white">Example</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Tạo một bảng tên là “locations”', ''],
                ['Mở danh sách các cột sẽ thêm', ''],
                ['Thêm cột “city” chứa tối đa 25 ký tự văn bản', 'Paris'],
                ['Thêm cột “country” chứa tối đa 20 ký tự văn bản', 'France'],
                ['Thêm cột “budget” chứa được số nguyên', '2500'],
                ['Thêm cột “weather” chứa tối đa 25 ký tự văn bản', 'mild to cool'],
                ['Thêm cột “travel_mode” chứa tối đa 10 ký tự văn bản', 'plane'],
                ['Thêm cột “travel_hours” chứa được số nguyên', '7'],
                ['Thêm cột “activities” chứa tối đa 100 ký tự văn bản', 'visit museums, wine tasting, shopping'],
                ['Thêm cột “attractions” chứa tối đa 100 ký tự văn bản', 'Eiffel Tower, Louvre Museum, Notre-Dame'],
                ['Đóng danh sách cột; dấu chấm phẩy kết thúc lệnh', ''],
              ].map((r, i) => (
                <tr key={i}>
                  <td className="border border-stone-400 px-2 py-1">{r[0]}</td>
                  <td className="border border-stone-400 px-2 py-1 font-mono">{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Mã bên trái là câu lệnh CREATE TABLE cho bảng du lịch đầy đủ của Abby. Hãy thử đoán xem mỗi
        dòng của lệnh CREATE TABLE làm gì. Đồng thời đưa ra một ví dụ về dữ liệu sẽ nằm trong mỗi
        cột (ngoài ví dụ đã cho). Chúng tôi đã làm sẵn vài dòng để bạn bắt đầu.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        <SQLCode
          code={`CREATE TABLE locations
(
  city VARCHAR(25),
  country VARCHAR(20),
  budget INTEGER,
  weather VARCHAR(25),
  travel_mode VARCHAR(10),
  travel_hours INTEGER,
  activities VARCHAR(100),
  attractions VARCHAR(100)
);`}
        />
        <table className="w-full border-collapse border border-stone-400 text-[11.5px]">
          <thead>
            <tr>
              <th className="border border-stone-400 bg-stone-800 px-2 py-1 text-left text-white">Code does…</th>
              <th className="border border-stone-400 bg-stone-800 px-2 py-1 text-left text-white">Example</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['', '', true],
              ['Opens the list of columns to add', '', true],
              ['', '', false],
              ['', '', false],
              ['Adds a column called “budget” that can hold integer numbers', '', false],
              ['', '', false],
              ['', 'plane', false],
              ['', '', false],
              ['', '', false],
              ['', '', false],
              ['', '', true],
            ].map((r, i) => (
              <tr key={i}>
                <td className="border border-stone-400 px-2 py-1">{r[0]}</td>
                <td className={`border border-stone-400 px-2 py-1 font-mono ${r[2] ? 'bg-stone-200' : ''}`}>{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <HandNote rotate={-3} className="mx-auto mt-2 w-fit" lines={['Honolulu, USA', 'Budget: $3,000', 'Trời ấm', 'Bay 10 tiếng', 'Activities: Surfing, Snorkeling', 'Attractions: Pearl Harbor, Waikiki Beach']} />
      <Anno arrow="←">Nhắc lại: đây là ghi chú du lịch của Abby cho Honolulu.</Anno>
      <FigCap n="1-43 → 1-45" />
    </HFBox>

    {/* ============ STEPS ============ */}
    <HFH2>Các bước tạo một bảng SQL tổng quát</HFH2>
    <p>Bây giờ bạn đã biết các bước tổng thể để thiết lập một bảng trong SQL:</p>
    <p>
      <StepBadge n={1} />
      Nếu chưa tồn tại, hãy tạo một database để chứa bảng của bạn.
    </p>
    <CodeStrip>CREATE DATABASE database_name;</CodeStrip>
    <FigCap n="1-49" />
    <p>
      <StepBadge n={2} />
      Bảo RDBMS dùng database đó.
    </p>
    <CodeStrip>USE database_name;</CodeStrip>
    <FigCap n="1-50" />
    <p>
      <StepBadge n={3} />
      Tạo bảng bằng cách đặt tên và chỉ định các cột cùng kiểu dữ liệu nó sẽ lưu.
    </p>
    <DbCylinder name="database_name">
      <DataTable name="table_name" cols={['column_1', 'column_2']} rows={[['', ''], ['', '']]} />
    </DbCylinder>
    <FigCap n="1-51" />
    <HFBox kind="brain" title="BRAIN POWER — Hình 1-52">
      <p>Quy trình này cho phép bạn tạo một bảng SQL, nhưng Abby còn cần những bước nào khác trước khi cô có thể lên kế hoạch một chuyến đi bằng ghi chú du lịch của mình?</p>
    </HFBox>
    <p className={HB}>— Hết Phần 1 của Chương 1 (nội dung tiếp theo: hộp hỏi-đáp, kiểu dữ liệu, DESC, DROP TABLE, bài tập cuối chương) —</p>
  </div>
);
