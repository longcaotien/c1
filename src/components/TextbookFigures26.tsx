import React from 'react';
import { Ring } from './TextbookFigures25';

/* ==========================================================================
   CHƯƠNG 26: CARBOXYLIC ACIDS AND THEIR DERIVATIVES — HÌNH VẼ LẠI SVG
   Chính xác theo sách Cambridge International A Level Chemistry (tr. 393–399):
   cấu trúc hiển thị (displayed formula), mũi tên cong cơ chế, bảng Ka,
   trục độ mạnh acid, các phương trình acyl chloride + nước / alcohol /
   phenoxide / amine.
   ========================================================================== */

export const CAP26 = 'mt-2 text-xs leading-relaxed text-stone-700 font-sans';
const INK = '#263238';
const TXT = { fontSize: 12, fontFamily: 'ui-sans-serif, system-ui, sans-serif', fill: INK } as const;
const MONO = { fontSize: 12, fontFamily: 'ui-monospace, monospace', fill: INK, fontWeight: 700 } as const;

const Defs26: React.FC = () => (
  <defs>
    <marker id="curlyHead26" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1,1 L8,5 L1,9" fill="none" stroke="#1e88e5" strokeWidth="1.4" />
    </marker>
    <marker id="arrowHead26" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="#37474f" />
    </marker>
    <marker id="redHead26" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="#d32f2f" />
    </marker>
  </defs>
);

const Curly26: React.FC<{ d: string }> = ({ d }) => (
  <path d={d} fill="none" stroke="#1e88e5" strokeWidth={1.5} markerEnd="url(#curlyHead26)" />
);

/* ---------- Hình 26.1: giấm ăn (minh hoạ) ---------- */
export const Fig26_1: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 300 150" className="w-full max-w-sm mx-auto">
      <Defs26 />
      <rect x="0" y="0" width="300" height="150" fill="#e8f0dc" rx="6" />
      <path d="M210 18 q40 8 52 44 q-30 10 -52 -8 q-14 -18 0 -36z" fill="#7cb342" stroke="#33691e" strokeWidth="1.5" />
      <path d="M214 24 q26 12 40 34" fill="none" stroke="#33691e" strokeWidth="1.2" />
      {/* muỗng rót giấm */}
      <path d="M60 30 q30 -12 58 0 l-6 16 q-23 8 -46 0z" fill="#cfd8dc" stroke="#546e7a" strokeWidth="1.5" />
      <path d="M118 34 l34 -10" stroke="#546e7a" strokeWidth="3" />
      <path d="M88 46 q2 26 4 40" stroke="#a1552f" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* bát thủy tinh */}
      <path d="M52 92 q36 34 72 0 l-4 34 q-30 12 -64 0z" fill="#bbdefb" opacity="0.55" stroke="#546e7a" strokeWidth="1.5" />
      <path d="M58 104 q30 20 60 0 l-2 20 q-26 10 -54 0z" fill="#a1552f" opacity="0.85" />
      <text x="150" y="140" style={{ ...TXT, fontSize: 11 }}>giấm ăn ≈ dung dịch ethanoic acid ~7%</text>
    </svg>
    <figcaption className={CAP26}>
      <strong>Hình 26.1</strong> — Giấm ăn chứa khoảng 7% ethanoic acid — một carboxylic acid.
    </figcaption>
  </figure>
);

/* ---------- p394: cấu trúc acid + mũi tên hút electron ---------- */
export const FigAcidElectrons: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 470 130" className="w-full">
      <Defs26 />
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="18" y="74" style={MONO}>R</text>
        <line x1="32" y1="70" x2="52" y2="70" />
        <text x="52" y="74" style={MONO}>C</text>
        <line x1="60" y1="62" x2="76" y2="44" />
        <line x1="64" y1="66" x2="80" y2="48" />
        <text x="78" y="40" style={MONO}>O</text>
        <line x1="66" y1="74" x2="86" y2="86" />
        <text x="88" y="94" style={MONO}>O</text>
        <line x1="102" y1="90" x2="118" y2="90" />
        <text x="120" y="94" style={MONO}>H</text>
      </g>
      {/* mũi tên chú thích */}
      <path d="M76 82 L96 52" stroke="#1e88e5" strokeWidth={1.4} markerEnd="url(#arrowHead26)" fill="none" />
      <path d="M110 84 L132 58" stroke="#1e88e5" strokeWidth={1.4} markerEnd="url(#arrowHead26)" fill="none" />
      <text x="150" y="40" style={TXT}>electrons trong liên kết C—O bị hút</text>
      <text x="150" y="56" style={TXT}>về phía liên kết C=O</text>
      <text x="150" y="86" style={TXT}>electrons bị hút ra xa khỏi</text>
      <text x="150" y="102" style={TXT}>liên kết O—H</text>
    </svg>
    <figcaption className={CAP26}>
      Nhóm C=O hút electron của liên kết C—O, khiến liên kết O—H càng phân cực — H dễ rời đi hơn.
    </figcaption>
  </figure>
);

/* ---------- p394: ion carboxylate delocalised ---------- */
export const FigCarboxylate: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 470 130" className="w-full">
      <Defs26 />
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="18" y="64" style={MONO}>R</text>
        <line x1="32" y1="60" x2="52" y2="60" />
        <text x="52" y="64" style={MONO}>C</text>
        <line x1="62" y1="52" x2="78" y2="36" strokeDasharray="4 3" />
        <text x="80" y="32" style={MONO}>O</text>
        <line x1="62" y1="68" x2="78" y2="84" strokeDasharray="4 3" />
        <text x="80" y="96" style={MONO}>O</text>
      </g>
      <path d="M96 26 q26 34 0 66" fill="none" stroke="#1e88e5" strokeWidth={1.3} strokeDasharray="3 3" />
      <text x="150" y="40" style={TXT}>điện tích âm trải đều trên cả nhóm —COO⁻</text>
      <text x="150" y="58" style={TXT}>(độ dài hai liên kết carbon–oxygen bằng nhau)</text>
      <text x="150" y="86" style={TXT}>ion carboxylate được bền hoá bởi sự delocalise</text>
      <text x="150" y="102" style={TXT}>electron này</text>
    </svg>
    <figcaption className={CAP26}>
      Ion carboxylate: điện tích âm delocalised khắp nhóm —COO⁻ nên kém hút H⁺(aq) để tái tạo phân tử acid.
    </figcaption>
  </figure>
);

/* ---------- Bảng 26.1 ---------- */
export const Table26_1: React.FC = () => (
  <div className="my-3 overflow-x-auto">
    <table className="w-full border-collapse border border-stone-400 font-sans text-[12.5px]">
      <thead>
        <tr className="bg-stone-200">
          <th className="border border-stone-400 px-2.5 py-1.5 text-left font-bold text-stone-800">Acid</th>
          <th className="border border-stone-400 px-2.5 py-1.5 text-left font-bold text-stone-800">
            K<sub>a</sub> ở 25°C / mol dm⁻³
          </th>
        </tr>
      </thead>
      <tbody className="text-stone-800">
        {[
          ['ethanoic acid, CH₃COOH', '1.7 × 10⁻⁵'],
          ['chloroethanoic acid, CH₂ClCOOH', '1.3 × 10⁻³'],
          ['dichloroethanoic acid, CHCl₂COOH', '5.0 × 10⁻²'],
          ['trichloroethanoic acid, CCl₃COOH', '2.3 × 10⁻¹'],
        ].map(([a, k]) => (
          <tr key={a}>
            <td className="border border-stone-400 px-2.5 py-1.5">{a}</td>
            <td className="border border-stone-400 px-2.5 py-1.5 font-mono font-semibold">{k}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className={CAP26}>
      <strong>Bảng 26.1</strong> — Giá trị K<sub>a</sub> càng lớn thì acid càng mạnh.
    </div>
  </div>
);

/* ---------- Hình 26.2: trục độ mạnh acid ---------- */
export const Figure26_2: React.FC = () => {
  const rows: { y: number; subs: [string, string, string] }[] = [
    { y: 55, subs: ['H', 'H', 'H'] },
    { y: 165, subs: ['H', 'H', 'Cl'] },
    { y: 275, subs: ['Cl', 'Cl', 'H'] },
    { y: 385, subs: ['Cl', 'Cl', 'Cl'] },
  ];
  return (
    <figure className="my-3">
      <svg viewBox="0 0 560 470" className="w-full">
        <Defs26 />
        {rows.map((r, i) => (
          <g key={i}>
            <g stroke={INK} strokeWidth={1.5} fill="none">
              <text x="26" y={r.y + 4} style={MONO}>H</text>
              <line x1="40" y1={r.y} x2="60" y2={r.y} />
              <text x="60" y={r.y + 4} style={MONO}>C</text>
              <line x1="68" y1={r.y - 8} x2="68" y2={r.y - 26} />
              <text x="64" y={r.y - 30} style={MONO}>{r.subs[0]}</text>
              <line x1="62" y1={r.y + 8} x2="50" y2={r.y + 24} />
              <text x="40" y={r.y + 36} style={MONO}>{r.subs[1]}</text>
              <line x1="74" y1={r.y + 8} x2="86" y2={r.y + 24} />
              <text x="82" y={r.y + 36} style={MONO}>{r.subs[2]}</text>
              <line x1="76" y1={r.y} x2="96" y2={r.y} />
              <text x="96" y={r.y + 4} style={MONO}>C</text>
              <line x1="104" y1={r.y - 6} x2="118" y2={r.y - 22} />
              <line x1="108" y1={r.y - 2} x2="122" y2={r.y - 18} />
              <text x="122" y={r.y - 22} style={MONO}>O</text>
              <line x1="106" y1={r.y + 6} x2="120" y2={r.y + 20} />
              <text x="122" y={r.y + 28} style={MONO}>O</text>
              <line x1="136" y1={r.y + 24} x2="150" y2={r.y + 24} />
              <text x="152" y={r.y + 28} style={MONO}>H</text>
            </g>
          </g>
        ))}
        {/* mũi tên đỏ weakest → strongest */}
        <text x="250" y="30" style={TXT}>acid yếu nhất</text>
        <text x="250" y="46" style={{ ...TXT, fontSize: 11 }}>(Kₐ = 1.7 × 10⁻⁵ mol dm⁻³)</text>
        <line x1="290" y1="56" x2="290" y2="380" stroke="#d32f2f" strokeWidth={3} markerEnd="url(#redHead26)" />
        <text x="250" y="404" style={TXT}>acid mạnh nhất</text>
        <text x="250" y="420" style={{ ...TXT, fontSize: 11 }}>(Kₐ = 2.3 × 10⁻¹ mol dm⁻³)</text>
        {/* chú thích H dễ mất nhất */}
        <path d="M162 409 L210 440" stroke="#37474f" strokeWidth={1.3} markerEnd="url(#arrowHead26)" fill="none" />
        <text x="215" y="446" style={{ ...TXT, fontSize: 11 }}>H này dễ mất nhất và ion CCl₃COO tạo thành</text>
        <text x="215" y="460" style={{ ...TXT, fontSize: 11 }}>kém hút ion H⁺(aq) nhất</text>
      </svg>
      <figcaption className={CAP26}>
        <strong>Hình 26.2</strong> — Càng nhiều nhóm hút electron gắn vào C cạnh nhóm COOH thì acid càng mạnh.
      </figcaption>
    </figure>
  );
};

/* ---------- Hình 26.4: ethanedioic acid (dicarboxylic) ---------- */
export const Figure26_4: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 300 100" className="mx-auto w-full max-w-[300px]">
      <g stroke={INK} strokeWidth={1.5} fill="none">
        {/* H—O— trái */}
        <text x="18" y="72" style={MONO}>H</text>
        <line x1="32" y1="68" x2="44" y2="68" />
        <text x="46" y="72" style={MONO}>O</text>
        <line x1="60" y1="64" x2="74" y2="54" />
        {/* C trái */}
        <text x="74" y="52" style={MONO}>C</text>
        <line x1="78" y1="40" x2="88" y2="26" />
        <line x1="82" y1="43" x2="92" y2="29" />
        <text x="90" y="24" style={MONO}>O</text>
        {/* C—C */}
        <line x1="88" y1="48" x2="108" y2="48" />
        {/* C phải */}
        <text x="108" y="52" style={MONO}>C</text>
        <line x1="112" y1="40" x2="122" y2="26" />
        <line x1="116" y1="43" x2="126" y2="29" />
        <text x="124" y="24" style={MONO}>O</text>
        <line x1="122" y1="54" x2="136" y2="64" />
        <text x="138" y="72" style={MONO}>O</text>
        <line x1="152" y1="68" x2="164" y2="68" />
        <text x="166" y="72" style={MONO}>H</text>
      </g>
    </svg>
    <figcaption className={CAP26}>
      <strong>Hình 26.4</strong> — Công thức hiển thị của ethanedioic acid (HOOC—COOH).
    </figcaption>
  </figure>
);

/* ---------- p396: công thức hiển thị ethanoyl chloride ---------- */
export const FigEthanoylChloride: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 220 110" className="mx-auto w-full max-w-[220px]">
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="52" y="30" style={MONO}>H</text>
        <line x1="56" y1="36" x2="56" y2="50" />
        <text x="24" y="60" style={MONO}>H</text>
        <line x1="38" y1="56" x2="52" y2="56" />
        <text x="52" y="60" style={MONO}>C</text>
        <line x1="56" y1="64" x2="56" y2="78" />
        <text x="52" y="90" style={MONO}>H</text>
        <line x1="66" y1="56" x2="84" y2="56" />
        <text x="84" y="60" style={MONO}>C</text>
        <line x1="90" y1="48" x2="102" y2="34" />
        <line x1="94" y1="52" x2="106" y2="38" />
        <text x="104" y="34" style={MONO}>O</text>
        <line x1="92" y1="64" x2="104" y2="76" />
        <text x="104" y="86" style={MONO}>Cl</text>
      </g>
      <text x="52" y="106" style={{ ...TXT, fontSize: 11 }}>ethanoyl chloride</text>
    </svg>
    <figcaption className={CAP26}>Công thức hiển thị của ethanoyl chloride (CH₃COCl).</figcaption>
  </figure>
);

/* ---------- Hình 26.3: methanoic acid ---------- */
export const Figure26_3: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 220 90" className="mx-auto w-full max-w-[240px]">
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="20" y="54" style={MONO}>H</text>
        <line x1="34" y1="50" x2="54" y2="50" />
        <text x="54" y="54" style={MONO}>C</text>
        <line x1="62" y1="42" x2="76" y2="26" />
        <line x1="66" y1="46" x2="80" y2="30" />
        <text x="78" y="22" style={MONO}>O</text>
        <line x1="68" y1="54" x2="86" y2="64" />
        <text x="88" y="72" style={MONO}>O</text>
        <line x1="102" y1="68" x2="116" y2="68" />
        <text x="118" y="72" style={MONO}>H</text>
      </g>
    </svg>
    <figcaption className={CAP26}>
      <strong>Hình 26.3</strong> — Công thức hiển thị của methanoic acid.
    </figcaption>
  </figure>
);

/* ---------- nửa phương trình oxi hoá HCOOH (số oxi hoá) ---------- */
export const EqOxidationHalf: React.FC = () => (
  <figure className="my-3">
    <div className="rounded border border-stone-300 bg-white px-4 py-3 font-mono text-[12.5px] font-semibold text-stone-900">
      <div className="flex flex-wrap items-start justify-center gap-2">
        <span className="self-center font-sans text-[11px] font-normal italic text-stone-500">số oxi hoá</span>
        <span className="text-center">
          HCOOH
          <span className="block text-[10.5px] font-bold text-[#1565c0]">+2</span>
        </span>
        <span className="text-center self-start">
          <span className="block text-[10.5px] font-sans font-normal text-stone-600">oxi hoá</span>
          <span className="block text-[15px] leading-none">⟶</span>
        </span>
        <span className="text-center">
          CO₂
          <span className="block text-[10.5px] font-bold text-[#1565c0]">+4</span>
        </span>
        <span className="self-center">+ 2H⁺(aq) + 2e⁻</span>
      </div>
    </div>
    <figcaption className={CAP26}>
      Nửa phương trình oxi hoá methanoic acid theo cách chuyển electron: C từ +2 lên +4.
    </figcaption>
  </figure>
);

/* ---------- Hình 26.5: benzoyl chloride từ benzoic acid ---------- */
export const Figure26_5: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 420 150" className="mx-auto w-full max-w-md">
      <Defs26 />
      {/* benzoyl chloride */}
      <Ring cx={90} cy={100} r={30} kind="circle" />
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <line x1="90" y1="70" x2="90" y2="52" />
        <text x="86" y="48" style={MONO}>C</text>
        <line x1="84" y1="40" x2="72" y2="28" />
        <line x1="88" y1="36" x2="76" y2="24" />
        <text x="64" y="22" style={MONO}>O</text>
        <line x1="96" y1="40" x2="106" y2="28" />
        <text x="106" y="24" style={MONO}>Cl</text>
      </g>
      <text x="52" y="146" style={TXT}>benzoyl chloride</text>
      <text x="170" y="80" style={{ ...TXT, fontSize: 11, fontStyle: 'italic' }}>dẫn xuất từ</text>
      {/* benzoic acid */}
      <Ring cx={300} cy={100} r={30} kind="circle" />
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <line x1="300" y1="70" x2="300" y2="52" />
        <text x="296" y="48" style={MONO}>C</text>
        <line x1="294" y1="40" x2="282" y2="28" />
        <line x1="298" y1="36" x2="286" y2="24" />
        <text x="274" y="22" style={MONO}>O</text>
        <line x1="306" y1="40" x2="316" y2="28" />
        <text x="316" y="24" style={MONO}>O</text>
        <line x1="330" y1="20" x2="342" y2="20" />
        <text x="344" y="24" style={MONO}>H</text>
      </g>
      <text x="266" y="146" style={TXT}>benzoic acid</text>
    </svg>
    <figcaption className={CAP26}>
      <strong>Hình 26.5</strong> — Benzoyl chloride là acyl chloride dẫn xuất từ benzoic acid.
    </figcaption>
  </figure>
);

/* ---------- cacbonyl của acyl chloride: δ+ / δ− ---------- */
export const FigDeltaAcyl: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 220 100" className="mx-auto w-full max-w-[240px]">
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <line x1="40" y1="55" x2="62" y2="55" />
        <text x="62" y="59" style={MONO}>C</text>
        <text x="60" y="44" style={{ ...TXT, fontSize: 10, fill: '#c62828' }}>δ+</text>
        <line x1="70" y1="47" x2="84" y2="31" />
        <line x1="74" y1="51" x2="88" y2="35" />
        <text x="86" y="30" style={MONO}>O</text>
        <text x="98" y="24" style={{ ...TXT, fontSize: 10, fill: '#1565c0' }}>δ−</text>
        <line x1="72" y1="61" x2="86" y2="75" />
        <text x="86" y="84" style={MONO}>Cl</text>
        <text x="104" y="88" style={{ ...TXT, fontSize: 10, fill: '#1565c0' }}>δ−</text>
      </g>
    </svg>
    <figcaption className={CAP26}>
      Cả O và Cl đều hút electron khỏi carbon carbonyl → C mang δ+ khá lớn, rất dễ bị nucleophile tấn công.
    </figcaption>
  </figure>
);

/* ---------- phương trình thuỷ phân propanoyl chloride ---------- */
export const EqHydrolysisPropanoyl: React.FC = () => (
  <figure className="my-3">
    <div className="rounded border border-stone-300 bg-white px-4 py-3 text-center font-mono text-[13px] font-semibold text-stone-900">
      CH₃CH₂COCl + H₂O ⟶ CH₃CH₂COOH + HCl
      <div className="mt-1 flex justify-center gap-10 font-sans text-[10.5px] font-normal italic text-stone-500">
        <span>propanoyl chloride</span>
        <span>propanoic acid</span>
      </div>
    </div>
    <figcaption className={CAP26}>Phản ứng thuỷ phân acyl chloride bằng nước (phản ứng cộng hợp–loại nước).</figcaption>
  </figure>
);

/* ---------- Hình 26.6: cơ chế thuỷ phân ethanoyl chloride ---------- */
export const Figure26_6: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 640 190" className="w-full">
      <Defs26 />
      {/* --- giai đoạn 1: nước tấn công C carbonyl --- */}
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="10" y="120" style={MONO}>CH₃</text>
        <line x1="38" y1="116" x2="58" y2="116" />
        <text x="58" y="120" style={MONO}>C</text>
        <line x1="64" y1="108" x2="78" y2="92" />
        <line x1="68" y1="112" x2="82" y2="96" />
        <text x="80" y="90" style={MONO}>O</text>
        <line x1="66" y1="124" x2="80" y2="138" />
        <text x="80" y="148" style={MONO}>Cl</text>
        {/* nước */}
        <text x="86" y="34" style={MONO}>H</text>
        <line x1="96" y1="38" x2="106" y2="46" />
        <text x="106" y="54" style={MONO}>O</text>
        <line x1="120" y1="46" x2="130" y2="38" />
        <text x="132" y="34" style={MONO}>H</text>
        <circle cx="104" cy="44" r="1.6" fill={INK} stroke="none" />
        <circle cx="100" cy="48" r="1.6" fill={INK} stroke="none" />
      </g>
      <Curly26 d="M104 58 Q92 84 68 106" />
      <Curly26 d="M76 102 Q88 98 86 92" />
      <path d="M160 116 h34" stroke="#37474f" strokeWidth={1.4} markerEnd="url(#arrowHead26)" />
      {/* --- giai đoạn 2: trung gian tứ diện --- */}
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="204" y="120" style={MONO}>CH₃</text>
        <line x1="232" y1="116" x2="250" y2="116" />
        <text x="250" y="120" style={MONO}>C</text>
        {/* O− trái trên */}
        <line x1="254" y1="108" x2="242" y2="94" />
        <text x="232" y="90" style={MONO}>O</text>
        <text x="222" y="82" style={{ ...TXT, fontSize: 10, fill: '#1565c0' }}>−</text>
        {/* O+H2 phải trên */}
        <line x1="264" y1="108" x2="276" y2="94" />
        <text x="276" y="90" style={MONO}>O</text>
        <text x="288" y="82" style={{ ...TXT, fontSize: 10, fill: '#c62828' }}>+</text>
        <line x1="282" y1="78" x2="290" y2="70" />
        <text x="290" y="66" style={MONO}>H</text>
        <line x1="290" y1="88" x2="300" y2="94" />
        <text x="302" y="100" style={MONO}>H</text>
        {/* Cl dưới */}
        <line x1="262" y1="124" x2="276" y2="138" />
        <text x="276" y="148" style={MONO}>Cl</text>
      </g>
      {/* cặp e trên O− lập lại liên kết C=O */}
      <Curly26 d="M238 96 Q244 104 250 108" />
      {/* liên kết O—H đứt, e về O+ */}
      <Curly26 d="M286 74 Q282 78 282 82" />
      {/* liên kết C—Cl đứt, e về Cl */}
      <Curly26 d="M268 128 Q276 134 282 140" />
      <path d="M330 116 h34" stroke="#37474f" strokeWidth={1.4} markerEnd="url(#arrowHead26)" />
      {/* --- giai đoạn 3: sản phẩm --- */}
      <g stroke={INK} strokeWidth={1.5} fill="none">
        <text x="380" y="120" style={MONO}>CH₃</text>
        <line x1="408" y1="116" x2="428" y2="116" />
        <text x="428" y="120" style={MONO}>C</text>
        <line x1="434" y1="108" x2="448" y2="92" />
        <line x1="438" y1="112" x2="452" y2="96" />
        <text x="450" y="90" style={MONO}>O</text>
        <line x1="436" y1="124" x2="450" y2="136" />
        <text x="452" y="144" style={MONO}>O</text>
        <line x1="466" y1="140" x2="478" y2="140" />
        <text x="480" y="144" style={MONO}>H</text>
      </g>
      <text x="510" y="120" style={MONO}>+ HCl</text>
      <text x="20" y="178" style={{ ...TXT, fontSize: 11, fontStyle: 'italic' }}>
        cộng (nước tấn công C=O) → chuyển proton → loại HCl: cơ chế cộng hợp–loại (addition–elimination)
      </text>
    </svg>
    <figcaption className={CAP26}>
      <strong>Hình 26.6</strong> — Cơ chế ngưng tụ (cộng hợp–loại) của phản ứng thuỷ phân ethanoyl chloride.
    </figcaption>
  </figure>
);

/* ---------- phương trình dạng hiển thị: acyl chloride + alcohol/phenol/amine ---------- */
const AcylCore: React.FC<{ x: number; y: number; tail: string; below: string; belowLabel?: string }> = ({ x, y, tail, below }) => (
  <g stroke={INK} strokeWidth={1.5} fill="none">
    <text x={x - 30} y={y + 4} style={MONO}>{tail}</text>
    <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
    <text x={x + 6} y={y + 4} style={MONO}>C</text>
    <line x1={x + 12} y1={y - 6} x2={x + 24} y2={y - 20} />
    <line x1={x + 16} y1={y - 2} x2={x + 28} y2={y - 16} />
    <text x={x + 26} y={y - 20} style={MONO}>O</text>
    <line x1={x + 14} y1={y + 6} x2={x + 26} y2={y + 18} />
    <text x={x + 24} y={y + 30} style={MONO}>{below}</text>
  </g>
);

export const EqEthanolEster: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 560 110" className="w-full">
      <AcylCore x={40} y={50} tail="CH₃" below="Cl" />
      <text x={100} y={54} style={MONO}>+ C₂H₅OH</text>
      <path d="M190 50 h40" stroke="#37474f" strokeWidth={1.4} markerEnd="url(#arrowHead26)" />
      <AcylCore x={270} y={50} tail="CH₃" below="OC₂H₅" />
      <text x={340} y={54} style={MONO}>+ HCl</text>
      <text x={16} y={98} style={{ ...TXT, fontSize: 11 }}>ethanoyl chloride</text>
      <text x={104} y={98} style={{ ...TXT, fontSize: 11 }}>ethanol</text>
      <text x={252} y={98} style={{ ...TXT, fontSize: 11 }}>ethyl ethanoate</text>
    </svg>
    <figcaption className={CAP26}>Ethanoyl chloride phản ứng mãnh liệt với ethanol tạo ester.</figcaption>
  </figure>
);

export const EqPhenoxide: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 560 120" className="w-full">
      <AcylCore x={40} y={55} tail="CH₃" below="Cl" />
      <text x={96} y={59} style={MONO}>+ Na⁺ ⁻O—</text>
      <Ring cx={200} cy={55} r={22} kind="circle" />
      <path d="M240 55 h36" stroke="#37474f" strokeWidth={1.4} markerEnd="url(#arrowHead26)" />
      <AcylCore x={310} y={55} tail="CH₃" below="O" />
      <line x1={336} y1={79} x2={352} y2={88} stroke={INK} strokeWidth={1.5} />
      <Ring cx={380} cy={92} r={22} kind="circle" />
      <text x={430} y={59} style={MONO}>+ NaCl</text>
      <text x={330} y={118} style={{ ...TXT, fontSize: 11 }}>phenyl ethanoate</text>
    </svg>
    <figcaption className={CAP26}>
      Với phenol phải dùng base: phenoxide ion C₆H₅O⁻ mới đủ mạnh để tấn công acyl chloride → phenyl ethanoate.
    </figcaption>
  </figure>
);

export const EqPhenylBenzoate: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 600 130" className="w-full">
      <Ring cx={50} cy={70} r={22} kind="circle" />
      <line x1={50} y1={48} x2={50} y2={34} stroke={INK} strokeWidth={1.5} />
      <AcylCore x={56} y={30} tail="" below="Cl" />
      <text x={110} y={64} style={MONO}>+ Na⁺ ⁻O—</text>
      <Ring cx={210} cy={60} r={22} kind="circle" />
      <path d="M250 60 h36" stroke="#37474f" strokeWidth={1.4} markerEnd="url(#arrowHead26)" />
      <Ring cx={330} cy={50} r={22} kind="circle" />
      <line x1={330} y1={28} x2={330} y2={16} stroke={INK} strokeWidth={1.5} />
      <AcylCore x={336} y={12} tail="" below="O" />
      <line x1={362} y1={36} x2={378} y2={46} stroke={INK} strokeWidth={1.5} />
      <Ring cx={406} cy={52} r={22} kind="circle" />
      <text x={450} y={40} style={MONO}>+ NaCl</text>
      <text x={16} y={112} style={{ ...TXT, fontSize: 11 }}>benzoyl chloride</text>
      <text x={176} y={102} style={{ ...TXT, fontSize: 11 }}>sodium phenoxide</text>
      <text x={352} y={92} style={{ ...TXT, fontSize: 11 }}>phenyl benzoate</text>
    </svg>
    <figcaption className={CAP26}>Benzoyl chloride + sodium phenoxide → phenyl benzoate + NaCl.</figcaption>
  </figure>
);

export const EqAmineAmide: React.FC = () => (
  <figure className="my-3">
    <svg viewBox="0 0 560 110" className="w-full">
      <AcylCore x={40} y={50} tail="CH₃" below="Cl" />
      <text x={100} y={54} style={MONO}>+ CH₃NH₂</text>
      <path d="M196 50 h40" stroke="#37474f" strokeWidth={1.4} markerEnd="url(#arrowHead26)" />
      <AcylCore x={276} y={50} tail="CH₃" below="NHCH₃" />
      <text x={350} y={54} style={MONO}>+ HCl</text>
      <text x={252} y={98} style={{ ...TXT, fontSize: 11, fontStyle: 'italic' }}>N-methylethanamide</text>
    </svg>
    <figcaption className={CAP26}>
      Acyl chloride + amine bậc một → amide thế (phản ứng mãnh liệt, sản phẩm là substituted amide).
    </figcaption>
  </figure>
);
