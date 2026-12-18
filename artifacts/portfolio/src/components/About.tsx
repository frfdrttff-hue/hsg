import { motion } from "framer-motion";
import { FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { SiJavascript, SiMongodb, SiNextdotjs, SiTypescript } from "react-icons/si";
import { ArrowLeft, Layers, MapPin, ShieldCheck, Sparkles, Star, Zap } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal, SectionHeading, SpotlightCard } from "./design/Primitives";

export default function About() {
  const { lang, t } = useLanguage();

  const features = [
    {
      icon: Zap,
      title: lang === "ar" ? "أداء فائق" : "Blazing Performance",
      desc: lang === "ar" ? "تحميل فوري وتجربة سلسة" : "Instant loads, silky UX",
    },
    {
      icon: ShieldCheck,
      title: lang === "ar" ? "أمان وموثوقية" : "Secure & Reliable",
      desc: lang === "ar" ? "حماية بيانات وبنية آمنة" : "Hardened, dependable builds",
    },
    {
      icon: Layers,
      title: lang === "ar" ? "قابل للتوسع" : "Built to Scale",
      desc: lang === "ar" ? "بنية جاهزة للنمو" : "Architecture ready to grow",
    },
    {
      icon: Sparkles,
      title: lang === "ar" ? "تصميم متقن" : "Crafted Design",
      desc: lang === "ar" ? "تفاصيل تصنع الفارق" : "Details that make the difference",
    },
  ];

  const numbers = [
    { value: "40+", label: lang === "ar" ? "مشروع" : "Projects" },
    { value: "10+", label: lang === "ar" ? "تقنية" : "Technologies" },
    { value: "100K+", label: lang === "ar" ? "سطر كود" : "Lines of Code" },
    { value: "24/7", label: lang === "ar" ? "دعم" : "Support" },
  ];

  const badges = [
    { icon: <FaReact />, color: "text-[#61DAFB]", label: "React", pos: "top-[8%] -start-5 xl:-start-12", delay: 0 },
    { icon: <SiTypescript />, color: "text-[#3178C6]", label: "TypeScript", pos: "top-[28%] -end-5 xl:-end-12", delay: 0.6 },
    { icon: <SiNextdotjs />, color: "text-white", label: "Next.js", pos: "top-[46%] -start-8 xl:-start-16", delay: 1.1 },
    { icon: <FaNodeJs />, color: "text-[#5FA04E]", label: "Node.js", pos: "top-[66%] -end-4 xl:-end-14", delay: 0.3 },
    { icon: <SiMongodb />, color: "text-[#47A248]", label: "MongoDB", pos: "bottom-[6%] -start-4 xl:-start-10", delay: 1.5 },
    { icon: <FaPython />, color: "text-[#FFD43B]", label: "Python", pos: "-top-5 end-[28%]", delay: 0.9 },
    { icon: <SiJavascript />, color: "text-[#F7DF1E]", label: "JS", pos: "bottom-[18%] -end-6 xl:-end-12", delay: 1.8 },
  ];

  return (
    <section id="about" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -start-40 top-1/4 h-[26rem] w-[26rem] rounded-full bg-[#00E5A0]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Copy */}
        <div className="lg:col-span-7">
          <SectionHeading
            align="start"
            eyebrow={t("about_section_title")}
            title={t("about_title")}
          />

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-loose text-white/60 md:text-lg kashida-enabled">
              {t("about_desc")}
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={i} delay={0.1 + i * 0.07}>
                <SpotlightCard className="glass flex items-center gap-3.5 rounded-2xl p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00E5A0]/20 bg-[#00E5A0]/[0.08] text-[#00E5A0]">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-sans text-sm font-bold text-white">{f.title}</p>
                    <p className="mt-1 font-sans text-[11px] text-white/45">{f.desc}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-4">
              {numbers.map((n, i) => (
                <div key={i} className="bg-[#070c0b] px-4 py-4 text-center" dir="ltr">
                  <p className="font-display text-2xl font-black text-white">{n.value}</p>
                  <p className="mt-0.5 font-sans text-[10.5px] font-medium text-white/40">{n.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href="#contact"
              className="btn-sheen group mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#00E5A0] px-7 py-3.5 text-sm font-black text-[#03110c] shadow-[0_16px_40px_-18px_rgba(0,229,160,0.95)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              {t("about_btn")}
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                style={{ transform: lang === "en" ? "rotate(180deg)" : undefined }}
              />
            </a>
          </Reveal>
        </div>

        {/* Portrait */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[360px] lg:max-w-[400px]">
            <div className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(0,229,160,0.2),transparent_65%)] blur-2xl" />
            <div className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />

            {/* Floating tech badges */}
            {badges.map((b, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: b.delay }}
                className={`glass absolute z-20 hidden items-center gap-2 rounded-2xl px-3 py-2 shadow-[0_16px_35px_-14px_rgba(0,0,0,0.9)] md:flex ${b.pos}`}
              >
                <span className={`text-base ${b.color}`}>{b.icon}</span>
                <span className="font-sans text-[11px] font-bold text-white/85">{b.label}</span>
              </motion.div>
            ))}

            {/* Card frame */}
            <div className="glow-border rounded-[2.6rem] p-[1.5px] shadow-[0_40px_90px_-35px_rgba(0,0,0,0.95)]">
              <div className="rounded-[2.5rem] bg-[#070c0b] p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black">
                  <img
                    src="/assets/images/headshot.webp"
                    alt={t("hero_title").replace(".", "")}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.02] object-cover object-top transition-transform duration-[1.2s] ease-out hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040807] via-[#040807]/25 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="flex items-center gap-2 rounded-full border border-[#00E5A0]/30 bg-black/50 px-3 py-1.5 font-sans text-[10.5px] font-bold text-[#00E5A0] backdrop-blur-md">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5A0] opacity-70" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                      </span>
                      {t("about_available")}
                    </span>
                    <span className="flex gap-0.5 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-[#00E5A0] backdrop-blur-md">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                    <h3 className="text-2xl font-black text-white md:text-[1.7rem]">
                      {t("hero_title").replace(".", "")}
                    </h3>
                    <p className="mt-1 font-sans text-xs font-bold tracking-wide text-[#00E5A0]" dir="ltr">
                      Full-Stack Developer
                    </p>
                    <p className="mt-2 flex items-center justify-center gap-2 font-sans text-[11px] text-white/55">
                      <span className="palestine-glow shrink-0" role="img" aria-label={lang === "ar" ? "خريطة فلسطين" : "Map of Palestine"}>
                        <span className="palestine-flag h-5 w-[7.5px]" />
                      </span>
                      <MapPin className="h-3 w-3 text-[#00E5A0]" />
                      {t("about_location")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
