import React from 'react';
import {
  Anno,
  Blank,
  CircleOK,
  CodeStrip,
  Crossword,
  DataTypeCard,
  Magnet,
  Speech,
  SQLCROSS_ACROSS,
  SQLCROSS_DOWN,
  StepBadge,
  ToolboxCard,
} from './SQLFigures1B';
import { HFBox, HFH2, HFH3, FigCap } from './SQLBoxes';
import { SQLCode, SQLConsole } from './SQLFigures1';

/* ==========================================================================
   CHƯƠNG 1 — PHẦN 2: hộp hỏi-đáp, kiểu dữ liệu, DESC, đổi tính chất bảng,
   DROP + tạo lại, bài tập cuối chương, ô chữ, hộp công cụ, bullet points.
   DỊCH ĐẦY ĐỦ, KHÔNG CẮT BỚT.
   ========================================================================== */

const QA: React.FC<{ q: string; children: React.ReactNode }> = ({ q, children }) => (
  <div className="space-y-1">
    <p className="font-bold text-stone-900">H: {q}</p>
    <p className="pl-4">Đ: {children}</p>
  </div>
);

export const SQLCh1P2: React.FC<{ showSolutions?: boolean }> = ({ showSolutions = false }) => (
  <div className="font-serif text-[13.5px] leading-relaxed text-stone-800">
    {/* ============ NO DUMB QUESTIONS #1 ============ */}
    <HFBox kind="dumb" title="THERE ARE NO DUMB QUESTIONS — không có câu hỏi ngốc">
      <QA q="Vì sao chúng ta cần hai lệnh cho database travel_db?">
        Lệnh đầu tiên tạo travel_db, lệnh thứ hai yêu cầu RDBMS thực sự làm việc với nó. Bạn có
        thể tạo bao nhiêu database tùy thích, nhưng mỗi lúc chỉ dùng được một database. Một khi đã
        dùng một database, mọi bảng bạn tạo sẽ nằm trong database đó.
      </QA>
      <QA q="Tôi để ý chúng ta viết hoa các lệnh SQL và viết thường tên database. Điều đó có bắt buộc không?">
        Một số hệ thống yêu cầu viết hoa một số từ khóa, nhưng bản thân SQL không phân biệt
        hoa/thường. Dù vậy, viết hoa lệnh SQL là thói quen tốt giúp dễ đọc hơn. Hãy nhìn lệnh ta
        vừa chạy: <span className="font-mono">CREATE DATABASE travel_db;</span> — việc viết hoa
        giúp thấy ngay CREATE DATABASE là lệnh còn travel_db là tên database.
      </QA>
      <QA q="Nếu tôi chỉ cần tạo một bảng thôi thì có vẫn cần database không?">
        Có. SQL yêu cầu mọi bảng thuộc về một database, và có lý do chính đáng. Ví dụ, SQL cho
        phép nhiều người dùng truy cập dữ liệu bảng. Việc cấp (hoặc từ chối!) quyền truy cập cho
        cả một database đôi khi đơn giản hơn là phải điều khiển quyền hạn trên từng bảng một.
      </QA>
      <QA q="Có điều gì tôi nên biết về việc đặt tên database, bảng và cột không?">
        Nói chung bạn nên đặt tên mô tả cho mọi thứ trong SQL. Ví dụ “travel_hours” tốt hơn hẳn
        “column6”. Đôi khi bạn muốn dùng nhiều từ trong tên nhưng không được dùng dấu cách; dấu
        gạch dưới giúp ghép các từ thành tên mô tả hơn. Vài lựa chọn: travel_db, travel_database,
        traveldb, travelDB, travelDatabase. Tất cả đều hợp lệ, nhưng thói quen tốt là không viết
        hoa chữ cái đầu để tránh nhầm lẫn. Bạn cũng nên tránh hầu hết ký tự đặc biệt như dấu nháy
        đơn; có cách để dùng chúng nhưng bỏ hẳn thì đơn giản hơn nhiều.
      </QA>
      <QA q="Nếu tôi thích dùng “travelDatabase” không gạch dưới thì sao?">
        Cứ tự nhiên. Điều quan trọng là nhất quán. Nếu bạn dùng travelDatabase — không gạch dưới
        và viết hoa từ thứ hai — thì nên giữ đúng quy ước đó cho mọi bảng trong database. Chẳng
        hạn một bảng thông tin liên hệ nên tên là myContacts để tiếp nối mạch đó.
      </QA>
      <QA q="Tôi cũng thấy mỗi lệnh SQL kết thúc bằng dấu chấm phẩy. Điều đó có cần thiết không và vì sao?">
        Dấu chấm phẩy cuối câu lệnh SQL báo hiệu lệnh của bạn đã kết thúc. Một số hệ quản trị cơ
        sở dữ liệu không bắt buộc dấu chấm phẩy làm dấu kết thúc câu lệnh, nhưng MySQL thì có. Vì
        vậy chúng ta sẽ dùng chúng trong sách này.
      </QA>
      <QA q="Chuyện gì xảy ra nếu tôi quên dấu chấm phẩy khi nhấn enter?">
        MySQL sẽ “treo” và chờ thêm lệnh nhập cho tới khi bạn đưa dấu chấm phẩy. Nếu nhấn enter
        trước khi có dấu chấm phẩy, MySQL sẽ xuống dòng tiếp như sau:
        <span className="mt-1 block font-mono text-[12px]">
          mysql&gt; USE travel_db
          <br />
          {'    '}-&gt;
        </span>
        Điều này hữu ích vì đôi khi tách lệnh thành nhiều dòng giúp dễ đọc hơn. Nếu lỡ quên dấu
        chấm phẩy, chỉ cần gõ nó ở dòng kế tiếp và nhấn enter thêm lần nữa.
      </QA>
      <QA q="Có cách nào xem tất cả database tôi được truy cập không?">
        Có. Lệnh làm việc này phụ thuộc mạnh vào RDBMS bạn dùng, nhưng trong MySQL bạn có thể
        chạy: <span className="font-mono">SHOW databases;</span> Bạn sẽ thấy danh sách mọi
        database của mình, gồm cả những cái bạn tạo và những cái đi kèm MySQL như sys và
        information_schema.
      </QA>
    </HFBox>

    {/* ============ TABLE READY ============ */}
    <HFH2>Bảng của bạn đã sẵn sàng</HFH2>
    <p>
      Giờ bạn đã biết mỗi dòng mã CREATE TABLE làm gì, bạn sẵn sàng tạo bảng du lịch của Abby
      trong database của cô. Bạn có thể nhập lệnh CREATE TABLE từng dòng một hoặc như một dòng
      đơn thật dài.
    </p>
    <p>
      Dù chọn cách nào, ngay trước khi nhấn enter sau dấu chấm phẩy, hãy bảo đảm bạn không sót ký
      tự nào hay gõ nhầm lỗi chính tả.
    </p>
    <HFBox kind="note">
      <p className="font-bold">VARCHAR(3) rất khác VARCHAR(30)!</p>
    </HFBox>
    <p>Khi sẵn sàng, hãy chạy lệnh này vào SQL console của bạn:</p>
    <SQLConsole
      lines={[
        { t: 'CREATE TABLE locations', kind: 'cmd' },
        { t: '    -> (' },
        { t: '    ->    city VARCHAR(25),' },
        { t: '    ->    country VARCHAR(20),' },
        { t: '    ->    budget INTEGER,' },
        { t: '    ->    weather VARCHAR(25),' },
        { t: '    ->    travel_mode VARCHAR(10),' },
        { t: '    ->    travel_hours INTEGER,' },
        { t: '    ->    activities VARCHAR(100),' },
        { t: '    ->    attractions VARCHAR(100)' },
        { t: '    -> );' },
        { t: 'Query OK, 0 rows affected (0.07 sec)' },
      ]}
    />
    <Anno arrow="→">Bạn có để ý nhấn enter sau dấu chấm phẩy đã kết thúc lệnh và bảo RDBMS xử lý nó không?</Anno>
    <FigCap n="1-53" />
    <Speech className="max-w-xs">Thế là tôi cứ lưu mọi cột dưới dạng VARCHAR hoặc INTEGER thôi ư?</Speech>
    <FigCap n="1-54" />
    <HFH3>Thực ra, bạn sẽ cần thêm vài kiểu dữ liệu cho các loại thông tin khác.</HFH3>
    <p>
      Giả sử Abby muốn thêm một cột cho ngày dự kiến đi tới mỗi thành phố. Chúng ta không muốn lưu
      thứ đó dưới dạng VARCHAR hay INTEGER vì một kiểu dữ liệu khác (tên DATE) đã được tạo riêng cho
      loại thông tin như vậy. Và đó chỉ là một ví dụ. Còn vài kiểu dữ liệu hữu ích khác bạn chưa
      gặp…
    </p>

    {/* ============ DATA TYPES ============ */}
    <HFH2>Một tuyển tập các kiểu dữ liệu phổ biến</HFH2>
    <p>
      Kiểu dữ liệu giúp RDBMS biết những loại thao tác nào được phép (và không được phép) trên dữ
      liệu của bạn. Chúng cho SQL biết cách xử lý thông tin và cấp bao nhiêu bộ nhớ cho mỗi mục.
    </p>
    <p>
      Đây là vài kiểu dữ liệu hữu ích nhất. Bạn đã gặp VARCHAR và INTEGER, nhưng hãy xem thêm một
      số kiểu mới cùng ví dụ để mở rộng bộ sưu tập của mình.
    </p>
    <HFH3>Các kiểu dữ liệu cho văn bản</HFH3>
    <p>
      Những kiểu này lưu thông tin dạng văn bản như tên và danh mục. Nếu bạn biết chính xác mỗi mục
      trong cột sẽ chứa bao nhiêu ký tự, hãy dùng CHAR cho lượng lưu trữ cố định; nếu không, hãy
      gắn bó với VARCHAR để điều chỉnh lượng lưu trữ theo thực tế.
    </p>
    <FigCap n="1-55">chiếc máy chữ</FigCap>
    <div className="my-3 flex flex-wrap gap-6">
      <DataTypeCard name="CHARACTER (CHAR)" value="'Y'">
        Kiểu dữ liệu CHARACTER yêu cầu bạn nói rõ cần bao nhiêu ký tự. Ví dụ, nếu cột của bạn chứa
        các ký tự đơn cho “yes” hoặc “no”, hãy đặt cột đó là CHAR(1).
      </DataTypeCard>
      <DataTypeCard name="VARCHAR" value="'John'">
        Cột VARCHAR có thể chứa văn bản tới 65.535 ký tự, dù thông thường bạn sẽ đưa ra một hạn
        mức ký tự chẳng hạn VARCHAR(30).
      </DataTypeCard>
    </div>
    <Anno arrow="→">CHAR là biệt danh. Dùng CHAR hoặc CHARACTER thay nhau đều được.</Anno>
    <Anno arrow="→">Chúng ta sẽ nói thêm về các dấu nháy đơn này sớm thôi!</Anno>
    <FigCap n="1-56" />
    <HFH3>Các kiểu dữ liệu cho số</HFH3>
    <p>
      Kiểu số trong SQL chia thành hai nhóm: có và không có phần thập phân. Dù cách nào, bạn vẫn có
      thể làm các phép toán như tổng hay trung bình trên các cột kiểu số.
    </p>
    <FigCap n="1-57">bốn phép toán + − × ÷</FigCap>
    <div className="my-3 flex flex-wrap gap-6">
      <DataTypeCard name="INTEGER (INT)" value="-42">
        Cột INTEGER chứa số nguyên không có chữ số thập phân. Tuy vậy, chúng vẫn có thể mang số
        âm.
      </DataTypeCard>
      <DataTypeCard name="DECIMAL (DEC)" value="189.3">
        Với cột cần chữ số thập phân, hãy dùng kiểu DECIMAL. Bạn sẽ phải chỉ định tổng số chữ số
        cũng như số chữ số sau dấu thập phân.
      </DataTypeCard>
    </div>
    <Anno arrow="←">Thiết lập cột này dưới dạng DEC(4,1): có 4 chữ số tổng cộng, và 1 chữ số đứng sau dấu thập phân.</Anno>
    <FigCap n="1-58" />
    <HFH3>Các kiểu dữ liệu cho ngày và giờ</HFH3>
    <p>
      Một số RDBMS như MySQL có kiểu dữ liệu riêng để lưu ngày và giờ. Bạn có thể làm các phép
      tính đặc biệt với chúng, chẳng hạn trích xuất năm hoặc tháng từ một cột ngày.
    </p>
    <FigCap n="1-59">tờ lịch tháng 1 năm 2023</FigCap>
    <div className="my-3 flex flex-wrap gap-6">
      <DataTypeCard name="DATE" value="'2025-05-12'">
        Kiểu DATE, đúng như tên gọi, giữ ngày tháng. Bạn sẽ thấy năm trước, rồi đến tháng và
        ngày, nhưng không có giờ.
      </DataTypeCard>
      <DataTypeCard name="DATETIME" value="'2026-10-31 15:50:00'">
        Nếu cột của bạn giữ những thời điểm cụ thể, bạn có thể chuyển sang kiểu DATETIME — giữ cả
        ngày lẫn giờ theo định dạng 24 giờ.
      </DataTypeCard>
    </div>
    <Anno arrow="↓">Nhập ngày theo dạng ‘YYYY-MM-DD’…</Anno>
    <Anno arrow="↓">…và giờ theo dạng ‘HH:MM:SS’.</Anno>
    <Anno arrow="↑">Giá trị này tương ứng 3:50 pm ngày 31 tháng 10 năm 2026.</Anno>
    <Anno arrow="↑">Một kiểu dữ liệu khác tên TIME giữ giờ mà không kèm ngày.</Anno>
    <FigCap n="1-60" />
    <HFH3>Một kiểu dữ liệu cho những thứ khác</HFH3>
    <p>Còn dữ liệu không rơi vào nhóm nào trong các nhóm trên thì sao?</p>
    <p>
      SQL có lưu được tài liệu lớn, hình ảnh, hay cả nhạc không? Có chứ. Bạn có thể dùng kiểu dữ
      liệu tên BLOB để giữ các tệp dữ liệu lớn như thế.
    </p>
    <FigCap n="1-61" />
    <HFBox kind="watchit" title="WATCH IT! — Hình 1-62">
      <p className="font-bold">Tên các kiểu dữ liệu này có thể khác trong RDBMS SQL của bạn.</p>
      <p>
        Rất tiếc, không có tên gọi được chấp nhận phổ quát cho các kiểu dữ liệu khác nhau. RDBMS
        SQL của bạn có thể dùng tên khác cho một hoặc nhiều kiểu trong số này. Hãy tra tài liệu để
        biết tên đúng cho RDBMS của bạn.
      </p>
    </HFBox>

    {/* ============ WHO AM I ============ */}
    <HFH2>Who am I? — Tôi là ai?</HFH2>
    <FigCap n="1-63">chiếc mặt nạ hóa trang</FigCap>
    <HFBox
      kind="exercise"
      title="WHO AM I? — Hình 1-64"
      solution={
        <>
          <p className="font-bold">Đáp án (Hình 1-94):</p>
          <ol className="list-decimal space-y-0.5 pl-5 font-mono text-[12px]">
            <li>INT</li>
            <li>DATETIME</li>
            <li>BLOB</li>
            <li>DEC</li>
            <li>INT, DEC</li>
            <li>DATE</li>
            <li>VARCHAR</li>
            <li>INT, DEC — chú thích: kiểu DEC cũng nhận số âm!</li>
            <li>DATETIME</li>
            <li>CHAR(1) — điểm thưởng nếu bạn thêm (1)!</li>
            <li>CHAR, VARCHAR</li>
            <li>BLOB</li>
          </ol>
        </>
      }
      showSolutions={showSolutions}
      solutionLabel="Xem đáp án Who am I?"
    >
      <p>
        Một nhóm các kiểu dữ liệu SQL, khoác trang phục hóa trang lộng lẫy, đang chơi trò chơi tụ
        hội “Who am I?”. Họ sẽ đưa ra một manh mối, và bạn thử đoán họ là ai dựa trên điều họ nói.
        Nếu họ nói điều gì đó có thể đúng với nhiều hơn một vị khách, hãy ghi lại tất cả những ai
        thỏa mãn. Điền vào chỗ trống cạnh mỗi câu tên của một (hoặc nhiều!) người tham dự.
      </p>
      <p className="font-bold">
        Khách tối nay là: CHAR, VARCHAR, INT, DEC, DATE, DATETIME, và BLOB.
      </p>
      <div className="space-y-1.5 font-sans text-[12.5px]">
        {[
          'Số là món tủ của tôi, nhưng phân số thì không nhé. Eo ơi!',
          'Tôi có thể cho bạn biết chính xác phút mà cuộc họp của bạn bắt đầu.',
          'Tôi ư? Tôi thích những cuộc dạo bộ dài trên biển và những khối dữ liệu khổng lồ.',
          'Các kế toán viên yêu tôi.',
          'Tôi sẵn sàng chơi một ván tính trung bình cột.',
          'Nhắc nhỏ: tháng sau là sinh nhật mẹ bạn đó.',
          'Tên khách hàng của bạn an toàn khi ở với tôi.',
          'Thì sao nếu tôi là người bi quan? Tôi sẽ mang dấu âm nếu buộc phải thế.',
          'Quên am hay pm đi. Tôi nghĩ đồng hồ 24 giờ mới là chuẩn.',
          'Câu hỏi kiểu T và F là món khoái khẩu của tôi.',
          'Nhắn tin cho tôi thông tin của bạn đi. Đó là loại dữ liệu duy nhất tôi thích.',
          'Dạo này tôi mê nhạc lắm, nhưng chỉ ở dạng nhị phân thôi.',
        ].map((c, i) => (
          <div key={i} className="flex flex-wrap items-baseline justify-between gap-2">
            <span>{c}</span>
            <Blank w="w-32" />
          </div>
        ))}
      </div>
      <p className="font-bold text-[#8a1f2b]">→ Đáp án ở mục “Who am I? Solution” cuối chương.</p>
    </HFBox>

    {/* ============ NO DUMB QUESTIONS #2 ============ */}
    <HFBox kind="dumb">
      <QA q="Vì sao tôi phải quan tâm tới kiểu dữ liệu chứ?">
        Có hai lý do chính. Thứ nhất, kiểu dữ liệu cho RDBMS biết những loại thao tác nào có thể
        thực hiện trên dữ liệu trong cột đó. Ví dụ, bạn có thể làm phép toán trên cột số nhưng
        không trên cột văn bản. Thứ hai, kiểu dữ liệu quyết định lượng bộ nhớ cần cấp. Các mục
        nhập vào cột BLOB có thể lớn hơn rất, rất nhiều so với cột CHAR(1).
      </QA>
      <QA q="Vì nó chứa được mọi thứ, sao không dùng BLOB cho mọi giá trị?">
        Dù hấp dẫn đến đâu, đó là lãng phí chỗ. BLOB chiếm nhiều bộ nhớ hơn hẳn các kiểu khác.
        Khi database phình to, bạn có nguy cơ hết dung lượng ổ đĩa. Bạn cũng không thể làm các
        phép tính quan trọng trên BLOB như trên các kiểu văn bản (VARCHAR, CHAR) hay số (INT,
        DEC).
      </QA>
      <QA q="Vì sao tôi cần hai kiểu dữ liệu cho giá trị số?">
        Tất cả quy về lưu trữ và hiệu quả của database. Chọn kiểu dữ liệu khớp nhất cho mỗi cột
        trong bảng sẽ giảm kích thước bảng và giúp các thao tác trên dữ liệu nhanh hơn.
      </QA>
      <QA q="Làm sao tôi chọn số ký tự cần cho VARCHAR?">
        Bạn sẽ ước lượng tốt nhất số ký tự tối đa mà bất kỳ mục nào trong cột đó sẽ chứa. Đừng
        ước thấp quá vì bạn sẽ gặp lỗi nếu vượt hạn mức. Cũng đừng ước cao quá để tránh lãng phí
        chỗ. Tuy vậy, ước hơi thừa vẫn tốt hơn hơi thiếu.
      </QA>
      <QA q="Vì sao một số kiểu dữ liệu có hai tên như CHARACTER và CHAR? Có khác biệt gì không?">
        Không hề! Bạn có thể dùng CHARACTER và CHAR thay nhau. Cứ coi CHAR là biệt danh. Nó gõ
        ngắn hơn nên bạn sẽ thấy nó được dùng thường xuyên hơn CHARACTER. Điều tương tự đúng với
        INTEGER và INT, cũng như DECIMAL và DEC.
      </QA>
      <QA q="Tôi có phải quyết định kiểu dữ liệu cho từng cột từ trước không?">
        Có. Bạn cần chỉ định mỗi cột có kiểu dữ liệu gì trước khi thêm bất kỳ thông tin nào vào
        bảng. Có những cách cập nhật kiểu dữ liệu của cột về sau, nhưng dễ nhất là không cần làm
        vậy.
      </QA>
      <QA q="Chuyện gì xảy ra nếu tôi gõ sai kiểu dữ liệu hoặc chọn sai số ký tự cho CHAR/VARCHAR?">
        Bạn cần gõ mọi thứ chính xác. Lỗi gõ ở kiểu dữ liệu nhiều khả năng gây ra lỗi, còn số ký
        tự văn bản sai sẽ hoặc lãng phí chỗ hoặc sinh lỗi. Hãy tạo mỗi bảng thật cẩn thận.
      </QA>
      <QA q="Nhưng nếu tôi mắc lỗi trong CREATE TABLE thì sao?">
        Chốc nữa bạn sẽ thấy một cách tạo lại bảng, nhưng chúng ta sẽ nói về các cách sửa bảng
        SQL ở Chương 6.
      </QA>
      <QA q="Chỉ thế thôi sao? Đây là tất cả các kiểu ư?">
        Không, nhưng đây là những kiểu quan trọng nhất. Kiểu dữ liệu cũng khác nhau đôi chút tùy
        RDBMS, nên hãy tham khảo tài liệu hệ thống của bạn để biết thêm.
      </QA>
    </HFBox>

    {/* ============ DESC ============ */}
    <Speech className="max-w-xs">Cần mô tả về tôi ư? Cứ hỏi tôi bất cứ điều gì. Tôi là một cuốn sách mở mà.</Speech>
    <FigCap n="1-65" />
    <HFH3>Quyết định đúng lắm. Kiểm tra công việc của bạn là quan trọng.</HFH3>
    <p>
      Để xem bản tóm tắt của bảng locations bạn vừa tạo cho Abby, hãy dùng lệnh DESC. DESC là viết
      tắt của DESCRIBE, và bạn có thể chạy nó cho bất kỳ bảng SQL nào để liệt kê các cột của bảng
      cùng kiểu dữ liệu gắn với chúng.
    </p>
    <HFH2>Bảng của bạn, được DESCribed</HFH2>
    <p>Bạn có thể dùng lệnh DESC bằng cách gõ nó kèm tên bảng của mình:</p>
    <CodeStrip>DESC table_name;</CodeStrip>
    <Anno arrow="↑">Thay tên bảng của bạn vào đây.</Anno>
    <FigCap n="1-66" />
    <p>
      Hãy thử trên bảng locations bạn đã dựng. Khi nhập nó vào RDBMS, bạn sẽ thấy thứ gì đó tương
      tự thế này:
    </p>
    <SQLConsole
      lines={[
        { t: 'DESC locations;', kind: 'cmd' },
        { t: '+--------------+--------------+------+-----+---------+-------+' },
        { t: '| Field        | Type         | Null | Key | Default | Extra |' },
        { t: '+--------------+--------------+------+-----+---------+-------+' },
        { t: '| city         | varchar(25)  | YES  |     | NULL    |       |' },
        { t: '| country      | varchar(20)  | YES  |     | NULL    |       |' },
        { t: '| budget       | int          | YES  |     | NULL    |       |' },
        { t: '| weather      | varchar(25)  | YES  |     | NULL    |       |' },
        { t: '| travel_mode  | varchar(10)  | YES  |     | NULL    |       |' },
        { t: '| travel_hours | int          | YES  |     | NULL    |       |' },
        { t: '| activities   | varchar(100) | YES  |     | NULL    |       |' },
        { t: '| attractions  | varchar(100) | YES  |     | NULL    |       |' },
        { t: '+--------------+--------------+------+-----+---------+-------+' },
        { t: '8 rows in set (0.00 sec)' },
      ]}
    />
    <Anno arrow="↑">Con số này cho bạn biết bảng có bao nhiêu cột.</Anno>
    <Anno arrow="↑">Đừng bận tâm mấy cột này ngay bây giờ; chúng ta sẽ sớm quay lại với chúng.</Anno>
    <FigCap n="1-67" />

    {/* ============ CHANGING PROPERTIES ============ */}
    <HFH2>Thay đổi các tính chất của bảng</HFH2>
    <p>
      Một khi đã xem lại mô tả bảng, bạn có thể phát hiện những lỗi vô tình hoặc những điều mình
      muốn thay đổi. Ví dụ, có lẽ có một cột bạn ước mình đã đưa vào — hoặc một cột bạn ước có thể
      bỏ đi.
    </p>
    <FigCap n="1-68" />
    <HFBox kind="brain" title="BRAIN POWER — Hình 1-69">
      <p>Bạn nghĩ việc thêm một cột mới có thể gây ra những loại vấn đề gì?</p>
    </HFBox>

    {/* ============ CODE MAGNETS ============ */}
    <HFBox
      kind="exercise"
      title="CODE MAGNETS — Hình 1-70, 1-71"
      solution={
        <>
          <p className="font-bold">Code Magnets Solution (Hình 1-74):</p>
          <SQLCode
            code={`CREATE DATABASE travel_db;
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
);`}
          />
          <p>
            <i>Chú thích của sách:</i> “Trước tiên, tạo travel_db…” — “…rồi chuyển vào đó.” — “Khi
            đã ở trong travel_db, tạo một bảng tên locations.” — “Sau khi mở một cặp ngoặc đơn,
            thêm từng tên cột…” — “…kèm kiểu dữ liệu của nó.” — “Đây là cột state mới. Chúng tôi
            đặt nó giữa cột city và country, nhưng bạn có thể đặt nó ở chỗ khác.” — “Mỗi cột nên
            được theo sau bởi một dấu phẩy, ngoại trừ cột cuối.” — “Đừng quên dấu chấm phẩy ở cuối
            mỗi lệnh.”
          </p>
          <p className="font-bold mt-2">EXERCISE SOLUTION (Hình 1-75 → 1-77):</p>
          <p>
            Bạn đã thử nhập lệnh vừa ghép vào console chưa? Nếu rồi, bạn đã biết lời giải Code
            Magnets không giúp bạn tạo cột state mới. Có lẽ bạn đã thấy thứ gì đó như thế này khi
            tạo database travel_db:
          </p>
          <SQLConsole
            lines={[
              { t: 'CREATE DATABASE travel_db;', kind: 'cmd' },
              { t: "ERROR 1007 (HY000): Can't create database 'travel_db'; database exists" , kind: 'err'},
            ]}
          />
          <Anno>“Ôi không. Bạn không thể tạo database trùng tên với một database đã tồn tại…”</Anno>
          <p>Hoặc nếu bạn chỉ nhập phần mã tạo bảng locations bên trong travel_db, bạn nhận được:</p>
          <SQLConsole
            lines={[
              { t: 'CREATE TABLE locations', kind: 'cmd' },
              { t: '    -> (' },
              { t: '    ->    city VARCHAR(25),' },
              { t: '    ->    state CHAR(2),' },
              { t: '    ->    country VARCHAR(20),' },
              { t: '    ->    budget INT,' },
              { t: '    ->    weather VARCHAR(25),' },
              { t: '    ->    travel_mode VARCHAR(10),' },
              { t: '    ->    travel_hours INT,' },
              { t: '    ->    activities VARCHAR(100),' },
              { t: '    ->    attractions VARCHAR(100)' },
              { t: '    -> );' },
              { t: "ERROR 1050 (42S01): Table 'locations' already exists", kind: 'err' },
            ]}
          />
          <Anno>“…và điều tương tự xảy ra với một bảng đã tồn tại trong một database.”</Anno>
          <p>
            Các database SQL phải được đặt tên duy nhất, và các bảng trong một database cũng phải
            có tên duy nhất. Nghĩa là bạn sẽ gặp lỗi nếu cố tạo một thứ đã tồn tại.
          </p>
          <p className="font-bold">Bạn không thể tạo lại một database hoặc bảng đã tồn tại!</p>
        </>
      }
      showSolutions={showSolutions}
      solutionLabel="Xem lời giải Code Magnets + Exercise"
    >
      <p>
        Ôi không! Chúng tôi đã cẩn thận xếp sẵn mã SQL để tạo travel database và bảng locations
        với cột state mới ở trang sau, nhưng tất cả nam châm đều rơi xuống sàn. Nhiệm vụ của bạn
        là ghép chúng lại để tái tạo lệnh. Vài dấu ngoặc đơn và dấu chấm phẩy cũng rơi xuống sàn
        và quá nhỏ để nhặt lên. Hãy thêm vào bấy nhiêu cái bạn cần!
      </p>
      <div className="my-3 flex flex-wrap gap-2">
        <Magnet rotate={-2}>weather VARCHAR(25)</Magnet>
        <Magnet rotate={2}>budget INT</Magnet>
        <Magnet rotate={-1}>USE travel_db</Magnet>
        <Magnet rotate={1}>
          activities VARCHAR(100)
          <br />
          attractions VARCHAR(100)
        </Magnet>
        <Magnet rotate={-2}>city VARCHAR(25)</Magnet>
        <Magnet rotate={2}>CREATE DATABASE travel_db</Magnet>
        <Magnet rotate={-1}>country VARCHAR(20)</Magnet>
        <Magnet rotate={1}>CREATE TABLE locations</Magnet>
        <Magnet rotate={-2}>
          travel_mode VARCHAR(10)
          <br />
          travel_hours INT
        </Magnet>
        <Magnet rotate={2}>state CHAR(2)</Magnet>
      </div>
      <Anno arrow="↓">Sắp xếp lại các nam châm vào đây để tái tạo lệnh.</Anno>
      <FigCap n="1-71">Nam châm ở trang sau</FigCap>
      <p className="font-bold">Bài tập trong bài tập?</p>
      <p>
        Đúng vậy, chúng tôi khéo léo như thế đó. Khi bạn sắp xếp xong nam châm, hãy thử gõ đoạn mã
        bạn vừa dựng vào RDBMS SQL của mình. Viết phản hồi của RDBMS vào đây:
        <Blank w="w-full" />
        Nếu cách đó không được, thử thêm cột state mới bằng cách chỉ thực thi phần CREATE TABLE của
        mã từ bên trong database travel_db. Một lần nữa, viết phản hồi của RDBMS vào đây:
        <Blank w="w-full" />
      </p>
      <FigCap n="1-72, 1-73" />
    </HFBox>

    {/* ============ DROP & RECREATE ============ */}
    <HFH2>Xóa và tạo lại bảng</HFH2>
    <p>
      Bạn sẽ cần bỏ bảng locations cũ và tạo lại nó nếu muốn thêm một cột cho các bang của Mỹ.
    </p>
    <p>
      May cho bạn, vứt một bảng cũ đi đơn giản hơn nhiều so với tạo bảng mới. Tất cả những gì bạn
      cần là lệnh DROP TABLE:
    </p>
    <CodeStrip>DROP TABLE table_name;</CodeStrip>
    <Anno arrow="↑">Lệnh để xóa bảng của bạn…</Anno>
    <Anno arrow="↑">…và tên của bảng cần xóa.</Anno>
    <FigCap n="1-78" />
    <p>Hãy thử trên bảng du lịch của Abby, tên là locations:</p>
    <SQLConsole
      lines={[
        { t: 'DROP TABLE locations;', kind: 'cmd' },
        { t: 'Query OK, 0 rows affected (0.10 sec)' },
      ]}
    />
    <Anno arrow="↑">
      Bảng locations không còn tồn tại. Nếu bạn đang làm việc trong MySQL, bạn có thể kiểm tra kép
      bằng cách thực thi lệnh: SHOW tables;
    </Anno>
    <FigCap n="1-79" />
    <p>
      Giờ travel_db không còn bảng locations nữa, bạn có thể nhập câu lệnh CREATE TABLE để tạo lại
      nó và thêm cột state.
    </p>
    <SQLConsole
      lines={[
        { t: 'CREATE TABLE locations', kind: 'cmd' },
        { t: '    -> (' },
        { t: '    ->    city VARCHAR(25),' },
        { t: '    ->    state CHAR(2),' },
        { t: '    ->    country VARCHAR(20),' },
        { t: '    ->    budget INT,' },
        { t: '    ->    weather VARCHAR(25),' },
        { t: '    ->    travel_mode VARCHAR(10),' },
        { t: '    ->    travel_hours INT,' },
        { t: '    ->    activities VARCHAR(100),' },
        { t: '    ->    attractions VARCHAR(100)' },
        { t: '    -> );' },
        { t: 'Query OK, 0 rows affected (0.02 sec)' },
      ]}
    />
    <Anno arrow="→">Đây là cột state mới.</Anno>
    <Anno arrow="→">Lần này thì chạy được rồi.</Anno>
    <FigCap n="1-80" />

    <HFH2>Thêm một cột mới</HFH2>
    <p>
      Chúng ta vừa thêm cột state vào bảng locations. Chúng ta ở lại trong database travel_db và
      đã theo các bước sau để thêm một cột mới vào bảng hiện có:
    </p>
    <p>
      <StepBadge n={1} />
      Chúng ta đã tạo bảng gốc bằng CREATE TABLE. Ta đặt tên cho nó và cung cấp tên cột cùng kiểu
      dữ liệu. Ta quyết định bảng cần thêm một cột nữa.
    </p>
    <p>
      <StepBadge n={2} />
      Ta dùng DROP TABLE kèm tên bảng để bỏ hoàn toàn bảng của mình.
    </p>
    <p>
      <StepBadge n={3} />
      Ta tạo lại bảng bằng CREATE TABLE một lần nữa. Ta dùng cùng tên bảng nhưng thêm cột mới vào
      danh sách cột kèm kiểu dữ liệu của nó.
    </p>
    <HFBox kind="stick" title="MAKE IT STICK — Hình 1-81">
      <p className="italic">
        Roses are red,
        <br />
        Violets are blue.
        <br />
        Within one database,
        <br />
        Table names must be new.
      </p>
      <p className="text-[12px] italic text-stone-600">
        (Hoa hồng thì đỏ / Hoa violet thì xanh / Trong cùng một database / Tên bảng phải luôn mới.)
      </p>
    </HFBox>
    <HFBox kind="watchit" title="WATCH IT! — Hình 1-82">
      <p className="font-bold">Đừng DROP mà không kiểm tra hai lần.</p>
      <p>
        Lệnh DROP TABLE xóa bảng của bạn… cùng mọi dữ liệu trong đó! Hãy thật chắc chắn bạn muốn bỏ
        đi tất cả trước khi thực thi nó.
      </p>
    </HFBox>

    {/* ============ NO DUMB QUESTIONS #3 ============ */}
    <HFBox kind="dumb">
      <QA q="Vậy nếu cần thêm cột, tôi phải xóa bảng và tạo lại. Nếu bảng đã có dữ liệu thì sao? Tôi thật sự phải xóa toàn bộ thông tin ư?">
        Trong trường hợp này, vì chúng ta chưa thêm bất kỳ dữ liệu du lịch nào của Abby nên bỏ
        bảng và làm lại là tốt nhất. Nhưng trong những trường hợp bạn đã có một bảng đầy thông
        tin, có một cách thay đổi bảng mà không xóa mọi thứ. Chúng ta sẽ đi sâu vào điều đó sau
        này.
      </QA>
      <QA q="Nếu tôi thử xóa một bảng không tồn tại thì sao?">
        Bạn sẽ gặp lỗi. Điều này chắc chắn có thể xảy ra do vô ý, nên bạn có thể thêm các từ khóa
        tùy chọn IF EXISTS vào lệnh xóa như sau:
        <span className="mt-1 block font-mono text-[12px]">DROP TABLE IF EXISTS my_table;</span>
        Lệnh này xóa bảng tên my_table nếu nó tồn tại; nếu không, nó không làm gì cả.
      </QA>
      <QA q="Bạn nói hai bảng trong cùng một database không được trùng tên. Còn các bảng ở khác database thì sao?">
        Bắt ý tốt đấy. Các bảng ở khác database có thể cùng tên. Ví dụ, bạn có thể tạo bảng
        locations trong travel_db và một bảng locations trong một database riêng tên
        real_estate_db. Hai bảng locations này có thể có cột giống hoặc khác nhau.
      </QA>
    </HFBox>
    <p>
      Đó là một ý tưởng tuyệt vời, và bạn sẽ muốn dùng một trình soạn thảo văn bản xuyên suốt cuốn
      sách này. Một khi đã gõ và lưu các lệnh trong trình soạn thảo như Notepad hay TextEdit, bạn
      có thể copy-paste chúng vào SQL console. Nếu từng cần lại cùng lệnh đó hoặc một lệnh tương
      tự, bạn sẽ có thứ để bắt đầu. Hoặc nếu lỡ gõ nhầm, bạn không cần làm lại từ đầu — chỉ cần
      sửa mã đã lưu.
    </p>
    <FigCap n="1-83" />

    {/* ============ CRUISING ============ */}
    <HFH2>Chạm độ cao hành trình</HFH2>
    <p>
      Làm tốt lắm khi đưa dữ liệu của Abby vào một khởi đầu tuyệt vời! Bạn đã dựng cho cô một
      database để lưu các bảng du lịch và tạo cấu trúc cho bảng locations. Thông tin trong những
      chồng ghi chú dính và các trang sổ tay nhàu nhĩ sắp tìm được một ngôi nhà số mới trong SQL.
    </p>
    <p>
      Hãy tự vỗ vai mình vì đã hoàn thành Chương 1 và kéo bánh răng hạ cánh lên, vì bạn đã chính
      thức chạm độ cao hành trình — và niềm vui chỉ mới bắt đầu.
    </p>
    <FigCap n="1-84" />

    {/* ============ OK / ERROR ============ */}
    <HFBox
      kind="pencil"
      title="SHARPEN YOUR PENCIL — Hình 1-85, 1-86"
      solution={
        <>
          <p className="font-bold">Lời giải (Hình 1-87):</p>
          <ol className="list-decimal space-y-1 pl-5 text-[12.5px]">
            <li>
              <CircleOK answer="ok" /> — Tạo một database tên my_db.
            </li>
            <li>
              <CircleOK answer="ok" /> — Chuyển vào database my_db.
            </li>
            <li>
              <CircleOK answer="ok" /> — Tạo một bảng tên my_table trong database my_db.
            </li>
            <li>
              <CircleOK answer="err" /> — Các bảng trong một database không thể cùng tên.
            </li>
            <li>
              <CircleOK answer="ok" /> — Bỏ bảng tên my_table.
            </li>
            <li>
              <CircleOK answer="err" /> — Database my_db đã tồn tại, và các database phải có tên duy nhất.
            </li>
            <li>
              <CircleOK answer="err" /> — Chúng ta đã xóa my_table; nó không còn tồn tại và không thể bị xóa lần nữa.
            </li>
            <li>
              <CircleOK answer="ok" /> — Tạo lại my_table bên trong my_db.
            </li>
          </ol>
          <Anno arrow="↑">Bạn có bắt được ý này trong hộp No Dumb Questions ở trang 37 không?</Anno>
        </>
      }
      showSolutions={showSolutions}
    >
      <p>
        Bên dưới là một chuỗi lệnh SQL, cần được nhập vào console theo thứ tự từ trên xuống. Hãy
        phân loại mỗi lệnh là “OK” hoặc “Error”. Với mỗi câu lệnh chạy được OK, mô tả điều sẽ xảy
        ra khi bạn thực thi lệnh; với những câu sinh lỗi, giải thích vì sao câu lệnh không chạy.
        Chúng tôi đã làm sẵn vài câu để khởi động.
      </p>
      <div className="space-y-2.5">
        {(
          [
            ['CREATE DATABASE my_db;', null, null],
            ['USE my_db;', null, null],
            ['CREATE TABLE my_table;', 'ok', 'Tạo một bảng tên my_table trong database my_db'],
            ['CREATE TABLE my_table;', 'err', 'Các bảng trong một database không thể cùng tên.'],
            ['DROP TABLE my_table;', null, null],
            ['CREATE DATABASE my_db;', null, null],
            ['DROP TABLE my_table;', null, null],
            ['CREATE TABLE my_table;', null, null],
          ] as [string, 'ok' | 'err' | null, string | null][]
        ).map(([code, ans, exp], i) => (
          <div key={i} className="flex flex-wrap items-center gap-3">
            <CodeStrip className="!my-0 flex-1 min-w-[220px] text-[12px]">{code}</CodeStrip>
            <span className="font-sans text-[12px] font-semibold text-stone-700">
              {ans ? (
                <CircleOK answer={ans} />
              ) : (
                <>
                  OK&nbsp;&nbsp;&nbsp;Error
                </>
              )}
            </span>
            <span className="min-w-[200px] flex-1 font-sans text-[11.5px] italic text-stone-600">
              {exp ?? <Blank w="w-full" />}
            </span>
          </div>
        ))}
      </div>
    </HFBox>

    {/* ============ SQLCROSS ============ */}
    <HFH2>SQLcross — ô chữ</HFH2>
    <p>
      Dành chút thời gian ngả lưng và cho bán cầu não trái một việc để làm. Đây là ô chữ tiêu
      chuẩn của bạn; mọi đáp án đều là các từ trong chương này.
    </p>
    <HFBox
      kind="exercise"
      title="SQLCROSS — Hình 1-88 → 1-90"
      solution={
        <>
          <Crossword solution />
          <FigCap n="1-96">lưới đã điền đáp án</FigCap>
          <p className="font-mono text-[12px]">
            Ngang: 2 COLUMN · 4 VARCHAR · 5 TABLE · 6 DESC · 7 SEMICOLON · 9 DECIMAL · 10 ROW.
            <br />
            Dọc: 1 DATABASE · 2 CREATE · 3 USE · 6 DROP · 8 INTEGER.
          </p>
        </>
      }
      showSolutions={showSolutions}
      solutionLabel="Xem lưới ô chữ đã giải"
    >
      <Crossword />
      <FigCap n="1-90" />
      <div className="grid gap-4 md:grid-cols-2 font-sans text-[12.5px]">
        <div>
          <p className="mb-1 font-bold">Ngang (Across)</p>
          {SQLCROSS_ACROSS.map(([n, c]) => (
            <p key={n}>
              {n}. {c}
            </p>
          ))}
        </div>
        <div>
          <p className="mb-1 font-bold">Dọc (Down)</p>
          {SQLCROSS_DOWN.map(([n, c]) => (
            <p key={n}>
              {n}. {c}
            </p>
          ))}
        </div>
      </div>
      <p className="font-bold text-[#8a1f2b]">→ Đáp án ở mục “SQLcross Solution” cuối chương.</p>
    </HFBox>

    {/* ============ TOOLBOX ============ */}
    <HFH2>Hộp công cụ SQL của bạn</HFH2>
    <p>
      Bạn đã nắm Chương 1 trong tay, chúc mừng! Bạn đã biết cách tạo database và bảng. Bạn có thể
      làm các cột với một số kiểu dữ liệu phổ biến nhất, và bạn biết phải làm gì nếu quên một cột.
      Hãy dành một phút ôn lại nội dung chương này và xem Hộp công cụ SQL của bạn đầy dần lên!
    </p>
    <div className="my-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <ToolboxCard cmd="CREATE DATABASE" rotate={-1}>
        Dùng câu lệnh này để thiết lập database sẽ chứa các bảng của bạn.
      </ToolboxCard>
      <ToolboxCard cmd="USE" rotate={1}>
        Chuyển vào một database để thiết lập các bảng của bạn.
      </ToolboxCard>
      <ToolboxCard cmd="CREATE TABLE" rotate={-0.5}>
        Bắt đầu thiết lập bảng của bạn, nhưng bạn sẽ cần biết tên cột, kiểu dữ liệu của chúng, và
        liệu bạn có muốn cấm NULL hay thêm DEFAULT cho cột nào không.
      </ToolboxCard>
      <ToolboxCard cmd="DESC" rotate={0.5}>
        Cung cấp cho bạn mô tả bảng gồm các cột và kiểu dữ liệu của chúng.
      </ToolboxCard>
      <ToolboxCard cmd="DROP TABLE" rotate={-1}>
        Cho phép xóa bảng nếu bạn mắc lỗi, nhưng cẩn thận: nó cũng xóa dữ liệu bảng của bạn! Nên
        làm việc này trước khi bạn bắt đầu dùng các câu lệnh INSERT — thứ cho phép thêm các hàng
        mang giá trị dữ liệu.
      </ToolboxCard>
    </div>
    <FigCap n="1-91, 1-92" />

    {/* ============ BULLET POINTS ============ */}
    <HFH2>Các điểm chốt (Bullet points)</HFH2>
    <p>Khi bắt đầu tổ chức thông tin mới vào định dạng bảng với SQL:</p>
    <ul className="list-disc space-y-1.5 pl-6">
      <li>Chia dữ liệu của bạn thành các danh mục logic. Chúng sẽ trở thành các cột của bảng.</li>
      <li>Dùng CREATE DATABASE để tạo database sẽ chứa tất cả các bảng của bạn.</li>
      <li>Nhập lệnh USE kèm tên database để bảo RDBMS SQL chuyển vào database của bạn.</li>
      <li>Mọi bảng đều được tạo bằng câu lệnh CREATE TABLE. Thêm tên cột và kiểu dữ liệu của chúng tại đây.</li>
      <li>
        Một số kiểu dữ liệu phổ biến nhất gồm VARCHAR, CHAR, INT, DEC, DATE, DATETIME, và BLOB.
        Mỗi kiểu có quy tắc riêng về thứ nằm bên trong và lượng bộ nhớ cần cấp.
      </li>
      <li>Bạn có thể kiểm tra các tính chất của cột bằng lệnh DESC.</li>
      <li>Chạy câu lệnh DROP TABLE để vứt bỏ bảng của bạn. Hãy dùng nó cẩn thận!</li>
    </ul>

    {/* ============ LỜI GIẢI CUỐI CHƯƠNG (nguyên văn vị trí sách) ============ */}
    <HFH2>Who am I? Solution</HFH2>
    <p>
      Từ mục “Who am I?”: một nhóm các kiểu dữ liệu SQL hóa trang chơi trò đoán danh tính. Đáp án
      đầy đủ theo thứ tự manh mối:
    </p>
    <ol className="list-decimal space-y-0.5 pl-6 font-mono text-[12.5px]">
      <li>INT</li>
      <li>DATETIME</li>
      <li>BLOB</li>
      <li>DEC</li>
      <li>INT, DEC</li>
      <li>DATE</li>
      <li>VARCHAR</li>
      <li>INT, DEC (kiểu DEC cũng nhận số âm)</li>
      <li>DATETIME</li>
      <li>CHAR(1) (điểm thưởng nếu bạn thêm (1))</li>
      <li>CHAR, VARCHAR</li>
      <li>BLOB</li>
    </ol>
    <FigCap n="1-93, 1-94" />
    <HFH2>SQLcross Solution</HFH2>
    <p>Từ mục “SQLcross”: lưới ô chữ đã điền đầy đủ như sau.</p>
    <Crossword solution />
    <FigCap n="1-95, 1-96" />
    <div className="grid gap-4 md:grid-cols-2 font-sans text-[12.5px]">
      <div>
        <p className="mb-1 font-bold">Ngang (Across)</p>
        {SQLCROSS_ACROSS.map(([n, c]) => (
          <p key={n}>
            {n}. {c}
          </p>
        ))}
      </div>
      <div>
        <p className="mb-1 font-bold">Dọc (Down)</p>
        {SQLCROSS_DOWN.map(([n, c]) => (
          <p key={n}>
            {n}. {c}
          </p>
        ))}
      </div>
    </div>
  </div>
);
