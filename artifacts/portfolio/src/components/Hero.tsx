import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { useRef } from "react";
import { ArrowLeft, Download, Terminal } from "lucide-react";
import { SiNextdotjs, SiReact, SiTypescript } from "react-icons/si";
import { useLanguage } from "../contexts/LanguageContext";
import { EASE } from "./design/Primitives";

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.6em", rotateX: -40, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: EASE },
  },
};

const codeLines: { indent?: number; content: React.ReactNode }[] = [
  {
    content: (
      <>
        <span className="text-[#00E5A0]">const</span> <span className="text-[#7dd3fc]">developer</span>{" "}
        <span className="text-white/50">=</span> <span className="text-white/80">{"{"}</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-white/55">name:</span> <span className="text-[#fbbf24]">"Mohammed Ziyad"</span>
        <span className="text-white/40">,</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-white/55">role:</span> <span className="text-[#fbbf24]">"Full-Stack Developer"</span>
        <span className="text-white/40">,</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-white/55">stack:</span> <span className="text-white/80">[</span>
        <span className="text-[#fbbf24]">"React"</span>, <span className="text-[#fbbf24]">"Next.js"</span>,
        <span className="text-[#fbbf24]">"Node"</span>
        <span className="text-white/80">]</span>,
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-white/55">focus:</span> <span className="text-[#fbbf24]">"Performance & UX"</span>
        <span className="text-white/80">,</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-white/55">available:</span> <span className="text-[#00E5A0]">true</span>
        <span className="text-white/80">,</span>
      </>
    ),
  },
  { content: <span className="text-white/80">{"};"}</span> },
  { content: <span className="text-white/0">&nbsp;</span> },
  {
    content: (
      <>
        <span className="text-[#c084fc]">export</span> <span className="text-[#00E5A0]">async function</span>{" "}
        <span className="text-[#7dd3fc]">buildProduct</span>
        <span className="text-white/80">() {"{"}</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-[#c084fc]">return</span> <span className="text-white/70">await</span>{" "}
        <span className="text-[#7dd3fc]">launch</span>
        <span className="text-white/80">(</span>
        <span className="text-[#fbbf24]">"your idea"</span>
        <span className="text-white/80">);</span>
      </>
    ),
  },
  { content: <span className="text-white/80">{"}"}</span> },
];

export default function Hero() {
  const { lang, t } = useLanguage();
  const visualRef = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const shiftX = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });
  const shiftY = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });

  const highlight = t("hero_title_highlight");
  const fullTitle = `${t("hero_title_1")}${highlight}${t("hero_title_2").replace(/<br\s*\/?>/gi, " ")}`;
  const words = fullTitle.trim().split(/\s+/);

  const handleVisualMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = visualRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 12);
    shiftX.set(px * -16);
    shiftY.set(py * -16);
  };

  const resetVisual = () => {
    rotateX.set(0);
    rotateY.set(0);
    shiftX.set(0);
    shiftY.set(0);
  };

  const quickStats = [
    { value: "+5", label: lang === "ar" ? "سنوات خبرة" : "Years of experience" },
    { value: "+20", label: lang === "ar" ? "مشروع منجز" : "Projects delivered" },
    { value: "24/7", label: lang === "ar" ? "دعم ومتابعة" : "Support & care" },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32 md:px-6 md:pt-36"
    >
      {/* Background layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0,229,160,0.10) 0%, rgba(0,229,160,0.03) 35%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, black 10%, transparent 65%)",
          maskImage: "radial-gradient(ellipse at 50% 45%, black 10%, transparent 65%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -top-32 end-[-8%] h-[28rem] w-[28rem] rounded-full bg-[#00E5A0]/[0.09] blur-[110px]" />

      {/* Twinkling sparks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 22 }).map((_, i) => {
          const left = (i * 37 + 11) % 100;
          const top = (i * 53 + 7) % 100;
          const size = i % 5 === 0 ? 3 : 2;
          return (
            <span
              key={i}
              className="animate-twinkle absolute rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                backgroundColor: i % 3 === 0 ? "#00E5A0" : "#ffffff",
                boxShadow: i % 3 === 0 ? "0 0 10px rgba(0,229,160,0.8)" : "0 0 6px rgba(255,255,255,0.4)",
                ["--twinkle-duration" as string]: `${3 + (i % 5) * 0.7}s`,
                ["--twinkle-delay" as string]: `${(i % 7) * 0.5}s`,
              }}
            />
          );
        })}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold text-white/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5A0] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5A0]" />
            </span>
            <span className="font-sans">{t("hero_badge").replace("💚", "").trim()}</span>
          </motion.div>

          <motion.h1
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}
            initial="hidden"
            animate="show"
            className="mt-7 flex flex-wrap items-baseline gap-x-[0.28em] gap-y-1 text-[2.5rem] font-black leading-[1.22] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.35rem]"
            style={{ perspective: 800 }}
          >
            {words.map((word, i) => {
              const isHighlight = word.includes(highlight);
              return (
                <span key={i} className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    variants={wordVariants}
                    className={`inline-block ${
                      isHighlight
                        ? "text-gradient-mint drop-shadow-[0_0_28px_rgba(0,229,160,0.35)]"
                        : "text-white"
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.75, duration: 0.9, ease: EASE }}
            className="mt-5 h-px w-40 origin-left bg-gradient-to-r from-[#00E5A0] via-[#00E5A0]/40 to-transparent rtl:origin-right"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="mt-7 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base lg:text-lg"
          >
            {t("hero_desc_line1")}
            <br />
            {t("hero_desc_line2")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: EASE }}
            className="mt-9 flex w-full flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="btn-sheen group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#00E5A0] px-8 py-3.5 text-sm font-black text-[#03110c] shadow-[0_18px_45px_-18px_rgba(0,229,160,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_-16px_rgba(0,229,160,0.95)] md:text-base"
            >
              {t("hero_btn_projects")}
              <ArrowLeft
                className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1"
                style={{ transform: lang === "en" ? "rotate(180deg)" : undefined }}
              />
            </a>
            <a
              href="/assets/CV---Mohammed-Ziyad.pdf"
              download="CV---Mohammed-Ziyad.pdf"
              className="glass group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00E5A0]/40 hover:bg-[#00E5A0]/[0.08] md:text-base"
            >
              <Download className="h-4.5 w-4.5 text-[#00E5A0] transition-transform duration-300 group-hover:translate-y-0.5" />
              {t("hero_btn_cv")}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.82, ease: EASE }}
            className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-5"
          >
            {quickStats.map((s, i) => (
              <div
                key={i}
                className={`flex flex-col ${i > 0 ? "border-s border-white/10 ps-8" : ""}`}
              >
                <span className="font-display text-2xl font-black text-white md:text-3xl" dir="ltr">
                  {s.value}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-white/45 md:text-xs">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          ref={visualRef}
          onMouseMove={handleVisualMove}
          onMouseLeave={resetVisual}
          initial={{ opacity: 0, scale: 0.92, y: 34 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
          className="relative lg:col-span-5"
          style={{ perspective: 1200 }}
        >
          <div className="relative mx-auto w-full max-w-[430px]">
            {/* Glow */}
            <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(0,229,160,0.22),transparent_65%)] blur-2xl" />

            {/* Orbit ring */}
            <div className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#00E5A0] shadow-[0_0_18px_4px_rgba(0,229,160,0.65)]" />
            </div>
            <div
              className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
              style={{ animationDirection: "reverse", animationDuration: "34s" }}
            >
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white/50" />
            </div>

            {/* Code window */}
            <motion.div
              style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: "preserve-3d" }}
              className="glow-border relative rounded-[1.75rem] p-px shadow-[0_40px_100px_-35px_rgba(0,0,0,0.95)]"
            >
              <div className="overflow-hidden rounded-[1.7rem] bg-[#060b0a]">
                {/* Window chrome */}
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                  <div className="flex items-center gap-1.5" dir="ltr">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-white/55">
                    <Terminal className="h-3 w-3 text-[#00E5A0]" />
                    portfolio.tsx
                  </div>
                  <span className="font-mono text-[10px] text-white/30">TSX</span>
                </div>

                {/* Code body */}
                <div dir="ltr" className="px-4 py-4 font-mono text-[10.5px] leading-[1.85] md:px-5 xl:text-[11.5px]">
                  {codeLines.map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="w-4 select-none text-end text-white/20">{i + 1}</span>
                      <span style={{ paddingInlineStart: (line.indent ?? 0) * 14 }} className="whitespace-pre">
                        {line.content}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Terminal footer */}
                <div
                  dir="ltr"
                  className="flex items-center justify-between border-t border-white/[0.06] bg-black/30 px-4 py-2.5 font-mono text-[10.5px] md:px-5"
                >
                  <span className="text-[#00E5A0]">
                    <span className="text-white/35">$</span> npm run build
                  </span>
                  <span className="text-white/45">✓ ready in 1.2s</span>
                </div>
              </div>
            </motion.div>

            {/* Floating chip: stack */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -top-5 -start-3 z-10 flex items-center gap-3 rounded-2xl px-3.5 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] md:-start-8"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b1412] text-[#61DAFB]">
                <SiReact className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-sans text-[11px] font-bold text-white">React · Next.js</p>
                <p className="font-sans text-[9.5px] text-white/45">TypeScript · Node.js</p>
              </div>
              <SiNextdotjs className="ms-1 h-4 w-4 text-white/70" />
            </motion.div>

            {/* Floating chip: performance */}
            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="glass absolute -bottom-6 -end-2 z-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] md:-end-8"
            >
              <div className="relative flex h-11 w-11 items-center justify-center">
                <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                  <motion.circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#00E5A0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={113}
                    initial={{ strokeDashoffset: 113 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.6, delay: 1, ease: EASE }}
                  />
                </svg>
                <span className="absolute font-display text-[11px] font-black text-white">100</span>
              </div>
              <div className="leading-tight">
                <p className="font-sans text-[11px] font-bold text-white">Lighthouse</p>
                <p className="font-sans text-[9.5px] text-white/45">
                  {lang === "ar" ? "أداء واستجابة فائقة" : "Performance & speed"}
                </p>
              </div>
            </motion.div>

            {/* Floating chip: TS */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="glass absolute -end-2 top-1/3 z-10 hidden items-center gap-2 rounded-full px-3 py-1.5 shadow-lg md:flex lg:-end-6"
            >
              <SiTypescript className="h-3.5 w-3.5 text-[#3178C6]" />
              <span className="font-mono text-[10px] font-bold text-white/80">strict: true</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label={lang === "ar" ? "مرر للأسفل" : "Scroll down"}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/35 transition-colors hover:text-white md:flex"
      >
        <span className="font-sans text-[9px] font-bold uppercase tracking-[0.3em]">
          {lang === "ar" ? "استكشف" : "Explore"}
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 pt-1.5">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
        </span>
      </motion.a>
    </section>
  );
}
