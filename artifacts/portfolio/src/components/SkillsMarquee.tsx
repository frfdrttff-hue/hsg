import { useLanguage } from "../contexts/LanguageContext";
import { Marquee } from "./design/Primitives";

export default function SkillsMarquee() {
  const { tList } = useLanguage();
  const row1 = tList("tech_row1");
  const row2 = tList("tech_row2");

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-10 md:py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,229,160,0.05), transparent 30%, transparent 70%, rgba(0,229,160,0.05))",
        }}
      />

      {/* Row 1 — oversized editorial ticker */}
      <Marquee duration={46} className="mask-fade-x relative">
        {row1.map((skill, i) => (
          <div key={i} className="flex shrink-0 items-center">
            <span
              className={`px-5 font-display text-4xl font-black tracking-tight md:px-7 md:text-6xl ${
                i % 2 === 0 ? "text-white/90" : "text-stroke"
              }`}
            >
              {skill}
            </span>
            <span className="text-lg text-[#00E5A0] md:text-2xl">✦</span>
          </div>
        ))}
      </Marquee>

      {/* Row 2 — glass pills, opposite direction */}
      <Marquee duration={54} reverse className="mask-fade-x relative mt-5">
        {row2.map((skill, i) => (
          <div key={i} className="flex shrink-0 items-center px-2">
            <span className="glass flex items-center gap-2.5 rounded-full px-5 py-2 text-xs font-bold text-white/75 transition-colors duration-300 hover:border-[#00E5A0]/40 hover:text-white md:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0] shadow-[0_0_10px_rgba(0,229,160,0.9)]" />
              {skill}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
