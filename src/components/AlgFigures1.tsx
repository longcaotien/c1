import React from 'react';

const INK = '#1c1917';
const GOLD = '#e8c56a';
const GOLD_D = '#b8912f';
const GRAY = '#d6d3d1';
const GRAY_D = '#78716c';
const TXT: React.CSSProperties = { fontFamily: 'ui-sans-serif, system-ui, sans-serif', fontSize: 10.5, fill: '#57534e' };

/* tháp đĩa: count đĩa, đĩa dưới rộng nhất */
const Tower: React.FC<{
  cx: number;
  baseY: number;
  count: number;
  maxW?: number;
  fill?: string;
  stroke?: string;
  bottomGold?: boolean;
  h?: number;
}> = ({ cx, baseY, count, maxW = 84, fill = GRAY, stroke = GRAY_D, bottomGold = false, h = 7 }) => (
  <g>
    {Array.from({ length: count }, (_, i) => {
      const idx = count - 1 - i; // 0 = đĩa dưới cùng
      const w = maxW * ((idx + 2) / (count + 1));
      const isGold = bottomGold && idx === 0;
      return (
        <rect
          key={i}
          x={cx - w / 2}
          y={baseY - (idx + 1) * h}
          width={w}
          height={h - 1.2}
          rx={2}
          fill={isGold ? GOLD : fill}
          stroke={isGold ? GOLD_D : stroke}
          strokeWidth={0.8}
        />
      );
    })}
  </g>
);

const Pegs: React.FC<{ xs: number[]; baseY: number; pegH?: number; w?: number }> = ({ xs, baseY, pegH = 62, w = 150 }) => (
  <g stroke={INK} strokeWidth={2} fill="none">
    <line x1={xs[0] - w / 2} y1={baseY} x2={xs[2] + w / 2} y2={baseY} />
    {xs.map((x, i) => (
      <line key={i} x1={x} y1={baseY} x2={x} y2={baseY - pegH} strokeWidth={1.6} />
    ))}
  </g>
);

/* ============ Hình 1.1: câu đố Tower of Hanoi ============ */
export const Fig1_1: React.FC = () => (
  <svg viewBox="0 0 460 170" className="mx-auto w-full max-w-[460px]">
    <Pegs xs={[90, 230, 370]} baseY={70} />
    <Tower cx={90} baseY={70} count={9} fill={GOLD} stroke={GOLD_D} />
    <path d="M 230 84 l -7 -0 l 7 0 z" fill="none" />
    <g fill="#8fce9f" stroke="#5da871" strokeWidth={1}>
      <path d="M 222 84 h 16 v 14 h 8 l -16 16 l -16 -16 h 8 z" />
    </g>
    <Pegs xs={[90, 230, 370]} baseY={160} />
    <Tower cx={370} baseY={160} count={9} fill={GOLD} stroke={GOLD_D} />
  </svg>
);

/* ============ Hình 1.2: thuật toán Hanoi — 4 bước, chỉ để ý đĩa dưới cùng ============ */
export const Fig1_2: React.FC = () => {
  const arrow = (x: number, y: number, dir: 'r' | 'd' | 'l', label?: string) => {
    const d =
      dir === 'r'
        ? `M ${x} ${y} h 34 m 0 0 l -7 -4 m 7 4 l -7 4`
        : dir === 'l'
        ? `M ${x} ${y} h -34 m 0 0 l 7 -4 m -7 4 l 7 4`
        : `M ${x} ${y} v 26 m 0 0 l -4 -7 m 4 7 l 4 -7`;
    return (
      <g key={`${x}-${y}`} stroke={GRAY_D} strokeWidth={1.6} fill="none">
        <path d={d} />
        {label && (
          <text x={x + (dir === 'd' ? 8 : 0)} y={y + (dir === 'd' ? 16 : -5)} style={TXT} textAnchor={dir === 'd' ? 'start' : 'middle'}>
            {label}
          </text>
        )}
      </g>
    );
  };
  return (
    <svg viewBox="0 0 470 200" className="mx-auto w-full max-w-[470px]">
      {/* bước 1: tháp n đĩa ở src, đĩa lớn nhất tô vàng */}
      <Pegs xs={[30, 90, 150]} baseY={70} pegH={44} w={140} />
      <Tower cx={30} baseY={70} count={8} bottomGold h={5.5} maxW={62} />
      {arrow(170, 40, 'r', 'đệ quy')}
      {/* bước 2: n−1 đĩa ở tmp, đĩa lớn nhất nằm lại src */}
      <Pegs xs={[260, 320, 380]} baseY={70} pegH={44} w={140} />
      <Tower cx={320} baseY={70} count={7} h={5.5} maxW={54} />
      <rect x={260 - 31} y={70 - 5.5} width={62} height={4.3} rx={2} fill={GOLD} stroke={GOLD_D} strokeWidth={0.8} />
      {arrow(420, 90, 'd')}
      {/* bước 3: đĩa lớn nhất đã sang dst, n−1 đĩa còn ở tmp */}
      <Pegs xs={[260, 320, 380]} baseY={180} pegH={44} w={140} />
      <Tower cx={320} baseY={180} count={7} h={5.5} maxW={54} />
      <rect x={380 - 31} y={180 - 5.5} width={62} height={4.3} rx={2} fill={GOLD} stroke={GOLD_D} strokeWidth={0.8} />
      {arrow(240, 150, 'l', 'đệ quy')}
      {/* bước 4: tháp hoàn chỉnh tại dst, đĩa vàng dưới cùng */}
      <Pegs xs={[30, 90, 150]} baseY={180} pegH={44} w={140} />
      <Tower cx={150} baseY={180} count={8} bottomGold h={5.5} maxW={62} />
    </svg>
  );
};

/* ============ Hình 1.3: trường hợp cơ sở trống rỗng (n = 0) ============ */
export const Fig1_3: React.FC = () => (
  <svg viewBox="0 0 460 90" className="mx-auto w-full max-w-[460px]">
    <Pegs xs={[90, 230, 370]} baseY={78} pegH={62} />
  </svg>
);

/* ============ Hình 1.5: ví dụ mergesort trên SORTINGEXAMPLE ============ */
export const Fig1_5: React.FC = () => {
  const rows: { label: string; letters: string[]; split?: number; hl?: 'L' | 'R' }[] = [
    { label: 'Input:', letters: 'SORTINGEXAMPLE'.split('') },
    { label: 'Divide:', letters: 'SORTINGEXAMPLE'.split(''), split: 6 },
    { label: 'Recurse Left:', letters: 'INORSTGEXAMPLE'.split(''), hl: 'L' },
    { label: 'Recurse Right:', letters: 'INORSTAEGLMPX'.split(''), hl: 'R' },
    { label: 'Merge:', letters: 'AEGILMNOPRSTX'.split('') },
  ];
  const bw = 21;
  const x0 = 118;
  return (
    <svg viewBox="0 0 430 130" className="mx-auto w-full max-w-[430px]">
      {rows.map((r, ri) => {
        const y = 10 + ri * 23;
        return (
          <g key={ri}>
            <text x={112} y={y + 13} style={TXT} textAnchor="end" fontWeight={700}>
              {r.label}
            </text>
            {r.letters.map((ch, ci) => {
              const inL = ci < 6;
              const hl = r.hl === 'L' ? inL : r.hl === 'R' ? !inL : false;
              return (
                <g key={ci}>
                  <rect
                    x={x0 + ci * bw}
                    y={y}
                    width={bw - 2}
                    height={17}
                    fill={hl ? '#dbeafe' : '#ffffff'}
                    stroke={hl ? '#2456a6' : '#a8a29e'}
                    strokeWidth={0.9}
                  />
                  <text
                    x={x0 + ci * bw + (bw - 2) / 2}
                    y={y + 12.5}
                    style={{ fontFamily: 'ui-monospace, monospace', fontSize: 10.5, fill: INK }}
                    textAnchor="middle"
                  >
                    {ch}
                  </text>
                </g>
              );
            })}
            {r.split !== undefined && (
              <line
                x1={x0 + r.split * bw - 1}
                y1={y - 3}
                x2={x0 + r.split * bw - 1}
                y2={y + 20}
                stroke="#b8291d"
                strokeWidth={1.4}
                strokeDasharray="3 2"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const ALG_FIGURES_1: Record<string, React.FC> = {
  fig1_1: Fig1_1,
  fig1_2: Fig1_2,
  fig1_3: Fig1_3,
  fig1_5: Fig1_5,
};
