import type { AlgBlock, AlgPage } from '../components/AlgRenderer';
import { ALG_PAGES_0 } from './algContent0';
import { ALG_PAGES_1 } from './algContent1';

/* ---------- tiện ích escape / chuyển đổi ---------- */
const esc = (s: string) =>
  s
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_])/g, '\\$1')
    .replace(/([{}])/g, '\\$1');

const inline = (s: string) =>
  esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '\\textbf{$1}')
    .replace(/\*([^*]+)\*/g, '\\textit{$1}')
    .replace(/`([^`]+)`/g, '\\texttt{$1}');

const ASCII_MAP: [RegExp, string][] = [
  [/←/g, '<-'],
  [/⟶|→/g, '->'],
  [/⌊/g, 'floor('],
  [/⌋/g, ')'],
  [/√/g, 'sqrt'],
  [/·/g, '*'],
  [/Σ/g, 'sum'],
  [/⎧/g, '{'],
  [/⎨⎩/g, ''],
  [/ⁱ/g, '^i'],
  [/ʲ/g, '^j'],
  [/ᵏ/g, '^k'],
  [/₂/g, '_2'],
  [/₀/g, '_0'],
  [/…/g, '..'],
  [/−/g, '-'],
  [/≤/g, '<='],
  [/≥/g, '>='],
  [/ℓ/g, 'l'],
  [/α/g, 'alpha'],
  [/β/g, 'beta'],
  [/γ/g, 'gamma'],
  [/ϵ|ε/g, 'epsilon'],
  [/Θ/g, 'Theta'],
  [/⌐/g, ''],
];
const ascii = (s: string) => ASCII_MAP.reduce((a, [re, to]) => a.replace(re, to), s);

const blk = (b: AlgBlock): string => {
  switch (b.k) {
    case 'quote':
      return `\\begin{quote}\\itshape ${inline(b.t)}\\\\ --- ${inline(b.by)}\\end{quote}`;
    case 'h1':
      return `\\section*{${inline(b.t)}}${b.sub ? `\\subsubsection*{${inline(b.sub)}}` : ''}`;
    case 'h2':
      return `\\subsection*{${inline(b.t)}}`;
    case 'h3':
      return `\\subsubsection*{${inline(b.t)}}`;
    case 'p':
      return inline(b.t);
    case 'ul':
      return `\\begin{itemize}\n${b.items.map((i) => `  \\item ${inline(i)}`).join('\n')}\n\\end{itemize}`;
    case 'code':
      return `% --- ${b.title ?? (b.lang === 'python' ? 'Bản cài đặt Python' : 'Mã giả')} ---\n\\begin{verbatim}\n${ascii(b.t)}\n\\end{verbatim}`;
    case 'eq':
      return `\\[ ${ascii(esc(b.t))} \\]${b.note ? `\n\\noindent\\textit{${inline(b.note)}}` : ''}`;
    case 'fig':
      return `\\begin{center}\\fbox{\\parbox{0.9\\linewidth}{\\centering\\textbf{${inline(b.cap)}}\\\\[4pt]\\textit{[Hình vẽ lại — xem bản preview SVG trong ứng dụng]}}}\\end{center}`;
    case 'boxquote':
      return `\\begin{quote}\\small ${inline(b.t)}\\end{quote}`;
    case 'fn':
      return `\\noindent\\textsuperscript{${b.n}}\\,\\footnotesize ${inline(b.t)}\\normalsize`;
    case 'ex':
      return `\\noindent\\textbf{${b.n}.}\\ ${inline(b.t).replace(/\n/g, '\\\\ ')}`;
    default:
      return '';
  }
};

export const pagesToLatex = (pages: AlgPage[]) =>
  pages
    .map((p) => `% ================= TRANG IN ${p.n} =================\n` + p.blocks.map(blk).join('\n\n'))
    .join('\n\n');

export const ALG_PREAMBLE = String.raw`\documentclass[11pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T5]{fontenc}
\usepackage[vietnamese]{babel}
\usepackage{amsmath,amssymb}
\usepackage[margin=2.2cm]{geometry}
\usepackage{verbatim}
\setlength{\parindent}{0pt}
\setlength{\parskip}{6pt}
\title{Algorithms (Jeff Erickson) --- Bản dịch tiếng Việt}
\date{}
\begin{document}
\maketitle
`;

const DOC_END = String.raw`
\end{document}
`;

/* ---------- Chương 0 ---------- */
const CH0_BODY = pagesToLatex(ALG_PAGES_0);
export const FULL_LATEX_DOCUMENT_ALG0 =
  ALG_PREAMBLE +
  '\n% =====================================================================\n% CHƯƠNG 0 — INTRODUCTION (trang in 1–19)\n% =====================================================================\n' +
  CH0_BODY +
  DOC_END;

const range0 = (a: number, b: number) => ALG_PAGES_0.filter((p) => p.n >= a && p.n <= b);
export const LATEX_SECTIONS_ALG0 = [
  { id: 'full', pageNumber: 'Tr. 1–19', title: 'Toàn bộ Chương 0', subtitle: 'Introduction — bản dịch đầy đủ', latexCode: FULL_LATEX_DOCUMENT_ALG0 },
  { id: 'p-s01', pageNumber: 'Tr. 1–2', title: '0.1 Thuật toán là gì?', subtitle: 'định nghĩa, BottlesOfBeer, từ nguyên', latexCode: pagesToLatex(range0(1, 2)) },
  { id: 'p-s02', pageNumber: 'Tr. 3–7', title: '0.2 Phép nhân', subtitle: 'lattice, duplation–mediation, compa–thước thẳng', latexCode: pagesToLatex(range0(3, 7)) },
  { id: 'p-s03', pageNumber: 'Tr. 8–10', title: '0.3 Phân bổ ghế Hạ viện', subtitle: 'Huntington–Hill, D’Hondt, Webster–Sainte-Laguë', latexCode: pagesToLatex(range0(8, 10)) },
  { id: 'p-s04', pageNumber: 'Tr. 10–11', title: '0.4 Một ví dụ tồi', subtitle: '“thuật toán” của Martin, reduction', latexCode: pagesToLatex(range0(10, 11)) },
  { id: 'p-s05', pageNumber: 'Tr. 11–14', title: '0.5 Mô tả thuật toán', subtitle: 'What/How/Why/How fast, pseudocode', latexCode: pagesToLatex(range0(11, 14)) },
  { id: 'p-s06', pageNumber: 'Tr. 14–17', title: '0.6 Phân tích thuật toán', subtitle: 'correctness, running time, các bài hát', latexCode: pagesToLatex(range0(14, 17)) },
  { id: 'p-ex', pageNumber: 'Tr. 17–19', title: 'Bài tập Chương 0', subtitle: 'Bài 0–4 đầy đủ', latexCode: pagesToLatex(range0(17, 19)) },
];

/* ---------- Chương 1 (đang bổ sung dần) ---------- */
const CH1_BODY = pagesToLatex(ALG_PAGES_1);
export const FULL_LATEX_DOCUMENT_ALG1 =
  ALG_PREAMBLE +
  '\n% =====================================================================\n% CHƯƠNG 1 — RECURSION (trang in 21–68)\n% =====================================================================\n' +
  (CH1_BODY || '% (đang bổ sung)') +
  DOC_END;

export const LATEX_SECTIONS_ALG1 = [
  { id: 'full', pageNumber: 'Tr. 21–68', title: 'Toàn bộ Chương 1', subtitle: 'Recursion — bản dịch đầy đủ', latexCode: FULL_LATEX_DOCUMENT_ALG1 },
];
