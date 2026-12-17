import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ─────────────────────────────  Reveal  ───────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
  duration = 0.8,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  duration?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────  Section Heading  ───────────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "start";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={`${centered ? "mx-auto text-center items-center" : "text-start items-start"} flex flex-col ${className}`}
    >
      <Reveal>
        <span
          className={`inline-flex items-center gap-2.5 rounded-full border border-[#00E5A0]/25 bg-[#00E5A0]/[0.07] px-4 py-1.5 text-[11px] md:text-xs font-bold tracking-[0.18em] text-[#00E5A0] font-sans ${
            centered ? "" : ""
          }`}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#00E5A0] opacity-60 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
          </span>
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-5 text-4xl md:text-5xl lg:text-[3.4rem] font-black leading-[1.15] tracking-tight ${
            centered ? "text-gradient-soft" : "text-white"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-white/55 ${
              centered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ─────────────────────────────  Spotlight Card  ───────────────────────────── */
export function SpotlightCard({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`spotlight-card ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ─────────────────────────────  Magnetic wrapper  ───────────────────────────── */
export function Magnetic({
  children,
  className = "",
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────  Counter  ───────────────────────────── */
export function Counter({
  to,
  from = 0,
  duration = 1.8,
  prefix = "",
  suffix = "",
}: {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * (to - from) + from));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, from, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────  Seamless Marquee  ───────────────────────────── */
export function Marquee({
  children,
  reverse = false,
  duration = 38,
  className = "",
  groupClassName = "",
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  groupClassName?: string;
}) {
  return (
    <div className={`marquee-paused relative flex w-full overflow-hidden ${className}`} dir="ltr">
      <div
        className={`flex w-max shrink-0 items-center ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className={`flex shrink-0 items-center ${groupClassName}`}>{children}</div>
        <div className={`flex shrink-0 items-center ${groupClassName}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────  Direction-aware arrow  ───────────────────────────── */
export function DirArrow({ className = "w-4 h-4" }: { className?: string }) {
  const { lang } = useLanguage();
  return (
    <ArrowLeft
      className={`${className} transition-transform duration-300 group-hover:-translate-x-0.5`}
      style={{ transform: lang === "en" ? "rotate(180deg)" : undefined }}
    />
  );
}

/* ─────────────────────────────  Scroll Progress Bar  ───────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const { lang } = useLanguage();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-[#00E5A0]/0 via-[#00E5A0] to-[#7fffd4] origin-left"
      style={{ scaleX, transformOrigin: lang === "ar" ? "right" : "left" }}
    />
  );
}

/* ─────────────────────────────  Cursor Glow  ───────────────────────────── */
export function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 220);
      y.set(e.clientY - 220);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[440px] w-[440px] rounded-full md:block"
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, rgba(0,229,160,0.075) 0%, rgba(0,229,160,0.025) 40%, transparent 68%)",
      }}
    />
  );
}

/* ─────────────────────────────  Stagger helpers  ───────────────────────────── */
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};
