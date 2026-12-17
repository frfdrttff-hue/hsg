import { Briefcase, Cpu, Headphones, Rocket } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Counter, Reveal } from "./design/Primitives";

export default function Stats() {
  const { t } = useLanguage();

  const stats = [
    {
      num: { to: 5, prefix: "+" },
      title: t("stats_1_title"),
      subtitle: t("stats_1_subtitle"),
      icon: Briefcase,
    },
    {
      num: { to: 20, prefix: "+" },
      title: t("stats_2_title"),
      subtitle: t("stats_2_subtitle"),
      icon: Rocket,
    },
    {
      num: { to: 30, prefix: "+" },
      title: t("stats_3_title"),
      subtitle: t("stats_3_subtitle"),
      icon: Cpu,
    },
    {
      num: { to: 24, prefix: "", suffix: "/7" },
      title: t("stats_4_title"),
      subtitle: t("stats_4_subtitle"),
      icon: Headphones,
    },
  ];

  return (
    <section className="relative overflow-hidden px-4 py-16 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[52rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00E5A0]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <h2 className="mx-auto mb-10 max-w-3xl text-center text-3xl font-black leading-tight text-white md:mb-14 md:text-5xl">
            {t("stats_title")}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface overflow-hidden rounded-[2rem] p-2 md:p-3">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-white/[0.07] lg:grid-cols-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="group relative flex flex-col items-center bg-[#070c0b] px-3 py-9 text-center transition-colors duration-500 hover:bg-[#09110f] md:px-5 md:py-11"
                >
                  <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5A0]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00E5A0]/25 bg-[#00E5A0]/[0.07] text-[#00E5A0] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#00E5A0] group-hover:text-[#03110c] group-hover:shadow-[0_0_34px_-6px_rgba(0,229,160,0.75)]">
                    <stat.icon className="h-6 w-6" />
                  </div>

                  <div
                    className="text-gradient-mint font-display text-4xl font-black leading-none md:text-5xl"
                    dir="ltr"
                  >
                    <Counter to={stat.num.to} prefix={stat.num.prefix} suffix={stat.num.suffix ?? ""} duration={1.8} />
                  </div>

                  <h4 className="mt-5 text-base font-bold text-white md:text-lg">{stat.title}</h4>
                  <p className="mt-2 max-w-[190px] text-[11px] leading-relaxed text-white/45 md:text-xs">
                    {stat.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
