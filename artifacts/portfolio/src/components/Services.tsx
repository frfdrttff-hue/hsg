import { Code2, Database, Gauge, Palette, Server, Wrench, ArrowUpLeft } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal, SectionHeading, SpotlightCard } from "./design/Primitives";

export default function Services() {
  const { t, lang } = useLanguage();

  const services = [
    {
      num: "01",
      icon: Code2,
      title: t("service_1_title"),
      desc: t("service_1_desc"),
      tags: ["React", "Next.js", "TypeScript", "JavaScript"],
    },
    {
      num: "02",
      icon: Server,
      title: t("service_2_title"),
      desc: t("service_2_desc"),
      tags: ["Node.js", "Go", "REST API", "Authentication"],
    },
    {
      num: "03",
      icon: Database,
      title: t("service_3_title"),
      desc: t("service_3_desc"),
      tags: ["MongoDB", "SQL", "Database Design", "Performance"],
    },
    {
      num: "04",
      icon: Palette,
      title: t("service_4_title"),
      desc: t("service_4_desc"),
      tags: ["UI Design", "UX Design", "Responsive", "Figma"],
    },
    {
      num: "05",
      icon: Gauge,
      title: t("service_5_title"),
      desc: t("service_5_desc"),
      tags: ["Core Web Vitals", "SEO", "Performance", "Accessibility"],
    },
    {
      num: "06",
      icon: Wrench,
      title: t("service_6_title"),
      desc: t("service_6_desc"),
      tags: ["Bug Fixes", "Maintenance", "Security", "Git"],
    },
  ];

  return (
    <section id="services" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div aria-hidden className="bg-grid-mint mask-radial pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden className="pointer-events-none absolute end-[-10%] top-10 h-[24rem] w-[24rem] rounded-full bg-[#00E5A0]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t("services_section_title")}
          title={t("services_title")}
          description={
            lang === "ar"
              ? "من الفكرة إلى الإطلاق — خدمات متكاملة تغطي كل مرحلة من رحلة منتجك الرقمي."
              : "From idea to launch — end-to-end services covering every stage of your digital product."
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Reveal key={idx} delay={idx * 0.07} y={34}>
              <SpotlightCard className="surface group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 transition-all duration-500 hover:-translate-y-1.5 md:p-7">
                {/* Top highlight line */}
                <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5A0]/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00E5A0]/25 bg-[#00E5A0]/[0.08] text-[#00E5A0] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#00E5A0] group-hover:text-[#03110c] group-hover:shadow-[0_0_30px_-4px_rgba(0,229,160,0.7)]">
                    <service.icon className="h-5.5 w-5.5" />
                  </span>
                  <span className="font-display text-5xl font-black leading-none text-white/[0.07] transition-colors duration-500 group-hover:text-[#00E5A0]/25" dir="ltr">
                    {service.num}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-black leading-snug text-white md:text-[1.35rem]">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                  {service.desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-sans text-[10.5px] font-bold text-white/60 transition-colors duration-300 group-hover:border-[#00E5A0]/20 group-hover:text-white/80"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#00E5A0]" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-5">
                  <span className="font-sans text-[11px] font-bold tracking-wider text-white/35">
                    {t("service_badge")} {service.num}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#00E5A0] group-hover:bg-[#00E5A0] group-hover:text-[#03110c]">
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
