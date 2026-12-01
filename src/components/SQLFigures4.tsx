import React from 'react';

/* ==========================================================================
   SQL — CHƯƠNG 4: BETTER WHERE CLAUSES — FILTERING ROWS
   (Head First SQL, 2nd Edition — Early Release)
   Hình vẽ lại trung thành theo sách: nhân vật Abby/Josh nét mực, bong bóng
   suy nghĩ, console MySQL (kể cả bản mép rách), bảng dữ liệu, nam châm mã,
   mũi tên khoảng giá, cốc LIKE, ô chữ SQLcross, thẻ hộp công cụ…
   ========================================================================== */

export const HB4 = 'mt-2 text-xs leading-relaxed text-stone-700 font-sans';

/* ---------- nét mực: nhân vật (minh hoạ phong cách sách) ---------- */
type Pose =
  | 'arms-crossed' // Abby đứng khoanh tay (mở đầu chương)
  | 'tablet' // Abby cầm tablet
  | 'laptop' // Abby ngồi bên laptop
  | 'phone' // Abby cầm điện thoại
  | 'bench' // Abby ngồi ghế băng
  | 'board' // Abby chỉ bảng trắng
  | 'hips' // Abby chống tay hông (áo hồng)
  | 'lotus' // người ngồi thiền áo xanh
  | 'silhouette' // hình bóng đen
  | 'josh'; // Josh đeo tai nghe đỏ

const SHIRT: Record<Pose, string> = {
  'arms-crossed': '#d9c53a',
  tablet: '#d9c53a',
  laptop: '#d9c53a',
  phone: '#d9c53a',
  bench: '#e58fc2',
  board: '#3b3b3b',
  hips: '#e58fc2',
  lotus: '#1f6fd9',
  silhouette: '#111111',
  josh: '#ffffff',
};

export const InkPerson: React.FC<{ pose: Pose; className?: string; height?: number }> = ({
  pose,
  className = '',
  height = 190,
}) => {
  const shirt = SHIRT[pose];
  const ink = '#1c1c1c';
  const sil = pose === 'silhouette';
  const bodyFill = sil ? '#111' : '#fff';
  return (
    <svg
      viewBox="0 0 120 210"
      style={{ height }}
      className={`shrink-0 ${className}`}
      role="img"
      aria-label="minh hoạ nhân vật"
    >
      <g stroke={ink} strokeWidth="2.4" fill={bodyFill} strokeLinecap="round" strokeLinejoin="round">
        {pose === 'lotus' ? (
          <>
            {/* ngồi thiền xếp bằng */}
            <ellipse cx="60" cy="185" rx="42" ry="14" fill="#8a8a8a" />
            <path d="M38 178 q22 -14 44 0 q-10 10 -22 10 q-12 0 -22 -10z" fill="#8a8a8a" />
            <path d="M42 120 q18 -12 36 0 l4 46 q-22 12 -44 0z" fill={shirt} />
            <path d="M44 128 q-12 16 -6 30 q8 6 14 2" fill={shirt} />
            <path d="M76 128 q12 16 6 30 q-8 6 -14 2" fill={shirt} />
            <path d="M52 152 q8 8 16 0" fill="none" />
            <circle cx="60" cy="98" r="17" fill="#fff" />
            <path d="M43 96 q2 -22 17 -22 q15 0 17 22 q-4 -8 -8 -10 q-2 -6 -9 -6 q-7 0 -9 6 q-4 2 -8 10z" fill={ink} />
            <path d="M45 92 q-6 14 -2 26 M75 92 q6 14 2 26" fill="none" strokeWidth="2" />
          </>
        ) : pose === 'silhouette' ? (
          <>
            <circle cx="62" cy="34" r="16" fill="#111" />
            <path d="M50 46 q-8 30 -4 62 q2 22 8 40 l6 40 q2 8 8 8 q6 0 6 -10 l-2 -38 q10 -4 12 -18 q4 -34 -2 -66 q-2 -14 -14 -18z" fill="#111" />
            <path d="M56 148 l-4 44 q0 8 6 8 q6 0 7 -8 l3 -42z" fill="#111" />
          </>
        ) : (
          <>
            {/* đầu */}
            <circle cx="60" cy="30" r="15" fill="#fff" />
            {pose === 'josh' ? (
              <path d="M46 26 q4 -14 14 -14 q10 0 14 14 q-6 -6 -14 -6 q-8 0 -14 6z" fill={ink} />
            ) : (
              <path d="M45 30 q0 -20 15 -20 q15 0 15 20 q-3 -8 -7 -10 l-2 -4 q-6 4 -12 0 l-2 4 q-4 2 -7 10z" fill={ink} />
            )}
            {pose !== 'josh' && <path d="M45 28 q-4 26 2 40 M75 28 q4 26 -2 40" fill="none" strokeWidth="2" />}
            {(pose === 'tablet' || pose === 'phone' || pose === 'arms-crossed') && (
              <>
                <circle cx="54" cy="30" r="3.4" fill="none" strokeWidth="1.6" stroke="#b3202c" />
                <circle cx="66" cy="30" r="3.4" fill="none" strokeWidth="1.6" stroke="#b3202c" />
                <path d="M57.4 30 h5.2" strokeWidth="1.6" stroke="#b3202c" />
              </>
            )}
            {pose === 'josh' && (
              <>
                <path d="M45 26 q-4 8 0 12" fill="none" stroke="#c62828" strokeWidth="4" />
                <path d="M75 26 q4 8 0 12" fill="none" stroke="#c62828" strokeWidth="4" />
                <path d="M45 30 q15 -12 30 0" fill="none" stroke="#c62828" strokeWidth="4" />
              </>
            )}
            {/* thân */}
            {pose === 'arms-crossed' || pose === 'hips' ? (
              <>
                <path d="M46 46 q14 -6 28 0 l6 60 q-20 8 -40 0z" fill="#fff" />
                <path d="M48 50 q12 -4 24 0 l3 34 q-15 6 -30 0z" fill={shirt} stroke="none" />
                {pose === 'arms-crossed' ? (
                  <path d="M46 52 q-8 18 2 26 q10 6 24 2 M74 52 q8 18 -2 26 q-10 6 -24 2" fill="none" />
                ) : (
                  <path d="M46 52 q-10 16 -4 30 q4 6 8 4 M74 52 q10 16 4 30 q-4 6 -8 4" fill="none" />
                )}
                <path d="M50 106 l-4 62 q0 8 6 8 M70 106 l4 62 q0 8 -6 8" fill="none" />
                <path d="M46 176 q-2 8 6 8 M74 176 q2 8 -6 8" fill="none" />
              </>
            ) : pose === 'bench' ? (
              <>
                <path d="M48 46 q12 -6 24 0 l4 44 q-16 8 -32 0z" fill={shirt} />
                <path d="M48 52 q-10 14 -6 26 q4 8 10 8" fill="none" />
                <path d="M72 52 q10 14 6 26 q-4 8 -10 8" fill="none" />
                <path d="M46 90 q-6 22 4 34 l6 40 q2 8 8 8 M74 90 q8 22 0 34 l-2 40 q0 8 -8 8" fill="none" />
                <path d="M20 128 h80 M26 128 v40 M94 128 v40" stroke="#9a9a9a" strokeWidth="2" fill="none" />
              </>
            ) : pose === 'board' ? ( /* bảng trắng */
              <>
                <path d="M48 46 q12 -6 24 0 l4 56 q-16 8 -32 0z" fill={shirt} />
                <path d="M72 52 q18 -10 26 -22" fill="none" />
                <path d="M48 52 q-8 16 -2 28" fill="none" />
                <path d="M50 102 l-4 66 q0 8 6 8 M70 102 l4 66 q0 8 -6 8" fill="none" />
                <rect x="86" y="6" width="30" height="24" fill="#fff" strokeWidth="2" />
                <path d="M92 20 q4 -8 6 0 q3 8 6 0 M104 14 l6 8 M110 14 l-6 8" strokeWidth="1.4" fill="none" />
              </>
            ) : (
              <>
                {/* đứng thường: tablet / phone / laptop / josh */}
                <path d="M48 46 q12 -6 24 0 l4 58 q-16 8 -32 0z" fill={shirt} />
                {pose === 'tablet' && (
                  <>
                    <path d="M48 54 q-6 14 4 20 l14 6 M72 54 q6 14 -4 20 l-10 4" fill="none" />
                    <rect x="58" y="72" width="26" height="18" rx="2" fill="#cfcfcf" transform="rotate(-12 71 81)" />
                  </>
                )}
                {pose === 'phone' && (
                  <>
                    <path d="M48 54 q-6 16 2 24 l10 4 M72 54 q8 12 2 22 l-8 2" fill="none" />
                    <rect x="58" y="66" width="10" height="16" rx="2" fill="#e8e8e8" />
                  </>
                )}
                {pose === 'laptop' && (
                  <>
                    <path d="M48 54 q-8 14 -2 24 l12 4 M72 54 q8 14 2 24 l-12 4" fill="none" />
                    <rect x="46" y="80" width="30" height="4" fill="#9a9a9a" />
                    <rect x="50" y="66" width="22" height="14" fill="#cfcfcf" transform="rotate(-8 61 73)" />
                  </>
                )}
                {pose === 'josh' && (
                  <>
                    <path d="M48 54 q-8 16 -2 26 l10 6 M72 54 q8 16 2 26 l-10 6" fill="none" />
                    <rect x="52" y="82" width="24" height="16" rx="2" fill="#dcdcdc" transform="rotate(8 64 90)" />
                    <path d="M40 60 q-8 22 2 40" fill="none" strokeWidth="6" stroke="#333" />
                  </>
                )}
                <path d="M50 104 l-4 66 q0 8 6 8 M70 104 l4 66 q0 8 -6 8" fill="none" />
                <path d="M46 178 q-2 8 6 8 M74 178 q2 8 -6 8" fill="none" />
              </>
            )}
          </>
        )}
      </g>
      {pose === 'hips' && <rect x="0" y="196" width="120" height="10" fill="#7ed957" opacity="0.85" stroke="none" />}
      {pose === 'bench' && <rect x="14" y="196" width="92" height="8" fill="#7ed957" opacity="0.85" stroke="none" />}
    </svg>
  );
};

/* ---------- bong bóng suy nghĩ (mây) ---------- */
export const Thought: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`relative rounded-[2.2rem] border-2 border-stone-800 bg-white px-5 py-3.5 text-center font-sans text-[12.5px] font-semibold leading-relaxed text-stone-800 shadow-sm ${className}`}>
    {children}
    <span className="absolute -left-4 top-4 h-3 w-3 rounded-full border-2 border-stone-800 bg-white" />
    <span className="absolute -left-7 top-2 h-2 w-2 rounded-full border-2 border-stone-800 bg-white" />
  </div>
);

/* ---------- cảnh nhân vật + bong bóng ---------- */
export const PersonScene: React.FC<{
  pose: Pose;
  bubble: React.ReactNode;
  side?: 'left' | 'right';
  caption?: React.ReactNode;
  height?: number;
}> = ({ pose, bubble, side = 'right', caption, height = 190 }) => (
  <figure className="my-4">
    <div className={`flex items-start gap-4 ${side === 'right' ? 'flex-row' : 'flex-row-reverse'}`}>
      <InkPerson pose={pose} height={height} />
      <div className="flex-1 pt-2">
        <Thought>{bubble}</Thought>
        {caption && <div className={HB4}>{caption}</div>}
      </div>
    </div>
  </figure>
);

/* ---------- console MySQL (bản thường + bản mép rách) ---------- */
export type ConsoleLine = { t: string; kind?: 'cmd' | 'out' | 'err' };

export const Console4: React.FC<{ lines: ConsoleLine[]; torn?: boolean; className?: string }> = ({
  lines,
  torn = false,
  className = '',
}) => (
  <div className={`my-3 ${className}`}>
    <div className="overflow-hidden rounded-t-md border-2 border-stone-500 shadow-sm" style={torn ? { clipPath: 'polygon(0 0, 100% 0, 100% 96%, 94% 100%, 88% 96%, 82% 100%, 76% 96%, 70% 100%, 64% 96%, 58% 100%, 52% 96%, 46% 100%, 40% 96%, 34% 100%, 28% 96%, 22% 100%, 16% 96%, 10% 100%, 4% 96%, 0 100%)' } : undefined}>
      <div className="border-b border-stone-400 bg-white px-3 py-1.5 font-sans text-[11px] font-bold text-stone-700">
        SQL RDBMS console
      </div>
      <div className="bg-[#5a5a5a] px-4 py-3 font-mono text-[12px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i} className={l.kind === 'cmd' ? 'text-white' : l.kind === 'err' ? 'text-[#ffb4a8]' : 'text-[#e8e8e8]'}>
            {l.t}
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- dòng mã có đoạn bôi sáng ---------- */
export const CodeLine4: React.FC<{ parts: (string | { hl: string })[]; big?: boolean; className?: string }> = ({
  parts,
  big = false,
  className = '',
}) => (
  <div className={`whitespace-pre-wrap font-mono font-bold text-stone-900 ${big ? 'text-[15px] sm:text-[17px]' : 'text-[13px]'} ${className}`}>
    {parts.map((p, i) =>
      typeof p === 'string' ? (
        <span key={i}>{p}</span>
      ) : (
        <span key={i} className="bg-stone-300/90 px-1 py-0.5 box-decoration-clone">
          {p.hl}
        </span>
      ),
    )}
  </div>
);

/* ---------- ghi chú tay kèm mũi tên ---------- */
export const Hand4: React.FC<{ children: React.ReactNode; className?: string; arrow?: string }> = ({
  children,
  className = '',
  arrow,
}) => (
  <div className={`font-sans text-[11.5px] italic leading-snug text-stone-500 ${className}`}>
    {arrow && <span className="mr-1 not-italic text-stone-400">{arrow}</span>}
    {children}
  </div>
);

/* ---------- ngoặc nhọn dọc chú thích ---------- */
export const BraceNote: React.FC<{ children: React.ReactNode; side?: 'left' | 'right'; className?: string }> = ({
  children,
  side = 'right',
  className = '',
}) => (
  <div className={`flex items-center gap-2 ${side === 'left' ? 'flex-row-reverse' : ''} ${className}`}>
    <svg viewBox="0 0 14 80" className="h-16 w-3 shrink-0 text-stone-500" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M11 2 q-6 4 -4 18 q1 12 -6 20 q7 8 6 20 q-2 14 4 18" strokeLinecap="round" />
    </svg>
    <div className="font-sans text-[11.5px] italic leading-snug text-stone-500">{children}</div>
  </div>
);

/* ---------- các dòng chấm chấm để trả lời ---------- */
export const DotLines: React.FC<{ n?: number; className?: string }> = ({ n = 3, className = '' }) => (
  <div className={`my-2 space-y-4 ${className}`}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} className="border-b border-dotted border-stone-500" />
    ))}
  </div>
);

/* ---------- lời giải viết tay trên dòng chấm ---------- */
export const HandAnswer: React.FC<{ lines: string[]; note?: React.ReactNode; notePos?: 'left' | 'right' | 'below' }> = ({
  lines,
  note,
  notePos = 'below',
}) => (
  <div className="my-3">
    <div className="flex items-end gap-3">
      {note && notePos === 'left' && <Hand4 className="max-w-[40%] shrink-0 pb-1">{note}</Hand4>}
      <div className="flex-1 space-y-1">
        {lines.map((l, i) => (
          <div key={i} className="border-b border-dotted border-stone-400 pb-0.5 font-mono text-[12px] font-bold italic text-stone-800">
            {l}
          </div>
        ))}
      </div>
      {note && notePos === 'right' && <Hand4 className="max-w-[40%] shrink-0 pb-1">{note}</Hand4>}
    </div>
    {note && notePos === 'below' && <Hand4 className="mt-1 text-center">{note}</Hand4>}
  </div>
);

/* ---------- bảng boosts dùng chung ---------- */
export const BOOSTS_ROWS: (string | null)[][] = [
  ['chia seeds', 'Healthy Fats', '0.30', '135', '9', 'Rich in omega-3 fatty acids'],
  ['flaxseeds', 'Healthy Fats', null, '120', '12', 'Rich in omega-3 fatty acids'],
  ['matcha', 'Antioxidant', '0.50', '3', '1', 'Antioxidants, mild caffeine boost'],
  ['ginger', 'Spices', '0.10', '5', '1', 'Anti-inflammatory'],
  ['protein power', 'Protein', '1.00', '120', '2', 'Concentrated source of protein'],
  ['turmeric', 'Spices', '0.25', '30', '1', 'Anti-inflammatory, antioxidants'],
  ['honey', null, '0.20', '65', '0', 'Natural sweetener'],
  ['cinnamon', 'Spices', '0.05', '5', '0', 'Anti-inflammatory, antioxidants'],
];
export const BOOSTS_COLS = ['name', 'category', 'price', 'calories', 'fat_g', 'benefits'];

export const SELECTED_BOOSTS_ROWS: (string | null)[][] = [
  ['chia seeds', 'Healthy Fats', '0.30', '135', '9', 'Rich in omega-3 fatty acids'],
  ['protein power', 'Protein', '1.00', '120', '2', 'Concentrated source of protein'],
  ['turmeric', 'Spices', '0.25', '30', '1', 'Anti-inflammatory, antioxidants'],
  ['honey', null, '0.20', '65', '0', 'Natural sweetener'],
];

/* ---------- nam châm mã ---------- */
export const Magnet4: React.FC<{ children: React.ReactNode; rotate?: number; className?: string }> = ({
  children,
  rotate = 0,
  className = '',
}) => (
  <span
    className={`inline-block border-2 border-stone-700 bg-white px-2.5 py-1 font-mono text-[11.5px] font-bold text-stone-900 shadow-[3px_3px_0_rgba(0,0,0,0.28)] ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    {children}
  </span>
);

/* ---------- mũi tên khoảng giá (BETWEEN) ---------- */
export const PriceArrow: React.FC = () => (
  <figure className="my-4 overflow-x-auto">
    <svg viewBox="0 0 660 130" className="min-w-[560px] w-full">
      {/* dải bôi sáng 0.20 – 0.50 */}
      <rect x="245" y="52" width="150" height="34" fill="#c9c9c9" opacity="0.8" />
      {/* mũi tên hai đầu */}
      <path d="M60 69 H600" stroke="#111" strokeWidth="16" />
      <path d="M34 69 l30 -18 v36 z" fill="#111" />
      <path d="M626 69 l-30 -18 v36 z" fill="#111" />
      {/* vạch mốc */}
      {[
        { x: 90, label: '$0.05' },
        { x: 245, label: '$0.20' },
        { x: 395, label: '$0.50' },
        { x: 590, label: '$1.00' },
      ].map((m) => (
        <g key={m.label}>
          <line x1={m.x} y1="61" x2={m.x} y2="77" stroke="#fff" strokeWidth="2" />
          <text x={m.x} y="95" textAnchor="middle" className="font-mono" fontSize="13" fontWeight="bold" fill="#111">
            {m.label}
          </text>
        </g>
      ))}
      <text x="480" y="72" fontSize="13" fontWeight="bold" fill="#fff" className="font-mono">
        price
      </text>
      {/* nhãn nguyên liệu */}
      <text x="120" y="42" fontSize="11" fill="#333" className="font-sans" transform="rotate(-6 120 42)">cinnamon</text>
      <text x="112" y="116" fontSize="11" fill="#333" className="font-sans" transform="rotate(4 112 116)">ginger</text>
      <text x="262" y="42" fontSize="11" fill="#333" className="font-sans">honey</text>
      <text x="315" y="40" fontSize="11" fill="#333" className="font-sans" transform="rotate(-4 315 40)">chia seeds</text>
      <text x="258" y="116" fontSize="11" fill="#333" className="font-sans">turmeric</text>
      <text x="352" y="116" fontSize="11" fill="#333" className="font-sans" transform="rotate(3 352 116)">matcha</text>
      <text x="560" y="42" fontSize="11" fill="#333" className="font-sans" transform="rotate(-5 560 42)">protein power</text>
    </svg>
    <figcaption className={HB4}>
      Trục giá của bảng boosts: dải bôi sáng là khoảng $0.20 – $0.50 mà truy vấn giữa hai trang chọn ra.
    </figcaption>
  </figure>
);

/* ---------- thẻ ký tự đại diện % và _ ---------- */
export const WildcardTile: React.FC<{ ch: '%' | '_' }> = ({ ch }) => (
  <div className="inline-flex h-24 w-24 items-center justify-center bg-stone-300 shadow-sm">
    {ch === '%' ? (
      <span className="font-sans text-[54px] font-bold leading-none text-stone-900">%</span>
    ) : (
      <span className="block h-2.5 w-14 bg-stone-900" />
    )}
  </div>
);

/* ---------- cốc nước smoothie gắn nhãn LIKE ---------- */
export const LikeCup: React.FC<{ pattern: string[]; className?: string }> = ({ pattern, className = '' }) => (
  <svg viewBox="0 0 120 150" className={`h-36 ${className}`} aria-label="cốc smoothie">
    <path d="M28 18 L38 138 q1 6 22 6 q21 0 22 -6 L92 18" fill="#fff" stroke="#1c1c1c" strokeWidth="2.4" strokeLinejoin="round" />
    <ellipse cx="60" cy="18" rx="32" ry="8" fill="#fff" stroke="#1c1c1c" strokeWidth="2.4" />
    <path d="M40 96 q20 8 40 0 l-2 40 q-1 6 -18 6 q-17 0 -18 -6z" fill="#e8e8e8" stroke="#1c1c1c" strokeWidth="1.6" />
    {pattern.map((p, i) => (
      <g key={i}>
        <rect x="38" y={40 + i * 20} width="44" height="14" fill="#d6d6d6" />
        <text x="60" y={50.5 + i * 20} textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="bold" fill="#222">
          {p}
        </text>
      </g>
    ))}
  </svg>
);

/* ---------- ô chữ SQLcross chương 4 ---------- */
type CW4 = { dir: 'A' | 'D'; row: number; col: number; num: number; word: string };
const CW4_WORDS: CW4[] = [
  { dir: 'A', row: 1, col: 1, num: 1, word: 'BETWEEN' },
  { dir: 'A', row: 2, col: 7, num: 4, word: 'OR' },
  { dir: 'A', row: 8, col: 2, num: 8, word: 'UNDERSCORE' },
  { dir: 'A', row: 10, col: 2, num: 9, word: 'LIKE' },
  { dir: 'A', row: 12, col: 4, num: 10, word: 'ANYALL' },
  { dir: 'D', row: 1, col: 4, num: 2, word: 'WILDCARD' },
  { dir: 'D', row: 1, col: 7, num: 3, word: 'NOTIN' },
  { dir: 'D', row: 3, col: 2, num: 5, word: 'NOTEQUAL' },
  { dir: 'D', row: 4, col: 6, num: 6, word: 'ZERO' },
  { dir: 'D', row: 7, col: 9, num: 7, word: 'NOTNULL' },
];
const CW4_ROWS = 13;
const CW4_COLS = 11;

export const Crossword4: React.FC<{ solution?: boolean; className?: string }> = ({ solution = false, className = '' }) => {
  const cells = new Map<string, { letter?: string; num?: number }>();
  for (const w of CW4_WORDS) {
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === 'A' ? w.row : w.row + i;
      const c = w.dir === 'A' ? w.col + i : w.col;
      const key = `${r},${c}`;
      const cur = cells.get(key) ?? {};
      cells.set(key, { letter: w.word[i], num: i === 0 ? w.num : cur.num });
    }
  }
  return (
    <div className={`my-4 flex justify-center ${className}`}>
      <div className="bg-stone-300/80 p-4 sm:p-6">
        <div
          className="grid gap-0"
          style={{ gridTemplateColumns: `repeat(${CW4_COLS}, minmax(20px, 34px))`, gridTemplateRows: `repeat(${CW4_ROWS}, minmax(20px, 34px))` }}
        >
          {Array.from({ length: CW4_ROWS * CW4_COLS }).map((_, i) => {
            const r = Math.floor(i / CW4_COLS) + 1;
            const c = (i % CW4_COLS) + 1;
            const cell = cells.get(`${r},${c}`);
            return (
              <div key={i} className={`relative ${cell ? 'border-2 border-stone-800 bg-white' : ''}`}>
                {cell?.num && (
                  <span className="absolute left-0.5 top-0 font-sans text-[8px] font-bold leading-none text-stone-800">{cell.num}</span>
                )}
                {solution && cell?.letter && (
                  <span className="flex h-full w-full items-center justify-center font-sans text-[13px] font-bold text-stone-900 sm:text-[15px]">
                    {cell.letter}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const SQLCROSS4_ACROSS: [number, string][] = [
  [1, 'Từ khóa này tương đương với việc dùng hai câu so sánh, một với >= và một với <=.'],
  [4, 'Để lấy các hàng có giá dưới $0.50 hoặc thuộc nhóm “Antioxidant”, hãy dùng cái này trong WHERE.'],
  [8, 'Ký tự đại diện này thay cho đúng một ký tự.'],
  [9, 'Từ khóa này rất hợp để tìm mọi tên bắt đầu bằng chữ cái “J”.'],
  [10, 'Các hàng khớp ______ điều kiện nối bằng OR; các hàng khớp ______ điều kiện nối bằng AND. (2 từ)'],
];
export const SQLCROSS4_DOWN: [number, string][] = [
  [2, 'Dùng một trong những thứ này để tìm mẫu chuỗi với LIKE.'],
  [3, '______ bảo đảm giá trị cột của bạn không nằm trong tập hợp được đưa ra. (2 từ)'],
  [5, 'Để rút gọn WHERE NOT col = ‘example’, hãy chuyển sang ký hiệu này. (2 từ)'],
  [6, 'Số ký tự chưa biết ít nhất mà % có thể thay thế khi dùng với LIKE.'],
  [7, 'Để tránh giá trị khuyết thiếu trong một cột nhất định, hãy dùng toán tử đặc biệt IS ______. (2 từ)'],
];

/* ---------- thẻ ghi chú hộp công cụ ---------- */
export const ToolboxNote4: React.FC<{ cmd: string; children: React.ReactNode; rotate?: number; className?: string }> = ({
  cmd,
  children,
  rotate = 0,
  className = '',
}) => (
  <div
    className={`border-2 border-stone-700 bg-stone-200 px-3.5 py-3 shadow-[4px_4px_0_rgba(0,0,0,0.25)] ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <div className="font-mono text-[12.5px] font-bold text-stone-900">{cmd}</div>
    <div className="mt-1 font-sans text-[11.5px] leading-snug text-stone-800">{children}</div>
  </div>
);

/* ---------- hộp thoại Fireside hai cột ---------- */
export const FiresideRow: React.FC<{ left?: React.ReactNode; right?: React.ReactNode }> = ({ left, right }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <div className="font-serif text-[13.5px] leading-relaxed text-stone-800">{left ?? ''}</div>
    <div className="font-serif text-[13.5px] leading-relaxed text-stone-800">{right ?? ''}</div>
  </div>
);

/* ---------- hàng điều kiện → kết quả (hình AND/OR) ---------- */
export const CondRow: React.FC<{
  cond: string;
  op: 'AND' | 'OR';
  cond2: string;
  result: string | null;
  noteAbove?: React.ReactNode;
}> = ({ cond, op, cond2, result, noteAbove }) => (
  <div className="my-2">
    {noteAbove && <Hand4 className="mb-0.5 text-center">{noteAbove}</Hand4>}
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <div className="font-mono text-[12.5px] font-bold text-stone-900">
        WHERE {cond} <span className="text-[13px]">{op}</span> {cond2};
      </div>
      <div className={`font-mono text-[12.5px] font-bold ${result ? 'text-stone-900' : 'text-stone-400'}`}>
        {result ?? 'no results'}
      </div>
    </div>
  </div>
);
