import React from 'react';
import { PageWrapper, QuestionBox, CalloutBox } from './TextbookPages';
import {
  Fig26_1,
  FigAcidElectrons,
  FigCarboxylate,
  Table26_1,
  Figure26_2,
  Figure26_3,
  Figure26_4,
  FigEthanoylChloride,
  EqOxidationHalf,
  Figure26_5,
  FigDeltaAcyl,
  EqHydrolysisPropanoyl,
  Figure26_6,
  EqEthanolEster,
  EqPhenoxide,
  EqPhenylBenzoate,
  EqAmineAmide,
  CAP26,
} from './TextbookFigures26';

/* ==========================================================================
   CHƯƠNG 26: CARBOXYLIC ACIDS AND THEIR DERIVATIVES (TRANG 393 – 399)
   Bản dịch tiếng Việt chuẩn form sách gốc Cambridge — KHÔNG CẮT BỚT
   ========================================================================== */

const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-lg font-bold text-[#b8291d] font-sans mt-1 mb-2 leading-snug">{children}</h2>
);
const H3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-[14px] font-bold text-[#c4574a] font-sans mt-3 mb-1.5 leading-snug">{children}</h3>
);
const P: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`mb-2.5 text-justify text-[13px] leading-relaxed text-stone-800 font-sans ${className}`}>{children}</p>
);
const Eq: React.FC<{ children: React.ReactNode; note?: string }> = ({ children, note }) => (
  <div className="my-2.5 py-2 px-3 bg-white rounded border border-stone-300 font-sans text-[12.5px] text-center">
    <span className="font-mono font-semibold text-stone-900">{children}</span>
    {note && <span className="block text-[11px] text-stone-500 mt-0.5">{note}</span>}
  </div>
);
const Bullets: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1 mb-2.5 text-[13px] text-stone-800 font-sans">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
);

export interface TextbookPages26Props {
  selectedPageFilter: string;
  showSolutionsGlobal: boolean;
  onViewPageLatex?: (pageId: string) => void;
}

export const TextbookPages26: React.FC<TextbookPages26Props> = ({
  selectedPageFilter,
  showSolutionsGlobal,
  onViewPageLatex,
}) => {
  const show = (id: string) => selectedPageFilter === 'all' || selectedPageFilter === id;

  return (
    <div className="space-y-6">
      {/* ==================== TRANG 393 — MỞ ĐẦU CHƯƠNG ==================== */}
      {show('p393') && (
        <PageWrapper pageNumber={393} side="left" pageId="p393" onViewPageLatex={onViewPageLatex}>
          <div className="my-3 rounded-lg bg-[#0d2b33] px-6 py-6 text-white shadow">
            <div className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#e57373]">
              Cambridge International A Level Chemistry
            </div>
            <h1 className="mt-2 font-sans text-2xl font-bold leading-tight">
              Chương 26: Carboxylic acids và các dẫn xuất của chúng
            </h1>
            <p className="mt-1 font-sans text-[13px] text-cyan-100">Carboxylic acids and their derivatives</p>
          </div>
          <H2>Mục tiêu học tập (Learning outcomes)</H2>
          <P>Sau chương này, bạn cần có khả năng:</P>
          <Bullets
            items={[
              <>giải thích độ acid tương đối của các carboxylic acid và của các ethanoic acid thế chlorine;</>,
              <>mô tả cách một số carboxylic acid, chẳng hạn methanoic acid và ethanedioic acid, có thể bị oxi hoá tiếp;</>,
              <>mô tả các phản ứng của carboxylic acid trong quá trình tạo thành acyl chloride;</>,
              <>mô tả phản ứng thuỷ phân của acyl chloride;</>,
              <>mô tả các phản ứng của acyl chloride với alcohol, phenol và amine bậc một;</>,
              <>
                giải thích độ dễ thuỷ phân tương đối của acyl chloride, alkyl chloride và aryl chloride, bao gồm cơ chế
                ngưng tụ (cộng hợp–loại) của phản ứng thuỷ phân acyl chloride.
              </>,
            ]}
          />
          <div className="rounded-md border border-stone-300 bg-stone-50 p-3 font-sans text-[12px] italic text-stone-600">
            Ảnh mở đầu chương: đàn kiến đỏ dệt tổ bằng lá — acid trong tự nhiên (kiến tiết ra methanoic acid).
          </div>
        </PageWrapper>
      )}

      {/* ==================== TRANG 394 ==================== */}
      {show('p394') && (
        <PageWrapper pageNumber={394} side="right" pageId="p394" onViewPageLatex={onViewPageLatex}>
          <H2>Giới thiệu (Introduction)</H2>
          <P>
            Ta dùng nhiều carboxylic acid quanh nhà và trong thức ăn. Giấm ăn được dùng làm chất bảo quản và trong nấu
            nướng. Một carboxylic acid phổ biến khác là citric acid, chất tạo vị chua gắt cho các loại quả họ cam quýt,
            và là ascorbic acid — chính là vitamin C trong cùng những loại quả đó.
          </P>
          <Fig26_1 />
          <H2>Tính acid của carboxylic acid (The acidity of carboxylic acids)</H2>
          <P>
            Carboxylic acid thể hiện đầy đủ các phản ứng điển hình của một acid nhờ sự có mặt của ion H⁺(aq) dư trong
            dung dịch nước của chúng (xem trang 307). Ví dụ, chúng phản ứng với base tạo muối và nước. Muối của chúng
            được gọi là carboxylate. Muối carboxylate tạo bởi phản ứng của ethanoic acid với sodium hydroxide được gọi
            là sodium ethanoate, CH₃COO⁻Na⁺.
          </P>
          <P>
            Carboxylic acid là các acid yếu. Phần lớn phân tử của chúng không phân li trong nước. Ví dụ:
          </P>
          <Eq note="ethanoic acid ⇌ ion ethanoate + H⁺(aq); cân bằng lệch hẳn về trái">
            CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq)
          </Eq>
          <P>
            Vị trí của cân bằng này lệch hẳn về phía trái. Hằng số phân li Kₐ của ethanoic acid ở 25°C là 1.7 × 10⁻⁵ mol
            dm⁻³ (xem trang 308). Hãy nhớ rằng giá trị Kₐ càng nhỏ thì acid càng yếu.
          </P>
          <P>Carboxylic acid là acid mạnh hơn alcohol.</P>
          <Bullets
            items={[
              <>Liên kết O—H trong carboxylic acid bị làm yếu đi bởi nhóm carbonyl, C=O.</>,
            ]}
          />
          <FigAcidElectrons />
          <Bullets
            items={[
              <>
                Ion carboxylate được bền hoá bởi sự delocalise electron quanh nhóm —COO⁻. Sự delocalise này trải đều điện
                tích âm trên toàn nhóm carboxylate, làm giảm mật độ điện tích của nó và khiến nó kém khả năng liên kết
                với ion H⁺(aq) để tái tạo phân tử acid chưa phân li.
              </>,
            ]}
          />
          <FigCarboxylate />
          <P>
            Các nhóm hút electron liên kết với nguyên tử carbon cạnh nhóm —COOH làm acid mạnh lên. Có hai lý do cho
            điều này:
          </P>
          <Bullets
            items={[
              <>các nhóm hút electron làm yếu thêm liên kết O—H trong phân tử acid chưa phân li;</>,
              <>
                các nhóm hút electron mở rộng sự delocalise của điện tích âm trên nhóm —COO⁻ của ion carboxylate, làm
                tăng thêm độ bền của nhóm —COO⁻ và khiến nó kém khả năng liên kết với ion H⁺(aq).
              </>,
            ]}
          />
          <P>
            Các nguyên tử chlorine là ví dụ về nhóm hút electron. Hằng số phân li của ethanoic acid và ba dẫn xuất thế
            chlorine của nó được trình bày trong Bảng 26.1.
          </P>
          <Table26_1 />
          <P>
            Trichloroethanoic acid, CCl₃COOH, có ba nguyên tử Cl hút electron mạnh, tất cả đều kéo electron khỏi nhóm
            —COOH, làm yếu liên kết O—H hơn nhiều so với các acid khác trong Bảng 26.1. Một khi liên kết O—H đã đứt,
            anion tạo thành còn được bền hoá thêm bởi ba nguyên tử Cl hút electron, khiến nó kém hút ion H⁺(aq) hơn.
            Điều này làm CCl₃COOH thành acid mạnh nhất trong các acid liệt kê ở Bảng 26.1 vì nó có nhiều nguyên tử Cl
            nhất (xem Hình 26.2).
          </P>
        </PageWrapper>
      )}

      {/* ==================== TRANG 395 ==================== */}
      {show('p395') && (
        <PageWrapper pageNumber={395} side="left" pageId="p395" onViewPageLatex={onViewPageLatex}>
          <Figure26_2 />
          <P>
            Ethanoic acid là acid yếu nhất trong Bảng 26.1, vì nhóm methyl là nhóm cho electron. Điều này có tác dụng
            ngược lại so với các nhóm hút electron:
          </P>
          <Bullets
            items={[
              <>nó làm bền thêm liên kết O—H trong nhóm —COOH của acid;</>,
              <>
                nó đẩy điện tích âm về phía nhóm —COO⁻ của ion carboxylate, khiến nhóm này dễ nhận ion H⁺(aq) hơn.
              </>,
            ]}
          />
          <QuestionBox
            number="1"
            showSolutionsGlobal={showSolutionsGlobal}
            solution={
              <>
                <p>
                  <strong>a</strong> Thứ tự từ mạnh nhất: CH₃CHClCOOH &gt; CH₂ClCH₂COOH? Không — đề cho ba acid:
                  CH₃CH₂COOH (propanoic), CH₃CCl₂COOH (2,2-dichloropropanoic), CH₃CHClCOOH (2-chloropropanoic). Thứ tự
                  đúng: CH₃CCl₂COOH (mạnh nhất) &gt; CH₃CHClCOOH &gt; CH₃CH₂COOH (yếu nhất).
                </p>
                <p>
                  <strong>b</strong> Ethanoic acid có nhóm C=O hút electron làm yếu liên kết O—H và ion CH₃COO⁻ được bền
                  hoá bởi delocalise điện tích âm trên —COO⁻; ethanol không có C=O và ion ethoxide C₂H₅O⁻ không được bền
                  hoá tương tự, nên ethanoic acid phân li ra H⁺ dễ hơn nhiều.
                </p>
                <p>
                  <strong>c</strong> Methanoic acid mạnh hơn ethanoic acid: nhóm CH₃ trong ethanoic acid cho electron,
                  làm bền liên kết O—H và làm đậm đặc thêm điện tích âm trên —COO⁻ (dễ nhận lại H⁺); HCOOH không có nhóm
                  cho electron đó nên phân li mạnh hơn.
                </p>
              </>
            }
          >
            <p>
              <strong>a</strong> Sắp xếp các acid sau theo thứ tự độ mạnh giảm dần, bắt đầu bằng acid mạnh nhất:{' '}
              <span className="font-mono">CH₃CH₂COOH · CH₃CCl₂COOH · CH₃CHClCOOH</span>
            </p>
            <p>
              <strong>b</strong> Giải thích vì sao ethanoic acid là acid mạnh hơn ethanol.
            </p>
            <p>
              <strong>c</strong> Dự đoán acid nào mạnh hơn — methanoic acid hay ethanoic acid — và giải thích lập luận
              của bạn.
            </p>
          </QuestionBox>
          <H2>Oxi hoá hai carboxylic acid (Oxidation of two carboxylic acids)</H2>
          <P>
            Ở Chương 17 bạn đã thấy alcohol bậc một có thể bị oxi hoá bởi dung dịch acidified potassium dichromate(VI)
            tạo aldehyde, và oxi hoá tiếp thì tạo carboxylic acid (xem trang 236). Các carboxylic acid điều chế được
            thường không bị oxi hoá thêm nữa.
          </P>
          <P>
            Tuy nhiên, methanoic acid (HCOOH) là chất khử mạnh hơn các carboxylic acid khác, nên nó có thể bị oxi hoá
            tiếp.
          </P>
          <Figure26_3 />
          <P>
            Quá trình này gồm tác nhân oxi hoá phá vỡ phân tử methanoic acid, tạo thành <strong>carbon dioxide</strong>.
            Phản ứng oxi hoá này có thể xảy ra ngay khi đun ấm với các tác nhân oxi hoá nhẹ (như thuốc thử Fehling hoặc
            Tollens dùng để phân biệt aldehyde với ketone — xem trang 239).
          </P>
          <P>
            Trong phép thử dương tính với aldehyde, ion Cu²⁺ trong dung dịch Fehling bị khử về ion Cu⁺, kết tủa dạng
            copper(I) oxide màu đỏ. Khi methanoic acid bị oxi hoá bởi dung dịch Fehling, ta cũng thu được cùng kết quả
            positive test ấy. Với thuốc thử Tollens, ion bạc Ag⁺ bị khử về bạc kim loại khi nó oxi hoá methanoic acid
            (cũng như trong phép thử dương tính với aldehyde).
          </P>
          <P>
            Nửa phương trình oxi hoá methanoic acid, viết theo cách chuyển electron sang một tác nhân oxi hoá, là:
          </P>
          <EqOxidationHalf />
          <Eq>
            HCOOH + [O] ⟶ CO₂ + H₂O
            <span className="block text-[11px] font-sans font-normal text-stone-500 mt-0.5">
              hoặc viết theo cách cộng oxygen từ tác nhân oxi hoá
            </span>
          </Eq>
          <P>
            Sự oxi hoá methanoic acid này cũng xảy ra với các tác nhân oxi hoá mạnh hơn như dung dịch acidified
            potassium manganate(VII) — làm mất màu tím của dung dịch — hoặc potassium dichromate(VI) — chuyển dung
            dịch màu cam thành màu xanh lục.
          </P>
        </PageWrapper>
      )}

      {/* ==================== TRANG 396 ==================== */}
      {show('p396') && (
        <PageWrapper pageNumber={396} side="right" pageId="p396" onViewPageLatex={onViewPageLatex}>
          <P>
            Một ví dụ phổ biến khác về carboxylic acid có thể bị oxi hoá bởi các tác nhân oxi hoá mạnh hơn này là
            ethanedioic acid (một dicarboxylic acid). Công thức phân tử của nó là H₂C₂O₄. Công thức cấu tạo của nó là
            HOOC—COOH hoặc (COOH)₂, và công thức hiển thị của nó được vẽ ở Hình 26.4.
          </P>
          <Figure26_4 />
          <P>
            Một dung dịch ethanedioic acid (có thêm sulfuric acid) có thể dùng trong chuẩn độ để chuẩn hoá dung dịch
            potassium manganate(VII). Cũng như với methanoic acid, quá trình oxi hoá tạo ra carbon dioxide và nước.
            Ethanedioic acid dạng rắn có thể được cân chính xác để pha một dung dịch chuẩn có nồng độ biết trước. Dung
            dịch này được đun ấm trong một bình nón (conical flask), và dung dịch potassium manganate(VII) cần chuẩn
            hoá được chảy xuống từ burette. Điểm cuối của chuẩn độ được nhận biết khi việc thêm một giọt dung dịch
            manganate(VII) màu tím làm dung dịch chuyển sang màu hồng. Điều này xảy ra khi toàn bộ ethanedioic acid đã
            bị oxi hoá.
          </P>
          <P>Phương trình ion cân bằng cho phản ứng oxi hoá khử này là:</P>
          <Eq note="2 MnO₄⁻ + 6 H⁺ + 5 H₂C₂O₄ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O">
            2MnO₄⁻ + 6H⁺ + 5H₂C₂O₄ ⟶ 2Mn²⁺ + 10CO₂ + 8H₂O
          </Eq>
          <P>
            Các ion manganese(II) tạo thành xúc tác cho phản ứng. Đây là một ví dụ của <strong>autocatalysis</strong>
            (tự xúc tác), trong đó một trong các sản phẩm của phản ứng đóng vai trò chất xúc tác cho chính phản ứng đó.
          </P>
          <QuestionBox
            number="2"
            showSolutionsGlobal={showSolutionsGlobal}
            solution={
              <>
                <p>
                  <strong>a</strong> Vì khi đun hồi lưu với dung dịch acidified potassium dichromate(VI) dư, methanoic
                  acid tạo thành lại là chất khử mạnh hơn các carboxylic acid khác nên tiếp tục bị oxi hoá thành CO₂
                  và H₂O; do đó không thể thu được methanoic acid bằng cách này.
                </p>
                <p>
                  <strong>b</strong> Hai phương trình tương tự cho ethanedioic acid:{' '}
                  <span className="font-mono">H₂C₂O₄ ⟶ 2CO₂ + 2H⁺ + 2e⁻</span> (chuyển electron, C từ +3 lên +4) và{' '}
                  <span className="font-mono">H₂C₂O₄ + [O] ⟶ 2CO₂ + H₂O</span> (cộng oxygen từ tác nhân oxi hoá).
                </p>
                <p>
                  <strong>c i</strong> Vì phản ứng có năng lượng hoạt hoá cao / rất chậm ở nhiệt độ phòng; đun nóng làm
                  phản ứng xảy ra đủ nhanh (và khi Mn²⁺ tạo thành, cơ chế tự xúc tác làm phản ứng nhanh dần).
                </p>
                <p>
                  <strong>c ii</strong> n(H₂C₂O₄) = 0.0250 dm³ × 0.0500 mol dm⁻³ = 1.25 × 10⁻³ mol. Tỉ lệ MnO₄⁻ :
                  H₂C₂O₄ = 2 : 5 → n(MnO₄⁻) = (2/5) × 1.25 × 10⁻³ = 5.00 × 10⁻⁴ mol. Nồng độ = 5.00 × 10⁻⁴ mol ÷
                  0.00865 dm³ = <strong>0.0578 mol dm⁻³</strong>.
                </p>
              </>
            }
          >
            <p>
              <strong>a</strong> Vì sao methanoic acid không bao giờ được điều chế bằng cách đun hồi lưu methanol với
              dung dịch acidified potassium dichromate(VI)?
            </p>
            <p>
              <strong>b</strong> Xem lại hai nửa phương trình cho quá trình oxi hoá methanoic acid. Hãy viết hai phương
              trình tương tự biểu diễn quá trình oxi hoá ethanedioic acid.
            </p>
            <p>
              <strong>c i</strong> Trong một phép chuẩn độ giữa dung dịch ethanedioic acid và potassium manganate(VII),
              ethanedioic acid được đun nóng trong bình nón của nó trước khi thêm dung dịch potassium manganate(VII) từ
              burette. Hãy đề xuất lý do.
            </p>
            <p>
              <strong>ii</strong> Trong một thí nghiệm chuẩn hoá dung dịch potassium manganate(VII), 25.0 cm³ dung dịch
              chuẩn ethanedioic acid 0.0500 mol dm⁻³ đã bị oxi hoá hoàn toàn bởi một titre 8.65 cm³ dung dịch potassium
              manganate(VII). Nồng độ của dung dịch potassium manganate(VII) là bao nhiêu?
            </p>
          </QuestionBox>
          <H2>Acyl chlorides</H2>
          <H3>Điều chế acyl chloride (Making acyl chlorides)</H3>
          <P>
            Acyl chloride có cấu trúc tương tự một carboxylic acid nhưng nhóm —OH đã được thay bằng một nguyên tử Cl.
            Công thức hiển thị của ethanoyl chloride là:
          </P>
          <FigEthanoylChloride />
          <P>Công thức cấu tạo của ethanoyl chloride có thể viết là CH₃COCl.</P>
          <P>
            Ta có thể điều chế acyl chloride từ carboxylic acid tương ứng bằng phosphorus(V) chloride, phosphorus(III)
            chloride hoặc sulfur dichloride oxide (SOCl₂).
          </P>
          <P className="mb-1">Với phosphorus(V) chloride:</P>
          <Eq note="Không cần điều kiện đặc biệt cho phản ứng này.">CH₃COOH + PCl₅ ⟶ CH₃COCl + POCl₃ + HCl</Eq>
          <P className="mb-1">Với phosphorus(III) chloride:</P>
          <Eq note="Cần đun nóng cho phản ứng này.">3CH₃COOH + PCl₃ ⟶ 3CH₃COCl + H₃PO₃</Eq>
          <P className="mb-1">Với sulfur dichloride oxide:</P>
          <Eq note="Không cần điều kiện đặc biệt cho phản ứng này.">CH₃COOH + SOCl₂ ⟶ CH₃COCl + SO₂ + HCl</Eq>
          <QuestionBox
            number="3"
            showSolutionsGlobal={showSolutionsGlobal}
            solution={
              <>
                <p>
                  <strong>a</strong> CH₃CH₂COOH + SOCl₂ ⟶ CH₃CH₂COCl + SO₂ + HCl (không cần điều kiện đặc biệt).
                </p>
                <p>
                  <strong>b</strong> 3HCOOH + PCl₃ ⟶ 3HCOCl + H₃PO₃ (cần đun nóng).
                </p>
                <p>
                  <strong>c</strong> CH₃CH₂CH₂COOH + PCl₅ ⟶ CH₃CH₂CH₂COCl + POCl₃ + HCl (không cần điều kiện đặc
                  biệt).
                </p>
              </>
            }
          >
            <p>
              Viết phương trình cân bằng, dùng công thức cấu tạo cho các hợp chất hữu cơ, và nêu điều kiện cần thiết, để
              biểu diễn sự tạo thành:
            </p>
            <p className="pl-4">
              <strong>a</strong> propanoyl chloride từ một carboxylic acid phù hợp và SOCl₂
            </p>
            <p className="pl-4">
              <strong>b</strong> methanoyl chloride từ một carboxylic acid phù hợp và PCl₃
            </p>
            <p className="pl-4">
              <strong>c</strong> butanoyl chloride từ một carboxylic acid phù hợp và PCl₅
            </p>
          </QuestionBox>
        </PageWrapper>
      )}

      {/* ==================== TRANG 397 ==================== */}
      {show('p397') && (
        <PageWrapper pageNumber={397} side="left" pageId="p397" onViewPageLatex={onViewPageLatex}>
          <H2>Các phản ứng của acyl chloride (Reactions of acyl chlorides)</H2>
          <P>
            Nhiều hợp chất hữu ích có thể được tổng hợp từ carboxylic acid. Tuy nhiên, các phản ứng tổng hợp cần dùng
            đôi khi khó thực hiện vì carboxylic acid khá trơ. Một cách khắc phục là trước hết chuyển carboxylic acid
            thành một <strong>acyl chloride</strong>. Acyl chloride hoạt động mạnh hơn carboxylic acid rất nhiều.
          </P>
          <P>
            Như ta đã thấy ở trang 396, acyl chloride có cấu trúc tương tự carboxylic acid với nhóm —OH được thay bằng
            nguyên tử Cl. Vậy nhóm chức —COOH trở thành nhóm —COCl. Công thức cấu tạo của acyl chloride có thể viết là
            RCOCl, trong đó R là nhóm alkyl hoặc aryl. Ví dụ, propanoyl chloride viết được là CH₃CH₂COCl.
          </P>
          <P>Công thức cấu tạo của benzoic acid và dẫn xuất benzoyl chloride của nó được vẽ ở Hình 26.5.</P>
          <Figure26_5 />
          <P>
            Acyl chloride là những hợp chất hoạt động mạnh. Nguyên tử carbon carbonyl bị hút electron bởi cả Cl lẫn O —
            cả hai đều là nguyên tử hút electron mạnh. Điều này khiến carbon carbonyl mang điện tích dương riêng phần
            khá lớn và đặc biệt dễ bị các nucleophile tấn công.
          </P>
          <FigDeltaAcyl />
          <P>
            Acyl chloride là những chất lỏng hoạt động mạnh. Khi phản ứng với nucleophile, liên kết C=Cl đứt và khói
            trắng hydrogen chloride, HCl, bay ra. Để tổng quát hoá các phản ứng của chúng, ta viết:
          </P>
          <Eq note="HZ có thể là nước, một alcohol, ammonia hoặc một amine">RCOCl + HZ ⟶ ROZ + HCl</Eq>
          <P>
            trong đó HZ chứa một nguyên tử oxygen hoặc nitrogen mang cặp electron tự do có thể cho đi. Vì thế HZ có thể
            đóng vai trò một nucleophile.
          </P>
          <CalloutBox title="THUỶ PHÂN ACYL CHLORIDE (HYDROLYSIS OF ACYL CHLORIDES)">
            <p>
              Nước là nucleophile phù hợp để tấn công phân tử acyl chloride. Một cặp electron tự do trên nguyên tử
              oxygen của nước khởi đầu cuộc tấn công vào carbon carbonyl mang δ+. Phản ứng tạo ra một carboxylic acid
              và hydrogen chloride. Đây là một ví dụ của phản ứng thuỷ phân, tức là sự phá vỡ một hợp chất bởi nước.
              Ví dụ:
            </p>
            <EqHydrolysisPropanoyl />
            <p>
              Có thể thêm acyl chloride vào nước bằng pipette nhỏ giọt. Phản ứng xảy ra tức thì và ta quan sát được
              khói trắng HCl bốc lên từ chất lỏng.
            </p>
          </CalloutBox>
          <P>
            Hình 26.6 trình bày cơ chế của phản ứng thuỷ phân, cho thấy cuộc tấn công đầu tiên bởi một phân tử nước
            đóng vai nucleophile, tiếp sau là sự loại bỏ một phân tử hydrogen chloride.
          </P>
          <Figure26_6 />
          <P>
            Phản ứng thuỷ phân này có thể được xếp loại là một phản ứng ngưng tụ, vì có bước cộng ban đầu của nước vào
            liên kết C=O, tiếp theo là sự loại bỏ một phân tử nhỏ — trong trường hợp này là HCl.
          </P>
          <P>
            Phản ứng này mãnh liệt hơn nhiều so với phản ứng thuỷ phân của chloroalkane (xem trang 219). Phản ứng thuỷ
            phân chloroalkane cần một kiềm mạnh, chẳng hạn dung dịch sodium hydroxide, và phải đun hồi lưu với
            chloroalkane để thuỷ phân nó. Nucleophile cần cho thuỷ phân chloroalkane là ion hydroxide mang điện tích
            âm, OH⁻. Ngược lại, một phân tử nước trung hoà đã đủ để thuỷ phân acyl chloride nhanh chóng ở nhiệt độ
            phòng. Khác biệt này là do nguyên tử carbon liên kết với chlorine trong acyl chloride mang δ+ không mạnh
            bằng… xin xem tiếp trang sau.
          </P>
        </PageWrapper>
      )}

      {/* ==================== TRANG 398 ==================== */}
      {show('p398') && (
        <PageWrapper pageNumber={398} side="right" pageId="p398" onViewPageLatex={onViewPageLatex}>
          <P>
            …nguyên tử carbon liên kết với nguyên tử oxygen. Nó có hai nguyên tử hút electron mạnh kéo electron rời xa
            nó. Do đó cuộc tấn công bởi nucleophile nhanh hơn nhiều.
          </P>
          <P>
            Các aryl chloride, chẳng hạn chlorobenzene, sẽ không bị thuỷ phân. Nguyên tử carbon liên kết với chlorine
            là một phần của hệ π delocalised của vòng benzene. Các orbital p trên nguyên tử Cl có xu hướng xen phủ với
            các electron π delocalised của vòng. Điều này khiến liên kết C—Cl có một phần đặc tính liên kết đôi, làm nó
            bền hơn, và phản ứng thuỷ phân không xảy ra.
          </P>
          <div className="my-3 rounded border border-[#c5d8a8] bg-[#e8f0d8] p-3.5 font-sans text-[13px] leading-relaxed text-stone-800">
            <p className="mb-1">Độ dễ thuỷ phân, bắt đầu từ hợp chất dễ bị phá vỡ nhất, là:</p>
            <p className="font-mono font-semibold text-stone-900">acyl chloride &gt; chloroalkane &gt; aryl chloride</p>
          </div>
          <QuestionBox
            number="4"
            showSolutionsGlobal={showSolutionsGlobal}
            solution="Carbon carbonyl của acyl chloride mang δ+ lớn hơn nhiều (bị cả O và Cl hút electron) và có liên kết C=O để nucleophile tấn công (cơ chế cộng hợp–loại); ở alcohol không có carbon nào phân cực mạnh như vậy nên phản ứng với nucleophile chậm hơn nhiều."
          >
            <p>Trong phản ứng với một nucleophile, hãy giải thích vì sao acyl chloride phản ứng nhanh hơn một alcohol.</p>
          </QuestionBox>
          <QuestionBox
            number="5"
            showSolutionsGlobal={showSolutionsGlobal}
            solution={
              <>
                <p>
                  <strong>a</strong> Propanoic acid (CH₃CH₂COOH) và hydrogen chloride (HCl).
                </p>
                <p>
                  <strong>b i</strong> Thứ tự từ dễ thuỷ phân nhất: CH₃CH₂COCl (acyl chloride) &gt; CH₃CH₂CH₂Cl
                  (chloroalkane) &gt; C₆H₅Cl (aryl chloride).
                </p>
                <p>
                  <strong>ii</strong> Acyl chloride: carbon carbonyl δ+ lớn, nước trung hoà tấn công ngay ở nhiệt độ
                  phòng (cộng hợp–loại). Chloroalkane: cần OH⁻ và đun hồi lưu vì C chỉ mang δ+ nhỏ. Aryl chloride: liên
                  kết C—Cl có một phần đặc tính nối đôi do xen phủ với hệ π của vòng nên rất bền, không thuỷ phân.
                </p>
                <p>
                  <strong>iii</strong> Với nước: acyl chloride phản ứng mãnh liệt, sủi bọt và bốc khói trắng HCl;
                  chloroalkane và aryl chloride không có hiện tượng gì ở nhiệt độ phòng.
                </p>
              </>
            }
          >
            <p>
              <strong>a</strong> Gọi tên các sản phẩm của phản ứng thuỷ phân propanoyl chloride.
            </p>
            <p>
              <strong>b i</strong> Sắp xếp các hợp chất sau theo thứ tự độ dễ thuỷ phân, bắt đầu bằng chất dễ phản ứng
              nhất: <span className="font-mono">C₆H₅Cl · CH₃CH₂COCl · CH₃CH₂CH₂Cl</span>
            </p>
            <p>
              <strong>ii</strong> Giải thích câu trả lời của bạn ở phần i.
            </p>
            <p>
              <strong>iii</strong> Nếu phản ứng xảy ra với nước, bạn sẽ quan sát thấy gì ở phần i?
            </p>
          </QuestionBox>
          <H2>Phản ứng với alcohol và phenol (Reaction with alcohols and phenol)</H2>
          <P>
            Khi acyl chloride phản ứng với alcohol và phenol, ta thu được ester (và HCl). Các phản ứng này xảy ra nhanh
            hơn nhiều so với phản ứng của alcohol hoặc phenol với carboxylic acid. Phản ứng của acyl chloride cũng đi
            đến hết chứ không tạo hỗn hợp cân bằng. Vì thế chúng hữu ích trong tổng hợp ester trong công nghiệp hoá
            chất.
          </P>
          <P>Ethanoyl chloride phản ứng mãnh liệt với ethanol tạo một ester:</P>
          <EqEthanolEster />
          <P>
            Với phenol, phản ứng với acyl chloride phải đun ấm. Giữa phenol và carboxylic acid không có phản ứng, nên
            muốn tạo phenyl ester thì bắt buộc phải dùng acyl chloride. Phản ứng diễn ra khi có mặt một base. Phản ứng
            ban đầu giữa phenol và base tạo ra phenoxide ion, C₆H₅O⁻, ion này đóng vai nucleophile tấn công acyl
            chloride.
          </P>
          <EqPhenoxide />
          <EqPhenylBenzoate />
          <H2>Phản ứng với amine (Reaction with amines)</H2>
          <P>
            Amine chứa nguyên tử nitrogen mang cặp electron tự do. Cặp electron tự do này sẵn sàng tấn công nguyên tử
            carbon carbonyl trong acyl chloride. Phản ứng xảy ra mãnh liệt và sản phẩm hữu cơ là một amide thế. Ví dụ:
          </P>
          <EqAmineAmide />
          <QuestionBox
            number="6"
            showSolutionsGlobal={showSolutionsGlobal}
            solution={
              <>
                <p>
                  <strong>a i</strong> ethyl ethanoate: ethanoyl chloride (CH₃COCl) + ethanol (C₂H₅OH).
                </p>
                <p>
                  <strong>ii</strong> methyl butanoate: butanoyl chloride (CH₃CH₂CH₂COCl) + methanol (CH₃OH).
                </p>
                <p>
                  <strong>iii</strong> phenyl benzoate: benzoyl chloride (C₆H₅COCl) + phenol (C₆H₅OH, có mặt base NaOH).
                </p>
                <p>
                  <strong>b</strong> CH₃CH₂COCl + CH₃CH₂CH₂NH₂ ⟶ CH₃CH₂CONHCH₂CH₂CH₃ (N-propylpropanamide) + HCl.
                </p>
              </>
            }
          >
            <p>
              <strong>a</strong> Dùng acyl chloride làm hợp chất khởi đầu trong mỗi trường hợp, hãy gọi tên các chất
              phản ứng bạn sẽ dùng để điều chế:
            </p>
            <p className="pl-4">
              <strong>i</strong> ethyl ethanoate · <strong>ii</strong> methyl butanoate · <strong>iii</strong> phenyl
              benzoate
            </p>
            <p>
              <strong>b</strong> Hoàn thành phương trình sau:{' '}
              <span className="font-mono">CH₃CH₂COCl + CH₃CH₂CH₂NH₂ ⟶ … + …</span>
            </p>
          </QuestionBox>
        </PageWrapper>
      )}

      {/* ==================== TRANG 399 ==================== */}
      {show('p399') && (
        <PageWrapper pageNumber={399} side="left" pageId="p399" onViewPageLatex={onViewPageLatex}>
          <div className="my-3 rounded-md border border-[#d8c7de] bg-[#eadfee] p-4">
            <H2>Tóm tắt (Summary)</H2>
            <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
              <Bullets
                items={[
                  <>
                    Carboxylic acid là các acid yếu. Độ mạnh của chúng tăng lên nếu nguyên tử carbon cạnh nhóm COOH có
                    gắn nguyên tử hút electron, chẳng hạn chlorine.
                  </>,
                  <>Acyl chloride (RCOCl) được điều chế bằng cách cho carboxylic acid phản ứng với PCl₅, PCl₃ hoặc SOCl₂.</>,
                  <>
                    Acyl chloride phản ứng với amine tạo amide thế. Chúng hoạt động mạnh hơn carboxylic acid tương
                    ứng.
                  </>,
                ]}
              />
              <Bullets
                items={[
                  <>
                    Acyl chloride là những chất lỏng hoạt động mạnh. Chúng dễ bị thuỷ phân bởi nước, tạo carboxylic
                    acid đồng thời bốc khói trắng hydrogen chloride.
                  </>,
                  <>
                    Acyl chloride cũng phản ứng với alcohol và phenol tạo ester. Chúng hoạt động mạnh hơn carboxylic
                    acid tương ứng.
                  </>,
                ]}
              />
            </div>
          </div>
          <div className="my-3 rounded-md border border-stone-300 bg-[#e8f4f8] p-4">
            <H2>Câu hỏi cuối chương (End-of-chapter questions)</H2>
            <QuestionBox
              number="1"
              showSolutionsGlobal={showSolutionsGlobal}
              solution={
                <>
                  <p>
                    <strong>a i</strong> Ethanol dư? Không — cần: ethanol (C₂H₅OH) với xúc tác acid sulfuric đậm đặc,
                    đun ấm / hồi lưu.
                  </p>
                  <p>
                    <strong>ii</strong> CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (xúc tác H₂SO₄ đậm đặc).
                  </p>
                  <p>
                    <strong>b i</strong> Benzoyl chloride (C₆H₅COCl) + phenol (C₆H₅OH) với base NaOH, ở nhiệt độ phòng.
                  </p>
                  <p>
                    <strong>ii</strong> C₆H₅COCl + C₆H₅OH ⟶ C₆H₅COOC₆H₅ + HCl.
                  </p>
                </>
              }
            >
              <p>Acyl chloride và carboxylic acid đều có thể dùng để điều chế ester.</p>
              <p className="pl-4">
                <strong>a i</strong> Nêu thuốc thử và điều kiện cần để điều chế ethyl ethanoate trực tiếp từ một
                carboxylic acid. <span className="text-stone-500">[3]</span>
              </p>
              <p className="pl-4">
                <strong>ii</strong> Viết phương trình cho phản ứng tạo ethyl ethanoate ở phần a i.{' '}
                <span className="text-stone-500">[1]</span>
              </p>
              <p className="pl-4">
                <strong>b i</strong> Nêu thuốc thử và điều kiện cần để điều chế phenyl benzoate từ một acyl chloride.{' '}
                <span className="text-stone-500">[3]</span>
              </p>
              <p className="pl-4">
                <strong>ii</strong> Viết phương trình cho phản ứng tạo phenyl benzoate ở phần b i.{' '}
                <span className="text-stone-500">[1]</span>
              </p>
              <p className="text-right text-stone-600">Tổng = 8</p>
            </QuestionBox>
            <QuestionBox
              number="2"
              showSolutionsGlobal={showSolutionsGlobal}
              solution={
                <>
                  <p>
                    <strong>a</strong> Công thức hiển thị butanoyl chloride: CH₃—CH₂—CH₂—C(=O)—Cl (C carbonyl nối đôi O,
                    nối đơn Cl).
                  </p>
                  <p>
                    <strong>b i</strong> Phosphorus(V) chloride, PCl₅ (hoặc phosphorus(III) chloride PCl₃, hoặc
                    thionyl chloride SOCl₂).
                  </p>
                  <p>
                    <strong>ii</strong> CH₃CH₂CH₂COOH + PCl₅ ⟶ CH₃CH₂CH₂COCl + POCl₃ + HCl (với PCl₃: 3CH₃CH₂CH₂COOH +
                    PCl₃ ⟶ 3CH₃CH₂CH₂COCl + H₃PO₃; với SOCl₂: ⟶ acyl chloride + SO₂ + HCl).
                  </p>
                  <p>
                    <strong>iii</strong> Cl ở C2 hút electron khỏi nhóm —COOH, làm yếu liên kết O—H và mở rộng sự
                    delocalise điện tích âm trên —COO⁻ (bền hoá ion carboxylate) → 2-chlorobutanoic acid phân li mạnh
                    hơn butanoic acid.
                  </p>
                  <p>
                    <strong>iv</strong> Công thức khung 2-chlorobutanoic acid: mạch 4 carbon zig-zag, COOH ở C1, nhánh Cl
                    ở C2.
                  </p>
                  <p>
                    <strong>v</strong> Ví dụ acid mạnh hơn: 2,2-dichlorobutanoic acid (thêm Cl hút electron ở cùng vị
                    trí C2) — hoặc 2-chloro-2-methyl… chấp nhận mọi acid thế chlorine có nhiều Cl hơn / Cl gần nhóm COOH
                    hơn.
                  </p>
                </>
              }
            >
              <p>
                <strong>a</strong> Vẽ công thức hiển thị của butanoyl chloride. <span className="text-stone-500">[1]</span>
              </p>
              <p>
                <strong>b i</strong> Nêu tên và công thức của một thuốc thử có thể dùng để điều chế butanoyl chloride
                từ butanoic acid. <span className="text-stone-500">[2]</span>
              </p>
              <p className="pl-4">
                <strong>ii</strong> Viết phương trình cân bằng cho phản ứng ở phần b i. <span className="text-stone-500">[1]</span>
              </p>
              <p className="pl-4">
                <strong>iii</strong> Butanoic acid là acid yếu hơn 2-chlorobutanoic acid. Giải thích vì sao.{' '}
                <span className="text-stone-500">[2]</span>
              </p>
              <p className="pl-4">
                <strong>iv</strong> Vẽ công thức khung của 2-chlorobutanoic acid. <span className="text-stone-500">[1]</span>
              </p>
              <p className="pl-4">
                <strong>v</strong> Nêu tên một acid thế chloro mạnh hơn 2-chlorobutanoic acid.{' '}
                <span className="text-stone-500">[1]</span>
              </p>
              <p className="text-right text-stone-600">Tổng = 8</p>
            </QuestionBox>
          </div>
          <p className={CAP26}>— Hết Chương 26: Carboxylic acids and their derivatives (trang 393–399) —</p>
        </PageWrapper>
      )}
    </div>
  );
};

export default TextbookPages26;
