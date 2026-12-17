import { useLanguage } from "../contexts/LanguageContext";
import { Marquee, Reveal } from "./design/Primitives";

export default function Clients() {
  const { t, tList } = useLanguage();
  const row1 = tList("tech_row1");
  const row2 = tList("tech_row2");

  return (
    <section className="relative overflow-hidden border-y border-white/[0.05] bg-white/[0.012] py-20 md:py-24">
      <div className="mx-auto mb-12 max-w-6xl px-4">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#00E5A0]/25 bg-[#00E5A0]/[0.07] px-4 py-1.5 font-sans text-[11px] font-bold tracking-[0.18em] text-[#00E5A0] md:text-xs">
              {t("tech_section_title")}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-3xl font-black text-white md:text-5xl">{t("tech_title")}</h2>
          </Reveal>
        </div>
      </div>

      {/* Row 1 — large brand wordmarks */}
      <Marquee duration={48} className="mask-fade-x">
        {row1.map((client, idx) => (
          <div key={idx} className="flex shrink-0 items-center">
            <span className="cursor-default whitespace-nowrap px-6 font-display text-3xl font-black tracking-tight text-white/20 transition-colors duration-500 hover:text-white md:px-10 md:text-5xl">
              {client}
            </span>
            <span className="text-base text-[#00E5A0]/60 md:text-xl">✳</span>
          </div>
        ))}
      </Marquee>

      {/* Row 2 — subtle secondary row */}
      <Marquee duration={56} reverse className="mask-fade-x mt-6">
        {row2.map((client, idx) => (
          <div key={idx} className="flex shrink-0 items-center">
            <span className="cursor-default whitespace-nowrap px-5 font-sans text-sm font-bold tracking-[0.15em] text-white/35 transition-colors duration-500 hover:text-[#00E5A0] md:px-8 md:text-base">
              {client}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
