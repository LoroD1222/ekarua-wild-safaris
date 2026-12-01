import { HeadingScriptTitle } from '../components/section-heading';
import Image from 'next/image';

export default function SectionFaq() {
  return (
    <section className={"content-stretch flex gap-[80px] items-start px-[100px] py-[120px] relative w-full"} data-node-id="108:429" data-name="Section/FAQ" id={"faq"}>
      <div className="content-stretch flex flex-col gap-[28px] items-start overflow-clip relative shrink-0 w-[440px]" data-node-id="108:430" data-name="Left">
        <HeadingScriptTitle highlight="you pack"
          className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full"
          script="Good to know"
          title="Before
you pack"
        />
        <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.75)] w-[min-content]" data-node-id="108:434">
          Quick answers to what most guests ask us. Anything else, our team in Arusha replies fast by email or WhatsApp.
        </p>
        <a href={"/#contact"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
          <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="108:436">
            Ask a specialist
          </p>
          <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="108:437" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="108:438" data-name="Frame">
              <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
        </a>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip relative" data-node-id="108:440" data-name="Accordion">
        <details data-name="FAQ item" className={"bg-white border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full faq-item"} open><summary className="flex w-full items-center gap-4"><p className="[word-break:break-word] flex-[1_0_0] font-[Sigmar] leading-[1.2] min-w-px not-italic relative text-[#2a1d13] text-[1.25rem]" data-node-id="108:443">
              Do I need a visa?
            </p><span className="faq-symbol" aria-hidden="true" /></summary><div className="faq-answer"><p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.75)] w-[594px]" data-node-id="108:447">
            Most visitors need a visa for Tanzania. You can apply for an e-visa online before you travel, and we send you the steps once you book.
          </p></div></details>
        <details data-name="FAQ item" className={"bg-[rgba(255,255,255,0.55)] border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-col items-start overflow-clip px-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full faq-item"} ><summary className="flex w-full items-center gap-4"><p className="[word-break:break-word] flex-[1_0_0] font-[Sigmar] leading-[1.2] min-w-px not-italic relative text-[#2a1d13] text-[1.25rem]" data-node-id="108:450">
              Is Tanzania safe to visit?
            </p><span className="faq-symbol" aria-hidden="true" /></summary><p className="faq-answer text-[0.9375rem] leading-[1.6]">Tell us your travel dates and plans. Our team in Arusha can answer questions about your route and local conditions.</p></details>
        <details data-name="FAQ item" className={"bg-[rgba(255,255,255,0.55)] border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-col items-start overflow-clip px-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full faq-item"} ><summary className="flex w-full items-center gap-4"><p className="[word-break:break-word] flex-[1_0_0] font-[Sigmar] leading-[1.2] min-w-px not-italic relative text-[#2a1d13] text-[1.25rem]" data-node-id="108:457">
              When is the best time to go on safari?
            </p><span className="faq-symbol" aria-hidden="true" /></summary><p className="faq-answer text-[0.9375rem] leading-[1.6]">The best time depends on what you want to see. Browse our Great Migration and wildlife itineraries or ask our team about your dates.</p></details>
        <details data-name="FAQ item" className={"bg-[rgba(255,255,255,0.55)] border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-col items-start overflow-clip px-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full faq-item"} ><summary className="flex w-full items-center gap-4"><p className="[word-break:break-word] flex-[1_0_0] font-[Sigmar] leading-[1.2] min-w-px not-italic relative text-[#2a1d13] text-[1.25rem]" data-node-id="108:464">{`What's included in the price?`}</p><span className="faq-symbol" aria-hidden="true" /></summary><p className="faq-answer text-[0.9375rem] leading-[1.6]">Inclusions vary by trip. Our Mara River Crossing itinerary lists its transport, accommodation, meals and park fees.</p></details>
        <details data-name="FAQ item" className={"bg-[rgba(255,255,255,0.55)] border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-col items-start overflow-clip px-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full faq-item"} ><summary className="flex w-full items-center gap-4"><p className="[word-break:break-word] flex-[1_0_0] font-[Sigmar] leading-[1.2] min-w-px not-italic relative text-[#2a1d13] text-[1.25rem]" data-node-id="108:471">
              What should I pack?
            </p><span className="faq-symbol" aria-hidden="true" /></summary><p className="faq-answer text-[0.9375rem] leading-[1.6]">Email our team for the packing information for your chosen trip.</p></details>
        <details data-name="FAQ item" className={"bg-[rgba(255,255,255,0.55)] border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-col items-start overflow-clip px-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full faq-item"} ><summary className="flex w-full items-center gap-4"><p className="[word-break:break-word] flex-[1_0_0] font-[Sigmar] leading-[1.2] min-w-px not-italic relative text-[#2a1d13] text-[1.25rem]" data-node-id="108:478">
              How do I book and pay?
            </p><span className="faq-symbol" aria-hidden="true" /></summary><p className="faq-answer text-[0.9375rem] leading-[1.6]">Send an inquiry with your dates and preferences. Our team will confirm the booking and payment details.</p></details>
      </div>
    </section>
  );
}
