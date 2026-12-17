import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal, SectionHeading } from "./design/Primitives";

export default function Methodology() {
  const { t, tList, lang } = useLanguage();
  const steps = [
    { num: "01", title: t("method_1_title"), subtitle: t("method_1_subtitle"), desc: t("method_1_desc"), tags: tList("method_1_tags") },
    { num: "02", title: t("method_2_title"), subtitle: t("method_2_subtitle"), desc: t("method_2_desc"), tags: tList("method_2_tags") },
    { num: "03", title: t("method_3_title"), subtitle: t("method_3_subtitle"), desc: t("method_3_desc"), tags: tList("method_3_tags") },
    { num: "04", title: t("method_4_title"), subtitle: t("method_4_subtitle"), desc: t("method_4_desc"), tags: tList("method_4_tags") },
    { num: "05", title: t("method_5_title"), subtitle: t("method_5_subtitle"), desc: t("method_5_desc"), tags: tList("method_5_tags") },
    { num: "06", title: t("method_6_title"), subtitle: t("method_6_subtitle"), desc: t("method_6_desc"), tags: tList("method_6_tags") },
    { num: "07", title: t("method_7_title"), subtitle: t("method_7_subtitle"), desc: t("method_7_desc"), tags: tList("method_7_tags") },
    { num: "08", title: t("method_8_title"), subtitle: t("method_8_subtitle"), desc: t("method_8_desc"), tags: tList("method_8_tags") },
  ];

  return (
    <section className="relative overflow-hidden px-4 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -start-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#00E5A0]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Sticky intro */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="start"
              eyebrow={t("methodology_section_title")}
              title={t("methodology_title")}
            />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55 md:text-base">
                {lang === "ar"
                  ? "منهجية عمل واضحة من 8 خطوات تضمن تسليم مشروعك بأعلى جودة وفي الوقت المحدد."
                  : "A clear 8-step process that guarantees your project is delivered at top quality, on time."}
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="glass mt-8 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                    {lang === "ar" ? "خطوات العمل" : "The Process"}
                  </span>
                  <span className="font-display text-2xl font-black text-[#00E5A0]">08</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {steps.map((s, i) => (
                    <motion.span
                      key={s.num}
                      initial={{ opacity: 0, scale: 0.4 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                      className={`flex h-8 flex-1 items-center justify-center rounded-lg border font-sans text-[10px] font-bold ${
                        i === 0
                          ? "border-[#00E5A0]/50 bg-[#00E5A0]/15 text-[#00E5A0]"
                          : "border-white/[0.07] bg-white/[0.02] text-white/40"
                      }`}
                    >
                      {s.num}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative lg:col-span-8">
          <div className="absolute inset-y-0 start-[7px] w-px bg-gradient-to-b from-[#00E5A0]/60 via-white/10 to-transparent" />
          <div className="flex flex-col gap-5">
            {steps.map((step, idx) => (
              <Reveal key={step.num} delay={Math.min(idx * 0.05, 0.2)} y={30}>
                <div className="relative ps-9">
                  {/* Node */}
                  <span className="absolute start-0 top-8 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-[#00E5A0] bg-[#050807] shadow-[0_0_16px_rgba(0,229,160,0.55)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                  </span>

                  <div className="surface group rounded-[1.6rem] p-5 transition-all duration-500 hover:border-[#00E5A0]/25 md:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                      <span
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00E5A0]/25 bg-[#00E5A0]/[0.08] font-display text-lg font-black text-[#00E5A0] transition-all duration-500 group-hover:scale-105 group-hover:bg-[#00E5A0] group-hover:text-[#03110c]"
                        dir="ltr"
                      >
                        {step.num}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="text-2xl font-black text-white md:text-[1.7rem]">{step.title}</h3>
                          <span className="font-sans text-xs font-bold text-[#00E5A0] md:text-sm">
                            {step.subtitle}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-white/55 md:text-[15px]">
                          {step.desc}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {step.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="rounded-full border border-[#00E5A0]/20 bg-[#00E5A0]/[0.05] px-3 py-1 font-sans text-[11px] font-bold text-[#00E5A0]/90 transition-colors duration-300 hover:bg-[#00E5A0]/15"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
