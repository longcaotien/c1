import React from 'react';

const INK = '#1c1917';
const RED = '#b8291d';
const MONO: React.CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 13, fill: INK };
const MONO_S: React.CSSProperties = { ...MONO, fontSize: 11 };
const TXT: React.CSSProperties = { fontFamily: 'ui-sans-serif, system-ui, sans-serif', fontSize: 11, fill: '#57534e' };

/* ============ Hình 0.1: nhân dọc (kiểm tra chia 9) + nhân dạng lưới, 934 × 314 = 293276 ============ */
export const Fig0_1: React.FC = () => {
  const cells: [string, string][][] = [
    [['2', '7'], ['0', '9'], ['1', '2']],
    [['0', '9'], ['0', '3'], ['0', '4']],
    [['3', '6'], ['1', '2'], ['1', '6']],
  ];
  const g = 46;
  const x0 = 380;
  const y0 = 40;
  return (
    <svg viewBox="0 0 660 250" className="mx-auto w-full max-w-[660px]">
      {/* ---- trái: nhân dọc ---- */}
      <g stroke={INK} strokeWidth={1.3} fill="none">
        <text x="120" y="40" style={MONO}>9 3 4</text>
        <text x="196" y="40" style={MONO_S}>| 7</text>
        <text x="120" y="62" style={MONO}>3 1 4</text>
        <text x="196" y="62" style={MONO_S}>| 8</text>
        <line x1="112" y1="72" x2="228" y2="72" />
        <text x="120" y="94" style={MONO}>3 7 3 6</text>
        <text x="102" y="116" style={MONO}>9 3 4</text>
        <text x="84" y="138" style={MONO}>2 8 0 2</text>
        <line x1="76" y1="148" x2="228" y2="148" />
        <text x="84" y="170" style={MONO}>2 9 3 2 7 6</text>
        <text x="196" y="170" style={MONO_S}>| 2</text>
      </g>
      <text x="84" y="196" style={TXT}>
        nhân dọc: 934×4, 934×1, 934×3 rồi cộng dồn
      </text>
      <text x="84" y="212" style={TXT}>
        cột phải: kiểm tra lỗi “casting out nines” (7·8 ≡ 2 mod 9)
      </text>
      {/* ---- phải: lattice ---- */}
      <g>
        {[0, 1, 2].map((c) => (
          <text key={`t${c}`} x={x0 + c * g + g / 2 - 4} y={y0 - 8} style={MONO}>
            {['9', '3', '4'][c]}
          </text>
        ))}
        {[0, 1, 2].map((r) => (
          <text key={`l${r}`} x={x0 - 18} y={y0 + r * g + g / 2 + 4} style={MONO}>
            {['3', '1', '4'][r]}
          </text>
        ))}
        {cells.map((row, r) =>
          row.map((cell, c) => {
            const x = x0 + c * g;
            const y = y0 + r * g;
            return (
              <g key={`${r}-${c}`} stroke={INK} strokeWidth={1.1} fill="none">
                <rect x={x} y={y} width={g} height={g} />
                <line x1={x} y1={y + g} x2={x + g} y2={y} />
                <text x={x + 8} y={y + 18} style={MONO_S} stroke="none">
                  {cell[0]}
                </text>
                <text x={x + g - 16} y={y + g - 8} style={MONO_S} stroke="none">
                  {cell[1]}
                </text>
              </g>
            );
          })
        )}
        <text x={x0} y={y0 + 3 * g + 22} style={MONO}>
          2 9 3 2 7 6
        </text>
        <text x={x0} y={y0 + 3 * g + 40} style={TXT}>
          cộng theo các đường chéo → 293276
        </text>
      </g>
    </svg>
  );
};

/* ============ Hình 0.2: phép tính của Eutocius chuyển sang ký hiệu hiện đại ============ */
export const Fig0_2: React.FC = () => {
  const rows = [
    '1000000',
    '100000',
    '72125',
    '100000',
    '17512½',
    '77000',
    '4900',
    '1484¼',
    '2200',
    '144⅛',
    '126',
    '12½',
    '8¼',
    '¹⁄₆₄',
  ];
  const y0 = 46;
  const lh = 15;
  return (
    <svg viewBox="0 0 320 300" className="mx-auto w-full max-w-[320px]">
      <g stroke={INK} strokeWidth={1.2} fill="none">
        <text x="150" y="20" style={MONO}>1178⅛</text>
        <text x="136" y="36" style={MONO}>× 1178⅛</text>
        <line x1="130" y1="42" x2="230" y2="42" />
      </g>
      {rows.map((r, i) => (
        <text key={i} x="210" y={y0 + i * lh} style={MONO_S} textAnchor="end">
          {r}
        </text>
      ))}
      {/* ba ngoặc nhọn nhóm các tích riêng phần */}
      {[
        [0, 3],
        [4, 8],
        [9, 13],
      ].map(([a, b], i) => {
        const yA = y0 + a * lh - 10;
        const yB = y0 + b * lh - 2;
        const x = 222;
        const mid = (yA + yB) / 2;
        return (
          <path
            key={i}
            d={`M ${x} ${yA} C ${x + 7} ${yA}, ${x + 5} ${mid - 4}, ${x + 5} ${mid - 2} C ${x + 5} ${mid}, ${x + 7} ${mid}, ${x + 9} ${mid} C ${x + 7} ${mid}, ${x + 5} ${mid}, ${x + 5} ${mid + 2} C ${x + 5} ${mid + 4}, ${x + 7} ${yB}, ${x} ${yB}`}
            fill="none"
            stroke={INK}
            strokeWidth={1.1}
          />
        );
      })}
      <g stroke={INK} strokeWidth={1.2} fill="none">
        <line x1="110" y1={y0 + 14 * lh - 4} x2="230" y2={y0 + 14 * lh - 4} />
        <text x="96" y={y0 + 14 * lh + 12} style={MONO}>
          summa 1373877 ¹⁄₆₄
        </text>
      </g>
    </svg>
  );
};

/* ============ Hình 0.3: PeasantMultiply + bảng vết x / y / prod ============ */
export const Fig0_3: React.FC = () => (
  <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
    <div className="rounded border border-stone-500 bg-white px-4 py-2.5 font-mono text-[12px] leading-[1.6] text-stone-800 shrink-0">
      <div className="underline font-semibold">PeasantMultiply(x, y):</div>
      <div className="pl-4">prod ← 0</div>
      <div className="pl-4">while x &gt; 0</div>
      <div className="pl-8">if x is odd</div>
      <div className="pl-12">prod ← prod + y</div>
      <div className="pl-8">x ← ⌊x/2⌋</div>
      <div className="pl-8">y ← y + y</div>
      <div className="pl-4">return prod</div>
    </div>
    <table className="font-mono text-[12.5px] text-stone-800 border-collapse">
      <thead>
        <tr className="italic">
          <th className="px-3 py-0.5 border-b border-stone-400 font-semibold">x</th>
          <th className="px-3 py-0.5 border-b border-stone-400 font-semibold">y</th>
          <th className="px-3 py-0.5 border-b border-stone-400 font-semibold">prod</th>
        </tr>
      </thead>
      <tbody>
        {[
          ['', '', '0'],
          ['123', '+ 456  =', '456'],
          ['61', '+ 912  =', '1368'],
          ['30', '1824', ''],
          ['15', '+ 3648  =', '5016'],
          ['7', '+ 7296  =', '12312'],
          ['3', '+ 14592  =', '26904'],
          ['1', '+ 29184  =', '56088'],
        ].map((r, i) => (
          <tr key={i}>
            <td className={`px-3 py-0.5 text-right border-r border-dashed border-stone-300 ${i === 0 ? 'text-stone-400' : ''}`}>{r[0]}</td>
            <td className="px-3 py-0.5 text-right text-stone-600">{r[1]}</td>
            <td className={`px-3 py-0.5 text-right ${i === 8 - 1 ? 'font-bold' : ''}`}>{r[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ============ Hình 0.4: nhân / chia bằng compa và thước thẳng ============ */
export const Fig0_4: React.FC = () => {
  const S = 38;
  const PX = (x: number) => 170 + x * S;
  const PY = (y: number) => 252 - y * S;
  const A: [number, number] = [0, 0];
  const B: [number, number] = [-0.5, 1.35];
  const C: [number, number] = [0, 3.1];
  const D: [number, number] = [-2.0, 1.9];
  const E: [number, number] = [1.4396, 0];
  const F: [number, number] = [2.7586, 0];
  const Z: [number, number] = [0, 5.94];
  const dot = (p: [number, number], label: string, dx: number, dy: number) => (
    <g key={label}>
      <circle cx={PX(p[0])} cy={PY(p[1])} r={2.6} fill={INK} />
      <text x={PX(p[0]) + dx} y={PY(p[1]) + dy} style={{ ...MONO_S, fontStyle: 'italic' }}>
        {label}
      </text>
    </g>
  );
  return (
    <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
      <div className="rounded border border-stone-500 bg-white px-4 py-2.5 font-mono text-[11.5px] leading-[1.6] text-stone-800 shrink-0">
        <div className="italic" style={{ color: RED }}>
          〈〈Dựng đường thẳng vuông góc với ℓ đi qua P.〉〉
        </div>
        <div className="underline font-semibold">RightAngle(ℓ, P):</div>
        <div className="pl-4">chọn một điểm A ∈ ℓ</div>
        <div className="pl-4">A, B ← Intersect(Circle(P, A), ℓ)</div>
        <div className="pl-4">C, D ← Intersect(Circle(A, B), Circle(B, A))</div>
        <div className="pl-4">return Line(C, D)</div>
        <div className="italic mt-1.5" style={{ color: RED }}>
          〈〈Dựng điểm Z sao cho |AZ| = |AC||AD|/|AB|.〉〉
        </div>
        <div className="underline font-semibold">MultiplyOrDivide(A, B, C, D):</div>
        <div className="pl-4">α ← RightAngle(Line(A, C), A)</div>
        <div className="pl-4">E ← Intersect(Circle(A, B), α)</div>
        <div className="pl-4">F ← Intersect(Circle(A, D), α)</div>
        <div className="pl-4">β ← RightAngle(Line(E, C), F)</div>
        <div className="pl-4">γ ← RightAngle(β, F)</div>
        <div className="pl-4">return Intersect(γ, Line(A, C))</div>
      </div>
      <svg viewBox="0 0 350 292" className="w-full max-w-[350px] shrink-0">
        {/* hai đường tròn tâm A: bán kính |AB| và |AD| */}
        <circle cx={170} cy={252} r={54.7} fill="none" stroke="#a8a29e" strokeWidth={1} />
        <circle cx={170} cy={252} r={104.8} fill="none" stroke="#d6d3d1" strokeWidth={1} />
        <g stroke={INK} strokeWidth={1.2} fill="none">
          {/* Line(A,C) kéo dài, hai mũi tên */}
          <line x1={170} y1={271} x2={170} y2={16.4} />
          <path d="M 167 23.4 L 170 16.4 L 173 23.4" />
          <path d="M 167 264 L 170 271 L 173 264" />
          {/* α: đường ngang qua A */}
          <line x1={59.8} y1={252} x2={310.6} y2={252} />
          <path d="M 303.6 249 L 310.6 252 L 303.6 255" />
          <path d="M 66.8 249 L 59.8 252 L 66.8 255" />
          {/* đường E–C kéo dài hai đầu */}
          <line x1={235.6} y1={275.6} x2={156.3} y2={104.7} stroke="#78716c" strokeWidth={1} />
          {/* β qua F, vuông góc với EC */}
          <line x1={220.4} y1={277.3} x2={329.2} y2={226.7} strokeWidth={1} />
          <path d="M 321.9 226.6 L 329.2 226.7 L 325.4 233" />
          {/* γ qua F, song song EC, cắt Line(A,C) tại Z */}
          <line x1={293.7} y1={292.8} x2={170} y2={26.3} strokeWidth={1} />
          <path d="M 288.6 287.4 L 293.7 292.8 L 297.4 286.6" />
        </g>
        {dot(A, 'A', -14, 14)}
        {dot(B, 'B', -16, -2)}
        {dot(C, 'C', 7, 0)}
        {dot(D, 'D', -14, -6)}
        {dot(E, 'E', -4, 15)}
        {dot(F, 'F', -2, 15)}
        {dot(Z, 'Z', 7, 2)}
        <text x={306} y={244} style={{ ...MONO_S, fontStyle: 'italic' }}>α</text>
        <text x={322} y={218} style={{ ...MONO_S, fontStyle: 'italic' }}>β</text>
        <text x={298} y={286} style={{ ...MONO_S, fontStyle: 'italic' }}>γ</text>
      </svg>
    </div>
  );
};

export const ALG_FIGURES_0: Record<string, React.FC> = {
  fig0_1: Fig0_1,
  fig0_2: Fig0_2,
  fig0_3: Fig0_3,
  fig0_4: Fig0_4,
};
