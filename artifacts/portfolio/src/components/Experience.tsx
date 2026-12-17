import { ArrowLeft, Calendar, MapPin, Sparkles } from "lucide-react";
import { FaGitAlt, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiFirebase,
  SiFigma,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal, SectionHeading } from "./design/Primitives";

export default function Experience() {
  const { t, lang } = useLanguage();

  const experiences = [
    {
      company: t("exp_1_company"),
      role: t("exp_1_title"),
      location: t("exp_remote"),
      period: t("exp_1_date"),
      type: t("exp_fulltime"),
      badge: t("exp_current"),
      desc: t("exp_1_desc"),
      bullets: [t("exp_1_ach1"), t("exp_1_ach2"), t("exp_1_ach3"), t("exp_1_ach4")],
      tools: [
        { label: "React", icon: <FaReact className="text-base text-[#61DAFB]" /> },
        { label: "TypeScript", icon: <SiTypescript className="text-base text-[#3178C6]" /> },
        { label: "Node.js", icon: <FaNodeJs className="text-base text-[#5FA04E]" /> },
        { label: "Express", icon: <SiExpress className="text-base text-white" /> },
        { label: "MongoDB", icon: <SiMongodb className="text-base text-[#47A248]" /> },
        { label: "Socket.IO", icon: <SiSocketdotio className="text-base text-white" /> },
        { label: "Tailwind", icon: <SiTailwindcss className="text-base text-[#38BDF8]" /> },
        { label: "JWT", icon: <SiJsonwebtokens className="text-base text-[#EC4899]" /> },
        { label: "Git", icon: <FaGitAlt className="text-base text-[#F05032]" /> },
        { label: "Vercel", icon: <SiVercel className="text-base text-white" /> },
      ],
    },
    {
      company: t("exp_2_company"),
      role: t("exp_2_title"),
      location: t("exp_remote"),
      period: t("exp_2_date"),
      type: t("exp_freelance"),
      badge: "",
      desc: t("exp_2_desc"),
      bullets: [t("exp_2_ach1"), t("exp_2_ach2"), t("exp_2_ach3"), t("exp_2_ach4")],
      tools: [
        { label: "React", icon: <FaReact className="text-base text-[#61DAFB]" /> },
        { label: "Next.js", icon: <SiNextdotjs className="text-base text-white" /> },
        { label: "TypeScript", icon: <SiTypescript className="text-base text-[#3178C6]" /> },
        { label: "Tailwind", icon: <SiTailwindcss className="text-base text-[#38BDF8]" /> },
        { label: "Node.js", icon: <FaNodeJs className="text-base text-[#5FA04E]" /> },
        { label: "MongoDB", icon: <SiMongodb className="text-base text-[#47A248]" /> },
        { label: "Firebase", icon: <SiFirebase className="text-base text-[#FFCA28]" /> },
        { label: "Git", icon: <FaGitAlt className="text-base text-[#F05032]" /> },
      ],
    },
    {
      company: t("exp_3_company"),
      role: t("exp_3_title"),
      location: t("exp_3_company"),
      period: t("exp_3_date"),
      type: t("exp_contract"),
      badge: "",
      desc: t("exp_3_desc"),
      bullets: [t("exp_3_ach1"), t("exp_3_ach2"), t("exp_3_ach3"), t("exp_3_ach4")],
      tools: [
        { label: "React", icon: <FaReact className="text-base text-[#61DAFB]" /> },
        { label: "TypeScript", icon: <SiTypescript className="text-base text-[#3178C6]" /> },
        { label: "Tailwind", icon: <SiTailwindcss className="text-base text-[#38BDF8]" /> },
        { label: "SEO", icon: <span className="font-sans text-[10px] font-black text-[#00E5A0]">SEO</span> },
        { label: "Figma", icon: <SiFigma className="text-base text-[#A78BFA]" /> },
      ],
    },
  ];

  return (
    <section id="experience" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -end-32 top-1/4 h-[26rem] w-[26rem] rounded-full bg-[#00E5A0]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t("exp_section_title")}
          title={t("exp_title")}
          description={
            lang === "ar"
              ? "مسار من الخبرة العملية في بناء المنتجات الرقمية من الصفر حتى الإطلاق."
              : "A track record of building digital products from zero to launch."
          }
        />

        <div className="relative mt-14 md:mt-16">
          {/* Timeline rail */}
          <div className="absolute inset-y-0 start-[15px] w-px bg-gradient-to-b from-[#00E5A0]/70 via-white/10 to-transparent md:start-[19px]" />

          <div className="flex flex-col gap-6">
            {experiences.map((exp, idx) => (
              <Reveal key={idx} delay={idx * 0.06} y={34}>
                <div className="relative ps-11 md:ps-16">
                  {/* Node */}
                  <span className="absolute start-[7px] top-9 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[#00E5A0] bg-[#050807] shadow-[0_0_18px_rgba(0,229,160,0.55)] md:start-[11px]">
                    <span className={`h-1.5 w-1.5 rounded-full bg-[#00E5A0] ${idx === 0 ? "animate-pulse" : ""}`} />
                  </span>

                  <div className="surface group rounded-[1.9rem] p-6 transition-all duration-500 hover:border-[#00E5A0]/25 md:p-8">
                    {/* Header */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#00E5A0]/25 bg-[#00E5A0]/10 px-3 py-1 font-sans text-[11px] font-bold text-[#00E5A0]">
                        {exp.type}
                      </span>
                      {exp.badge && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5A0] px-3 py-1 font-sans text-[11px] font-black text-[#03110c]">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#03110c]" />
                          {exp.badge}
                        </span>
                      )}
                      <span className="ms-auto flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-sans text-[11px] font-bold text-white/60">
                        <Calendar className="h-3 w-3 text-[#00E5A0]" />
                        {exp.period}
                      </span>
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-black leading-snug text-white md:text-[1.85rem]">
                          {exp.role}
                        </h3>
                        <p className="mt-1.5 font-sans text-sm font-bold text-white/50">{exp.company}</p>
                      </div>
                      <span className="hidden font-display text-5xl font-black leading-none text-white/[0.06] transition-colors duration-500 group-hover:text-[#00E5A0]/20 sm:block" dir="ltr">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[11.5px] text-white/35">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-white/55">{exp.desc}</p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/70">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00E5A0]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
                      <div className="flex flex-wrap gap-2">
                        {exp.tools.map((tool, tIdx) => (
                          <div
                            key={tIdx}
                            title={tool.label}
                            className="flex items-center gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00E5A0]/25"
                          >
                            {tool.icon}
                            <span className="font-sans text-[10px] font-bold text-white/55">{tool.label}</span>
                          </div>
                        ))}
                      </div>

                      <a
                        href="#contact"
                        className="group/link inline-flex items-center gap-1.5 rounded-full bg-[#00E5A0]/10 px-4 py-2 font-sans text-[11.5px] font-black text-[#00E5A0] transition-all duration-300 hover:bg-[#00E5A0] hover:text-[#03110c]"
                      >
                        {t("exp_talk")}
                        <ArrowLeft
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-x-0.5"
                          style={{ transform: lang === "en" ? "rotate(180deg)" : undefined }}
                        />
                      </a>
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
