import React, { useState } from 'react';
import { Lightbulb, Pencil, Eye, EyeOff, AlertTriangle, StickyNote, Music4, MessageCircleQuestion, Wrench } from 'lucide-react';

/* ==========================================================================
   Các khung sidebar đặc trưng Head First SQL (Sharpen your pencil, Brain
   power, Exercise, There are no dumb questions, Watch it, Note, Make it
   stick…) — hỗ trợ bật/ẩn lời giải theo toggle toàn cục.
   ========================================================================== */

export type HFKind = 'pencil' | 'brain' | 'exercise' | 'dumb' | 'watchit' | 'note' | 'stick' | 'solution';

const STYLE: Record<HFKind, { head: string; body: string; label: string; icon: React.ReactNode }> = {
  pencil: {
    head: 'bg-[#8a1f2b] text-white',
    body: 'bg-[#f3ece9] border-[#e2d5d2]',
    label: 'SHARPEN YOUR PENCIL — MÀI BÚT CHÌ',
    icon: <Pencil className="h-3.5 w-3.5" />,
  },
  solution: {
    head: 'bg-[#1f6b4a] text-white',
    body: 'bg-[#eef6f1] border-[#cfe5d8]',
    label: 'LỜI GIẢI',
    icon: <Wrench className="h-3.5 w-3.5" />,
  },
  brain: {
    head: 'bg-[#4a3b8f] text-white',
    body: 'bg-[#f1effa] border-[#d8d3ee]',
    label: 'BRAIN POWER — VẬN ĐỘNG NÃO',
    icon: <Lightbulb className="h-3.5 w-3.5" />,
  },
  exercise: {
    head: 'bg-[#0b556b] text-white',
    body: 'bg-[#ecf5f8] border-[#cfe3ea]',
    label: 'EXERCISE — BÀI TẬP',
    icon: <Pencil className="h-3.5 w-3.5" />,
  },
  dumb: {
    head: 'bg-stone-800 text-white',
    body: 'bg-[#f5f4f2] border-stone-300',
    label: 'THERE ARE NO DUMB QUESTIONS — KHÔNG CÓ CÂU HỎI NGỐC',
    icon: <MessageCircleQuestion className="h-3.5 w-3.5" />,
  },
  watchit: {
    head: 'bg-[#b3541e] text-white',
    body: 'bg-[#fdf1e7] border-[#ecd4bf]',
    label: 'WATCH IT! — CẨN THẬN!',
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
  note: {
    head: 'bg-stone-500 text-white',
    body: 'bg-stone-50 border-stone-300',
    label: 'NOTE — GHI CHÚ',
    icon: <StickyNote className="h-3.5 w-3.5" />,
  },
  stick: {
    head: 'bg-[#7a1f4e] text-white',
    body: 'bg-[#f9eef4] border-[#e7cddd]',
    label: 'MAKE IT STICK — GHIM VÀO TRÍ NHỚ',
    icon: <Music4 className="h-3.5 w-3.5" />,
  },
};

export const HFBox: React.FC<{
  kind: HFKind;
  title?: string;
  children: React.ReactNode;
  solution?: React.ReactNode;
  showSolutions?: boolean;
  solutionLabel?: string;
}> = ({ kind, title, children, solution, showSolutions = false, solutionLabel }) => {
  const [open, setOpen] = useState(false);
  const s = STYLE[kind];
  const shown = showSolutions || open;
  return (
    <div className={`my-4 overflow-hidden rounded-md border font-sans shadow-xs ${s.body}`}>
      <div className={`flex items-center gap-2 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider ${s.head}`}>
        {s.icon}
        <span>{title ?? s.label}</span>
      </div>
      <div className="space-y-2.5 p-3.5 text-[13px] leading-relaxed text-stone-800">{children}</div>
      {solution && (
        <div className="border-t border-stone-300/70 px-3.5 py-2.5">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-emerald-900 transition-colors hover:text-emerald-700"
          >
            {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {shown ? 'Ẩn lời giải' : solutionLabel ?? 'Xem lời giải'}
          </button>
          {shown && <div className="mt-2 space-y-2 rounded border border-emerald-200 bg-white/90 p-3 text-[12.5px] text-stone-800">{solution}</div>}
        </div>
      )}
    </div>
  );
};

/* Tiêu đề mục kiểu Head First (chữ đỏ đậm) */
export const HFH2: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => (
  <h2 id={id} className="mb-2 mt-7 font-sans text-[19px] font-bold leading-tight text-[#8a1f2b]">
    {children}
  </h2>
);

export const HFH3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="mb-1.5 mt-5 font-sans text-[15px] font-bold leading-snug text-stone-900">{children}</h3>
);

/* Chú thích hình */
export const FigCap: React.FC<{ n: string; children?: React.ReactNode }> = ({ n, children }) => (
  <div className="mb-3 mt-1 text-center font-sans text-[11px] italic text-stone-500">
    Hình {n}
    {children ? ` — ${children}` : ''}
  </div>
);
