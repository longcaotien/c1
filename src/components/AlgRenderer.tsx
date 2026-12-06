import React from 'react';

/* ================== KIỂU DỮ LIỆU KHỐI NỘI DUNG (sách Algorithms — Jeff Erickson) ================== */
export type AlgBlock =
  | { k: 'quote'; t: string; by: string }
  | { k: 'h1'; t: string; sub?: string }
  | { k: 'h2'; t: string }
  | { k: 'h3'; t: string }
  | { k: 'p'; t: string }
  | { k: 'ul'; items: string[] }
  | { k: 'code'; title?: string; lang: 'pseudo' | 'python' | 'french'; t: string }
  | { k: 'eq'; t: string; note?: string }
  | { k: 'fig'; id: string; cap: string }
  | { k: 'boxquote'; t: string }
  | { k: 'fn'; n: string; t: string }
  | { k: 'ex'; n: string; t: string };

export type AlgPage = { n: number; blocks: AlgBlock[] };

/* ---------- inline markdown-lite: **đậm**, *nghiêng*, `mono` ---------- */
export const inlineMd = (s: string): React.ReactNode[] => {
  const parts = s.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**'))
      return (
        <strong key={i} className="font-bold">
          {p.slice(2, -2)}
        </strong>
      );
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2)
      return <em key={i}>{p.slice(1, -1)}</em>;
    if (p.startsWith('`') && p.endsWith('`'))
      return (
        <code key={i} className="font-mono text-[0.92em] bg-stone-100 border border-stone-200 rounded px-1 py-[0.5px] text-[#8a3b2a]">
          {p.slice(1, -1)}
        </code>
      );
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
};

/* ---------- khối mã giả / python ---------- */
const CodeBlock: React.FC<{ b: Extract<AlgBlock, { k: 'code' }> }> = ({ b }) => {
  const dark = b.lang === 'python';
  return (
    <figure className="my-3">
      <div
        className={`rounded-lg border overflow-hidden ${
          dark ? 'border-slate-700' : 'border-stone-400'
        }`}
      >
        <div
          className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider font-sans ${
            dark ? 'bg-slate-800 text-emerald-300' : b.lang === 'french' ? 'bg-amber-100 text-amber-900' : 'bg-stone-100 text-stone-600'
          }`}
        >
          {b.title ?? (dark ? 'Bản cài đặt Python' : 'Mã giả (pseudocode)')}
        </div>
        <pre
          className={`px-4 py-3 overflow-x-auto text-[12px] leading-[1.55] font-mono whitespace-pre ${
            dark ? 'bg-slate-900 text-emerald-100' : b.lang === 'french' ? 'bg-amber-50 text-stone-800' : 'bg-white text-stone-800'
          }`}
        >
          {b.t}
        </pre>
      </div>
    </figure>
  );
};

/* ---------- renderer một khối ---------- */
export const AlgBlockView: React.FC<{ b: AlgBlock; figures: Record<string, React.FC> }> = ({ b, figures }) => {
  switch (b.k) {
    case 'quote':
      return (
        <blockquote className="my-3 pl-4 border-l-2 border-stone-300 text-[12.5px] italic text-stone-600 font-serif">
          <p className="whitespace-pre-line">{inlineMd(b.t)}</p>
          <cite className="block not-italic text-right text-[11px] mt-1 text-stone-500">— {b.by}</cite>
        </blockquote>
      );
    case 'h1':
      return (
        <div className="my-4">
          <h1 className="text-2xl font-bold text-[#2456a6] font-sans">{b.t}</h1>
          {b.sub && <p className="text-[13px] italic text-stone-500 mt-1 font-serif">{inlineMd(b.sub)}</p>}
        </div>
      );
    case 'h2':
      return (
        <h2 className="text-[17px] font-bold text-[#2456a6] font-sans mt-5 mb-2 leading-snug">{inlineMd(b.t)}</h2>
      );
    case 'h3':
      return (
        <h3 className="text-[14px] font-bold text-[#3b6bc0] font-sans mt-4 mb-1.5 leading-snug">{inlineMd(b.t)}</h3>
      );
    case 'p':
      return <p className="mb-2.5 text-justify text-[13.5px] leading-relaxed text-stone-800 font-serif">{inlineMd(b.t)}</p>;
    case 'ul':
      return (
        <ul className="mb-3 ml-5 list-disc space-y-1 text-[13.5px] leading-relaxed text-stone-800 font-serif">
          {b.items.map((it, i) => (
            <li key={i}>{inlineMd(it)}</li>
          ))}
        </ul>
      );
    case 'code':
      return <CodeBlock b={b} />;
    case 'eq':
      return (
        <figure className="my-3 text-center">
          <div className="inline-block px-4 py-1.5 text-[13.5px] font-serif text-stone-900">{inlineMd(b.t)}</div>
          {b.note && <figcaption className="text-[11px] text-stone-500 mt-0.5 font-sans">{inlineMd(b.note)}</figcaption>}
        </figure>
      );
    case 'fig': {
      const F = figures[b.id];
      return (
        <figure className="my-4">
          {F ? <F /> : <div className="text-xs text-red-600">[thiếu hình {b.id}]</div>}
          <figcaption className="text-[11px] leading-snug text-stone-600 font-sans mt-1.5 text-center px-4">
            {inlineMd(b.cap)}
          </figcaption>
        </figure>
      );
    }
    case 'boxquote':
      return (
        <blockquote className="my-3 mx-auto w-[86%] text-[12px] leading-relaxed text-stone-600 font-serif text-justify">
          {inlineMd(b.t)}
        </blockquote>
      );
    case 'fn':
      return (
        <p className="mt-1.5 pt-1.5 border-t border-dotted border-stone-300 text-[11px] leading-snug text-stone-500 font-serif">
          <sup className="font-bold mr-1">{b.n}</sup>
          {inlineMd(b.t)}
        </p>
      );
    case 'ex':
      return (
        <div className="mb-3 flex gap-2.5 text-[13px] leading-relaxed text-stone-800 font-serif">
          <span className="font-bold text-[#2456a6] shrink-0">{b.n}.</span>
          <div className="whitespace-pre-line text-justify">{inlineMd(b.t)}</div>
        </div>
      );
    default:
      return null;
  }
};

/* ---------- renderer một trang sách ---------- */
export const AlgPageCard: React.FC<{
  page: AlgPage;
  chapterTag: string;
  figures: Record<string, React.FC>;
}> = ({ page, chapterTag, figures }) => (
  <section className="bg-white rounded-xl border border-stone-300 shadow-2xs mb-5 overflow-hidden print:break-inside-auto">
    <header className="flex items-center justify-between px-5 py-2 bg-stone-50 border-b border-stone-200 print:hidden">
      <span className="text-[11px] font-bold uppercase tracking-wider text-[#2456a6] font-sans">
        {chapterTag} · Trang {page.n}
      </span>
      <span className="text-[10px] text-stone-400 font-sans">Algorithms — Jeff Erickson (bản dịch tiếng Việt)</span>
    </header>
    <div className="px-6 sm:px-8 py-5">
      {page.blocks.map((b, i) => (
        <AlgBlockView key={i} b={b} figures={figures} />
      ))}
    </div>
  </section>
);

/* ---------- renderer cả chương (có lọc trang) ---------- */
export const AlgChapterPages: React.FC<{
  pages: AlgPage[];
  filter: string;
  chapterTag: string;
  figures: Record<string, React.FC>;
}> = ({ pages, filter, chapterTag, figures }) => {
  const shown = filter === 'all' ? pages : pages.filter((p) => `p${p.n}` === filter);
  return (
    <div>
      {shown.map((p) => (
        <AlgPageCard key={p.n} page={p} chapterTag={chapterTag} figures={figures} />
      ))}
      {shown.length === 0 && (
        <div className="bg-white rounded-xl border border-dashed border-stone-400 p-8 text-center text-sm text-stone-500 font-sans">
          Trang này đang được bổ sung bản dịch — sẽ có trong bản cập nhật tiếp theo.
        </div>
      )}
    </div>
  );
};
