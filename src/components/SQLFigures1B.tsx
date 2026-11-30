import React from 'react';

/* ==========================================================================
   SQL — CHƯƠNG 1 (BẢN ĐẦY ĐỦ): primitives trình bày trung thành sách
   Head First SQL 2nd Ed. — bong bóng thoại, ghi chú tay, bảng dữ liệu,
   dải mã, nam châm mã, trụ database, thẻ kiểu dữ liệu, ô chữ SQLcross…
   ========================================================================== */

export const HB = 'mt-2 text-xs leading-relaxed text-stone-700 font-sans'; // caption hình

/* ---------- bong bóng suy nghĩ ---------- */
export const Speech: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`relative mx-auto my-3 max-w-md rounded-[2rem] border-2 border-stone-700 bg-white px-6 py-4 text-center font-sans text-[13px] leading-relaxed text-stone-800 shadow-sm ${className}`}>
    {children}
    <span className="absolute -bottom-3 left-8 h-3 w-3 rounded-full border-2 border-stone-700 bg-white" />
    <span className="absolute -bottom-5 left-5 h-2 w-2 rounded-full border-2 border-stone-700 bg-white" />
  </div>
);

/* ---------- chữ viết tay chú thích ---------- */
export const Anno: React.FC<{ children: React.ReactNode; className?: string; arrow?: '↖' | '↗' | '↙' | '↘' | '↑' | '↓' | '←' | '→' }> = ({
  children,
  className = '',
  arrow,
}) => (
  <div className={`my-1 font-sans text-[11.5px] italic leading-snug text-stone-500 ${className}`}>
    {arrow && <span className="mr-1 not-italic text-stone-400">{arrow}</span>}
    {children}
  </div>
);

/* ---------- mảnh ghi chú viết tay (sticky note / sổ tay) ---------- */
export const HandNote: React.FC<{
  lines: string[];
  rotate?: number;
  tone?: 'yellow' | 'white' | 'grey';
  className?: string;
  spiral?: boolean;
}> = ({ lines, rotate = 0, tone = 'white', className = '', spiral = false }) => {
  const bg = tone === 'yellow' ? 'bg-[#fff6c9] border-[#d9b23c]' : tone === 'grey' ? 'bg-stone-100 border-stone-400' : 'bg-white border-stone-400';
  return (
    <div
      className={`relative rounded-sm border px-3 py-2 shadow-sm ${bg} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {spiral && (
        <span className="absolute -left-2 top-1 bottom-1 flex flex-col justify-between">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-stone-500" />
          ))}
        </span>
      )}
      {lines.map((l, i) => (
        <div key={i} className={`font-sans text-[11.5px] leading-snug text-stone-800 ${i === 0 ? 'font-bold text-[12.5px]' : ''}`}>
          {l}
        </div>
      ))}
    </div>
  );
};

/* ---------- bảng dữ liệu kiểu sách ---------- */
export const DataTable: React.FC<{
  name?: string;
  cols: string[];
  rows: (string | null)[][];
  className?: string;
  mono?: boolean;
  emptyStyle?: 'blank' | 'grey';
}> = ({ name, cols, rows, className = '', mono = false, emptyStyle = 'blank' }) => (
  <div className={`my-3 overflow-x-auto ${className}`}>
    {name && <div className="mb-1 text-center font-mono text-[13px] font-bold text-stone-800">{name}</div>}
    <table className="w-full border-collapse border border-stone-500 text-left font-sans text-[12px]">
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c} className="border border-stone-500 bg-stone-200 px-2 py-1.5 font-bold text-stone-800">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((cell, j) => (
              <td
                key={j}
                className={`border border-stone-500 px-2 py-1.5 align-top text-stone-800 ${mono ? 'font-mono text-[11.5px]' : ''} ${
                  cell === null ? (emptyStyle === 'grey' ? 'bg-stone-200' : 'bg-white') : ''
                }`}
              >
                {cell ?? ''}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ---------- dải mã lớn nền xám (kiểu sách) ---------- */
export const CodeStrip: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`my-2 inline-block bg-stone-200 px-4 py-2 font-mono text-[14px] font-bold tracking-wide text-stone-900 shadow-sm ${className}`}>
    {children}
  </div>
);

/* ---------- số bước tròn đen ---------- */
export const StepBadge: React.FC<{ n: number }> = ({ n }) => (
  <span className="mr-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-900 font-sans text-[13px] font-bold text-white">
    {n}
  </span>
);

/* ---------- mảnh nam châm mã ---------- */
export const Magnet: React.FC<{ children: React.ReactNode; rotate?: number; className?: string }> = ({ children, rotate = 0, className = '' }) => (
  <span
    className={`inline-block border border-stone-500 bg-white px-2.5 py-1 font-mono text-[11.5px] font-bold text-stone-900 shadow-[2px_2px_0_rgba(0,0,0,0.25)] ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    {children}
  </span>
);

/* ---------- chỗ trống chấm chấm ---------- */
export const Blank: React.FC<{ w?: string; filled?: string }> = ({ w = 'w-40', filled }) =>
  filled ? (
    <span className={`inline-block border-b border-dotted border-stone-500 px-1 font-sans text-[12px] font-bold italic text-[#00758f] ${w}`}>{filled}</span>
  ) : (
    <span className={`inline-block border-b border-dotted border-stone-500 ${w}`} />
  );

/* ---------- vòng tròn OK / Error ---------- */
export const CircleOK: React.FC<{ answer: 'ok' | 'err' }> = ({ answer }) => (
  <span className="inline-flex items-center gap-3 font-sans text-[12px] font-semibold text-stone-700">
    <span className={answer === 'ok' ? 'rounded-full border-2 border-stone-800 px-2 py-0.5' : ''}>OK</span>
    <span className={answer === 'err' ? 'rounded-full border-2 border-stone-800 px-2 py-0.5' : ''}>Error</span>
  </span>
);

/* ---------- trụ database ---------- */
export const DbCylinder: React.FC<{ name: string; children?: React.ReactNode; className?: string }> = ({ name, children, className = '' }) => (
  <div className={`relative mx-auto my-3 max-w-sm ${className}`}>
    <div className="relative border-2 border-stone-600 bg-white px-4 pb-4 pt-8 rounded-b-[3rem] rounded-t-[3rem]">
      <div className="absolute left-0 right-0 top-0 h-10 rounded-[50%] border-2 border-stone-600 bg-stone-100" />
      <div className="relative z-10 -mt-2 text-center font-mono text-[14px] font-bold text-stone-900">{name}</div>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  </div>
);

/* ---------- thẻ kiểu dữ liệu ---------- */
export const DataTypeCard: React.FC<{ name: string; value: string; children: React.ReactNode; valueClass?: string }> = ({
  name,
  value,
  children,
  valueClass = '',
}) => (
  <div className="flex-1 min-w-[150px]">
    <div className="mb-2 text-center font-mono text-[13px] font-bold text-stone-900">{name}</div>
    <div className={`mx-auto mb-2 w-fit bg-stone-300 px-4 py-2 font-mono text-[15px] font-bold text-stone-900 shadow-[3px_3px_0_rgba(0,0,0,0.2)] ${valueClass}`}>
      {value}
    </div>
    <div className="font-sans text-[11.5px] leading-snug text-stone-700">{children}</div>
  </div>
);

/* ---------- thẻ hộp công cụ ---------- */
export const ToolboxCard: React.FC<{ cmd: string; children: React.ReactNode; rotate?: number }> = ({ cmd, children, rotate = 0 }) => (
  <div className="border border-stone-600 bg-stone-100 px-3 py-2.5 shadow-md" style={{ transform: `rotate(${rotate}deg)` }}>
    <div className="mb-1 font-mono text-[12px] font-bold text-stone-900">{cmd}</div>
    <div className="font-sans text-[11.5px] leading-snug text-stone-700">{children}</div>
  </div>
);

/* ==========================================================================
   Ô CHỮ SQLcross — lưới 15×14 khớp đúng các từ đáp án của sách
   ========================================================================== */
interface CWWord {
  n?: number;
  word: string;
  r: number;
  c: number;
  dir: 'A' | 'D';
}
export const SQLCROSS_WORDS: CWWord[] = [
  { n: 1, word: 'DATABASE', r: 0, c: 2, dir: 'D' },
  { n: 2, word: 'COLUMN', r: 2, c: 7, dir: 'A' },
  { n: 2, word: 'CREATE', r: 2, c: 7, dir: 'D' },
  { n: 3, word: 'USE', r: 2, c: 10, dir: 'D' },
  { n: 4, word: 'VARCHAR', r: 3, c: 1, dir: 'A' },
  { n: 5, word: 'TABLE', r: 5, c: 1, dir: 'A' },
  { n: 6, word: 'DESC', r: 5, c: 11, dir: 'A' },
  { n: 6, word: 'DROP', r: 5, c: 11, dir: 'D' },
  { n: 7, word: 'SEMICOLON', r: 7, c: 6, dir: 'A' },
  { n: 8, word: 'INTEGER', r: 7, c: 9, dir: 'D' },
  { n: 9, word: 'DECIMAL', r: 10, c: 8, dir: 'A' },
  { n: 10, word: 'ROW', r: 13, c: 9, dir: 'A' },
];

export const Crossword: React.FC<{ solution?: boolean; className?: string }> = ({ solution = false, className = '' }) => {
  const R = 14;
  const C = 15;
  const cells: { letter?: string; n?: number }[][] = Array.from({ length: R }, () => Array.from({ length: C }, () => ({})));
  for (const w of SQLCROSS_WORDS) {
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === 'D' ? w.r + i : w.r;
      const c = w.dir === 'A' ? w.c + i : w.c;
      if (r < R && c < C) cells[r][c].letter = w.word[i];
    }
    cells[w.r][w.c].n = w.n;
  }
  return (
    <div className={`mx-auto my-3 w-fit bg-stone-300 p-4 ${className}`}>
      <div className="grid" style={{ gridTemplateColumns: `repeat(${C}, 22px)` }}>
        {cells.flatMap((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              className={`relative h-[22px] w-[22px] ${cell.letter ? 'border border-stone-400 bg-white' : ''}`}
            >
              {cell.n && <span className="absolute left-0.5 top-0 font-sans text-[7px] font-bold text-stone-700">{cell.n}</span>}
              {solution && cell.letter && (
                <span className="flex h-full w-full items-center justify-center font-sans text-[11px] font-bold text-stone-800">{cell.letter}</span>
              )}
            </div>
          )),
        )}
      </div>
    </div>
  );
};

export const SQLCROSS_ACROSS: [number, string][] = [
  [2, 'Mỗi danh mục dữ liệu tạo thành một ______ trong bảng của bạn.'],
  [4, 'Thứ chứa lượng dữ liệu văn bản co giãn được.'],
  [5, 'Cấu trúc tổ chức dữ liệu thành hàng và cột.'],
  [6, 'Dùng lệnh này để xem chi tiết bảng.'],
  [7, 'Kết thúc mọi câu lệnh SQL bằng thứ này.'],
  [9, 'Kiểu dữ liệu số dùng được cho giá tiền như 19.99.'],
  [10, 'Còn gọi là record, chứa thông tin của một phần tử.'],
];
export const SQLCROSS_DOWN: [number, string][] = [
  [1, 'Một ______ chứa các bảng và những cấu trúc SQL khác.'],
  [2, 'Từ khóa giúp bạn tạo DATABASE hoặc TABLE, đứng trước cả hai.'],
  [3, 'Lệnh giúp bạn chuyển vào một database.'],
  [6, 'Muốn bỏ bảng của bạn, dùng ______ TABLE.'],
  [8, 'Kiểu dữ liệu thích số nguyên (kể cả số âm!) nhưng không thích phân số.'],
];
