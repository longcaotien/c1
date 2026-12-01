import React from 'react';
import { Database, Filter } from 'lucide-react';
import { SQLCh4P1 } from './SQLChapter4P1';
import { SQLCh4P2 } from './SQLChapter4P2';

/* ==========================================================================
   SQL — CHƯƠNG 4: BETTER WHERE CLAUSES — FILTERING ROWS
   (Head First SQL, 2nd Edition — Early Release, Kimberly Fessel)
   BẢN DỊCH TIẾNG VIỆT ĐẦY ĐỦ 62 TRANG SÁCH — KHÔNG CẮT BỚT NỘI DUNG.
   ========================================================================== */

export const SQLChapter4: React.FC<{ showSolutions?: boolean }> = ({ showSolutions = false }) => (
  <div className="space-y-6">
    {/* ---------------- BANNER CHƯƠNG ---------------- */}
    <div className="overflow-hidden rounded-xl border border-[#00758f]/40 bg-gradient-to-br from-[#062b36] via-[#0a4a5c] to-[#00758f] text-white shadow-lg">
      <div className="flex flex-wrap items-center gap-3 px-5 py-4">
        <Filter className="h-9 w-9 shrink-0 text-cyan-200" />
        <div>
          <div className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200">
            Head First SQL · 2nd Edition (Early Release) · Kimberly Fessel
          </div>
          <h1 className="font-sans text-lg font-bold leading-tight sm:text-xl">
            Chương 4 — Better WHERE Clauses: Filtering Rows (Mệnh đề WHERE tốt hơn: Lọc các hàng)
          </h1>
          <p className="mt-1 font-sans text-[12px] leading-relaxed text-cyan-100">
            Bản dịch tiếng Việt ĐẦY ĐỦ 62 trang sách: mọi console MySQL nguyên bản, bảng dữ liệu, bài Mài bút chì / Nam châm mã /
            Trò chuyện bên lò sưởi / Ô chữ SQLcross đều có lời giải bật–tắt được.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-white/20 sm:grid-cols-4">
        {[
          ['AND / OR', 'nối nhiều điều kiện'],
          ['IS NULL', 'tìm giá trị khuyết'],
          ['BETWEEN / LIKE', 'khoảng & mẫu chuỗi'],
          ['IN / NOT', 'tập hợp & phủ định'],
        ].map(([t, d]) => (
          <div key={t} className="bg-[#083949] px-4 py-2.5">
            <div className="font-mono text-[12px] font-bold text-cyan-200">{t}</div>
            <div className="font-sans text-[11px] text-cyan-100/90">{d}</div>
          </div>
        ))}
      </div>
    </div>

    <SQLCh4P1 showSolutions={showSolutions} />
    <div className="border-t-2 border-dashed border-stone-400" />
    <SQLCh4P2 showSolutions={showSolutions} />

    {/* ---------------- GHI CHÚ CHƯƠNG ---------------- */}
    <div className="rounded-lg border border-stone-300 bg-white p-5 shadow-2xs">
      <div className="mb-2 flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-wider text-[#00758f]">
        <Database className="h-4 w-4" /> Ghi nhớ nhanh cuối chương
      </div>
      <ul className="list-disc space-y-1.5 pl-5 font-sans text-[12.5px] leading-relaxed text-stone-700">
        <li>AND đòi hỏi TẤT CẢ điều kiện đúng; OR chỉ cần MỘT điều kiện đúng; thứ tự điều kiện không đổi kết quả.</li>
        <li>NULL không bằng gì cả — kể cả chính nó; luôn dùng IS NULL / IS NOT NULL, đừng dùng = NULL.</li>
        <li>BETWEEN gồm cả hai đầu mút và tương đương &gt;= / &lt;=; số hoặc văn bản nhỏ hơn phải đặt trước.</li>
        <li>LIKE kèm % (bao nhiêu ký tự cũng được) và _ (đúng một ký tự); mẫu luôn bọc trong nháy đơn kể cả với cột số.</li>
        <li>IN (tập giá trị) thay cho chuỗi OR dài; NOT đảo ngược kết quả và đi trước IN / BETWEEN / LIKE / IS NULL.</li>
      </ul>
    </div>
  </div>
);

export default SQLChapter4;
