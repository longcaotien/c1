import React from 'react';
import { Database, Lightbulb, BookOpenText, TerminalSquare } from 'lucide-react';
import { SQLCh1P1 } from './SQLChapter1P1';
import { SQLCh1P2 } from './SQLChapter1P2';
import { HFH2 } from './SQLBoxes';

/* ==========================================================================
   SQL — CHƯƠNG 1: DATABASES AND TABLES (Head First SQL, 2nd Edition)
   BẢN DỊCH TIẾNG VIỆT ĐẦY ĐỦ 96 TRANG SÁCH — KHÔNG CẮT BỚT NỘI DUNG.
   Gồm: Phần 1 (mở đầu → các bước tạo bảng) + Phần 2 (hỏi-đáp → ô chữ,
   hộp công cụ, bullet points) + phụ lục thuật ngữ & điểm chính.
   ========================================================================== */

const TERMS: [string, string][] = [
  ['database', 'vật chứa giữ các bảng và các cấu trúc SQL khác liên quan tới những bảng đó'],
  ['table', 'cấu trúc tổ chức dữ liệu thành các cột (danh mục) và các hàng (bản ghi)'],
  ['column / field', 'một danh mục thông tin trong bảng; column và field cùng nghĩa'],
  ['row / record', 'toàn bộ thông tin về một cá thể riêng lẻ; row và record cùng nghĩa'],
  ['relational database', 'cơ sở dữ liệu quan hệ: thông tin lưu ở định dạng bảng hàng-cột'],
  ['RDBMS', 'hệ quản trị cơ sở dữ liệu quan hệ — công cụ dùng ngôn ngữ SQL (sách dùng MySQL)'],
  ['SQL', 'ngôn ngữ lập trình để lưu trữ & truy xuất dữ liệu dạng bảng; đọc “S-Q-L” hoặc “sequel”'],
  ['CREATE DATABASE', 'lệnh tạo database mới; tên phải duy nhất, không dấu cách'],
  ['USE', 'lệnh bảo RDBMS chuyển vào làm việc trong một database; mỗi lúc một database'],
  ['CREATE TABLE', 'lệnh tạo bảng: tên bảng + danh sách cột kèm kiểu dữ liệu, kết thúc bằng ;'],
  ['DROP TABLE', 'lệnh xóa bảng CÙNG toàn bộ dữ liệu trong nó — dùng cực kỳ cẩn thận'],
  ['DROP TABLE IF EXISTS', 'biến thể an toàn: chỉ xóa nếu bảng tồn tại, không thì không làm gì'],
  ['DESC / DESCRIBE', 'liệt kê các cột của một bảng kèm kiểu dữ liệu; “n rows in set” = số cột'],
  ['SHOW databases;', 'liệt kê mọi database bạn được truy cập (MySQL)'],
  ['SHOW tables;', 'kiểm tra kép các bảng còn lại trong database hiện hành (MySQL)'],
  ['CHAR / CHARACTER', 'kiểu văn bản độ dài cố định n ký tự, vd CHAR(1) cho “yes”/“no”'],
  ['VARCHAR', 'kiểu văn bản độ dài co giãn, tối đa 65.535 ký tự; thường đặt hạn mức vd VARCHAR(30)'],
  ['INTEGER / INT', 'kiểu số nguyên kể cả số âm, không phần thập phân'],
  ['DECIMAL / DEC', 'kiểu số có thập phân; chỉ định tổng chữ số và chữ số sau dấu phẩy, vd DEC(4,1)'],
  ['DATE', 'kiểu ngày tháng ‘YYYY-MM-DD’, không kèm giờ'],
  ['DATETIME', 'kiểu ngày + giờ định dạng 24 giờ ‘YYYY-MM-DD HH:MM:SS’; TIME chỉ giữ giờ'],
  ['BLOB', 'kiểu giữ tệp nhị phân lớn: tài liệu, ảnh, nhạc — tốn chỗ và không tính toán được'],
  ['semicolon (;)', 'dấu kết thúc câu lệnh SQL; MySQL bắt buộc — thiếu nó console sẽ chờ thêm'],
  ['underscore (_)', 'dấu gạch dưới thay cho dấu cách trong tên database/bảng/cột'],
];

const KEYPOINTS: string[] = [
  'Chia dữ liệu thành các danh mục logic trước khi tạo bảng — mỗi danh mục sẽ là một cột.',
  'Mọi bảng phải thuộc về một database; tạo database bằng CREATE DATABASE rồi chuyển vào bằng USE.',
  'Tên database và tên bảng trong cùng database phải duy nhất; khác database thì được trùng tên.',
  'Tên không chứa dấu cách (dùng gạch dưới); tránh ký tự đặc biệt; nhất quán một quy ước đặt tên.',
  'CREATE TABLE = tên bảng + danh sách “tên cột kiểu_dữ liệu” ngăn bằng phẩy (cột cuối không phẩy) + );',
  'Chọn kiểu dữ liệu sát nhất: đoán non ký tự sẽ lỗi khi vượt hạn mức, đoán già thì lãng phí bộ nhớ.',
  'SQL không phân biệt hoa/thường nhưng nên VIẾT HOA từ khóa để dễ đọc; mọi lệnh kết thúc bằng ;.',
  'Kiểm tra bảng bằng DESC; thêm cột vào bảng trống bằng DROP TABLE rồi CREATE TABLE lại (bảng đầy dữ liệu: xem Chương 6 về ALTER).',
];

export const SQLChapter1: React.FC<{ showSolutions?: boolean }> = ({ showSolutions = false }) => (
  <div className="space-y-6">
    {/* ---------------- BANNER CHƯƠNG ---------------- */}
    <div className="overflow-hidden rounded-xl border border-[#00758f]/40 bg-gradient-to-br from-[#062b36] via-[#0a4a5c] to-[#00758f] text-white shadow-lg">
      <div className="flex flex-wrap items-center gap-3 px-5 py-4">
        <Database className="h-9 w-9 shrink-0 text-cyan-200" />
        <div>
          <div className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200">
            Head First SQL · 2nd Edition (Early Release) · Kimberly Fessel
          </div>
          <h1 className="font-sans text-xl font-black leading-tight sm:text-2xl">
            Chương 1. Databases and Tables: Organizing Your Information
          </h1>
          <div className="font-sans text-[12px] text-cyan-100/90">
            Cơ sở dữ liệu và Bảng: Tổ chức thông tin của bạn — bản dịch tiếng Việt ĐẦY ĐỦ (96 trang sách, Hình 1-1 → 1-96)
          </div>
        </div>
      </div>
      <div className="grid gap-px bg-white/15 sm:grid-cols-3">
        {[
          [<BookOpenText key="a" className="h-4 w-4" />, '96 trang sách · 12 mục chính'],
          [<TerminalSquare key="b" className="h-4 w-4" />, '14 cửa sổ console MySQL nguyên bản'],
          [<Lightbulb key="c" className="h-4 w-4" />, '11 bài tập + lời giải đầy đủ'],
        ].map(([ic, t], i) => (
          <div key={i} className="flex items-center gap-2 bg-[#062b36]/70 px-4 py-2 font-sans text-[11.5px] font-semibold text-cyan-50">
            {ic}
            {t}
          </div>
        ))}
      </div>
    </div>

    {/* ---------------- GHI CHÚ EARLY RELEASE ---------------- */}
    <div className="rounded-md border border-stone-300 bg-stone-50 px-4 py-3 font-sans text-[11.5px] leading-relaxed text-stone-600">
      <b className="text-stone-800">GHI CHÚ CHO ĐỘC GIẢN BẢN EARLY RELEASE:</b> Với ebook Early
      Release, bạn nhận sách ở dạng sớm nhất — nội dung thô chưa biên tập của tác giả — để tận dụng
      các công nghệ này từ rất lâu trước khi sách chính thức phát hành. Đây sẽ là chương 1 của cuốn
      sách hoàn chỉnh. Lưu ý rằng kho GitHub sẽ được kích hoạt sau này. Nếu bạn có góp ý về cách
      cải thiện nội dung và/hoặc ví dụ, hoặc nhận thấy tài liệu còn thiếu trong chương này, hãy
      liên hệ biên tập viên tại mpotter@oreilly.com.
    </div>

    {/* ---------------- NỘI DUNG ĐẦY ĐỦ ---------------- */}
    <SQLCh1P1 showSolutions={showSolutions} />
    <SQLCh1P2 showSolutions={showSolutions} />

    {/* ---------------- PHỤ LỤC THUẬT NGỮ & ĐIỂM CHÍNH ---------------- */}
    <HFH2>Phụ lục A — Thuật ngữ chương 1 (song ngữ)</HFH2>
    <div className="overflow-hidden rounded-lg border border-stone-300 shadow-xs">
      <table className="w-full border-collapse bg-white font-sans text-[12px]">
        <tbody>
          {TERMS.map(([t, d], i) => (
            <tr key={t} className={i % 2 ? 'bg-stone-50' : ''}>
              <td className="w-52 border-b border-stone-200 px-3 py-1.5 align-top font-mono font-bold text-[#00566b]">{t}</td>
              <td className="border-b border-stone-200 px-3 py-1.5 align-top text-stone-700">{d}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <HFH2>Phụ lục B — 8 điểm cần nhớ của chương</HFH2>
    <ol className="space-y-1.5 rounded-lg border border-[#00758f]/30 bg-[#eaf5f8] p-4 font-sans text-[12.5px] leading-relaxed text-stone-800">
      {KEYPOINTS.map((k, i) => (
        <li key={i} className="flex gap-2">
          <span className="font-black text-[#00758f]">{i + 1}.</span>
          <span>{k}</span>
        </li>
      ))}
    </ol>
  </div>
);

export default SQLChapter1;
