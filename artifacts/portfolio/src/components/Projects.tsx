import { motion, useMotionValue, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Gamepad2,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { FaClinicMedical, FaCoffee } from "react-icons/fa";
import {
  SiFirebase,
  SiFramer,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { useLanguage } from "../contexts/LanguageContext";
import { EASE, Reveal, SectionHeading, SpotlightCard } from "./design/Primitives";

type Tool = { label: string; icon: ReactNode };

type PlatformLink = {
  name: string;
  person: string;
  link: string;
  logo: string;
};

type ShowcaseProject = {
  company: string;
  subtitle: string;
  badgeLeft: string;
  badgeRight: string;
  imageBadge: string;
  title: string;
  desc: string;
  tags: string[];
  img: string;
  logo: ReactNode;
  button: { text: string; link: string };
  tools: Tool[];
};

function rgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/* ─────────────────────────────  Small pieces  ───────────────────────────── */

function TiltCard({
  children,
  className = "",
  max = 3,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 170, damping: 22, mass: 0.6 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 170, damping: 22, mass: 0.6 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1500 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function LiveBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3.5 py-1.5 font-sans text-[10.5px] font-bold tracking-wider text-white backdrop-blur-md">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5A0] opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
      </span>
      {label}
    </span>
  );
}

function YearBadge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-black/55 px-3.5 py-1.5 font-sans text-[10.5px] font-bold tracking-wider text-white/85 backdrop-blur-md">
      {label}
    </span>
  );
}

function DescBlock({ text }: { text: string }) {
  const blocks = text.split("\n\n").filter(Boolean);
  return (
    <div className="space-y-3.5">
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter(Boolean);
        const isList = lines.some((l) => l.trimStart().startsWith("•"));
        if (isList) {
          return (
            <ul key={bi} className="space-y-2.5">
              {lines.map((line, li) => (
                <li key={li} className="flex items-start gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5A0] shadow-[0_0_9px_rgba(0,229,160,0.9)]" />
                  <span className="text-[13px] leading-[1.85] text-white/60">
                    {line.replace(/^•\s*/, "")}
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className="text-[13px] leading-[1.9] text-white/55">
            {block}
          </p>
        );
      })}
    </div>
  );
}

function TagsRow({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-sans text-[10.5px] font-bold text-white/65 transition-colors duration-300 hover:border-[#00E5A0]/30 hover:text-white"
        >
          <span className="h-1 w-1 rounded-full bg-[#00E5A0] shadow-[0_0_7px_rgba(0,229,160,0.9)]" />
          {tag}
        </span>
      ))}
    </div>
  );
}

function ToolsRow({ tools }: { tools: Tool[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tools.map((tool, i) => (
        <div
          key={i}
          className="flex items-center gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00E5A0]/30 hover:bg-[#00E5A0]/[0.06]"
        >
          {tool.icon}
          <span className="font-sans text-[10px] font-bold text-white/55">{tool.label}</span>
        </div>
      ))}
    </div>
  );
}

function CtaButton({ text, link }: { text: string; link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-sheen group/btn inline-flex w-fit items-center gap-2 rounded-full bg-[#00E5A0] px-6 py-3 font-sans text-xs font-black text-[#03110c] shadow-[0_16px_40px_-16px_rgba(0,229,160,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-14px_rgba(0,229,160,1)]"
    >
      {text}
      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:scale-110" />
    </a>
  );
}

const toolIcon = {
  react: <SiReact className="text-base text-[#61DAFB]" />,
  next: <SiNextdotjs className="text-base text-white" />,
  ts: <SiTypescript className="text-base text-[#3178C6]" />,
  node: <SiNodedotjs className="text-base text-[#5FA04E]" />,
  tailwind: <SiTailwindcss className="text-base text-[#38BDF8]" />,
  firebase: <SiFirebase className="text-base text-[#FFCA28]" />,
  openai: <SiOpenai className="text-base text-white" />,
  prisma: <SiPrisma className="text-base text-[#8B9CF7]" />,
  supabase: <SiSupabase className="text-base text-[#3ECF8E]" />,
  vite: <SiVite className="text-base text-[#646CFF]" />,
  framer: <SiFramer className="text-base text-white" />,
  pwa: <span className="font-sans text-[10px] font-black text-[#00E5A0]">PWA</span>,
  android: <span className="font-sans text-[12px] font-black leading-none text-[#3DDC84]">APK</span>,
  seo: <span className="font-sans text-[10px] font-black text-[#00E5A0]">SEO</span>,
} satisfies Record<string, ReactNode>;

/* ─────────────────────────────  Platforms hub card  ───────────────────────────── */

function PlatformsHubCard({
  title,
  subtitle,
  company,
  desc,
  badgeLeft,
  badgeRight,
  tags,
  tools,
  platforms,
}: {
  title: string;
  subtitle: string;
  company: string;
  desc: string;
  badgeLeft: string;
  badgeRight: string;
  tags: string[];
  tools: Tool[];
  platforms: PlatformLink[];
}) {
  const { lang } = useLanguage();

  const handleTileMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <TiltCard max={1.8}>
      <SpotlightCard className="project-frame group overflow-hidden rounded-[2.5rem]">
        <div className="surface relative overflow-hidden rounded-[2.45rem] px-5 py-7 sm:px-8 sm:py-9 md:px-11 md:py-11">
          {/* Atmosphere */}
          <div
            aria-hidden
            className="pointer-events-none absolute -end-24 -top-32 h-96 w-96 rounded-full bg-[#00E5A0]/[0.14] blur-[110px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -start-24 h-96 w-96 rounded-full bg-[#0ea5e9]/[0.09] blur-[120px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
              maskImage: "radial-gradient(ellipse at 85% 0%, black 0%, transparent 58%)",
              WebkitMaskImage: "radial-gradient(ellipse at 85% 0%, black 0%, transparent 58%)",
            }}
          />
          <span
            aria-hidden
            dir="ltr"
            className="pointer-events-none absolute -top-5 end-0 select-none font-display text-[9rem] font-black leading-none text-white/[0.035] md:text-[15rem]"
          >
            01
          </span>

          <div className="relative grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Copy */}
            <div className="relative lg:col-span-5">
              <div className="flex items-center gap-2">
                <LiveBadge label={badgeLeft} />
                <YearBadge label={badgeRight} />
              </div>

              <div className="mt-7 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00E5A0]/30 bg-[#00E5A0]/10 text-[#00E5A0] shadow-[0_0_30px_-8px_rgba(0,229,160,0.85)]">
                  <Layers className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[11px] font-black tracking-wide text-[#00E5A0]">{subtitle}</p>
                  <p className="mt-0.5 truncate font-sans text-[11px] text-white/40">{company}</p>
                </div>
              </div>

              <h3 className="mt-5 text-3xl font-black leading-[1.2] text-white md:text-[2.6rem]">{title}</h3>
              <div className="mt-5 h-px w-24 bg-gradient-to-r from-[#00E5A0] to-transparent rtl:bg-gradient-to-l" />

              <div className="mt-5">
                <DescBlock text={desc} />
              </div>

              <div className="mt-6">
                <TagsRow tags={tags} />
              </div>
              <div className="mt-5">
                <ToolsRow tools={tools} />
              </div>
            </div>

            {/* Platform board */}
            <div className="relative lg:col-span-7">
              <div className="rounded-[2rem] border border-white/[0.07] bg-[#040908]/85 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm md:p-4">
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <p className="flex items-center gap-2 font-sans text-[10.5px] font-black tracking-[0.18em] text-white/40">
                    <span className="palestine-glow shrink-0" aria-hidden>
                      <span className="palestine-flag h-4 w-[6px]" />
                    </span>
                    {lang === "ar" ? "دليل المنصات" : "PLATFORM DIRECTORY"}
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5A0]/25 bg-[#00E5A0]/10 px-2.5 py-1 font-sans text-[10px] font-black text-[#00E5A0]">
                    <Sparkles className="h-3 w-3" />
                    12 {lang === "ar" ? "منصة" : "platforms"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-2.5">
                  {platforms.map((p, i) => (
                    <motion.a
                      key={p.name}
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 18, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, delay: i * 0.045, ease: EASE }}
                      onMouseMove={handleTileMove}
                      className="project-tile group/tile flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2 transition-all duration-300 hover:-translate-y-1 hover:border-[#00E5A0]/40 hover:bg-white/[0.045] hover:shadow-[0_22px_45px_-24px_rgba(0,229,160,0.7)] sm:gap-3 sm:p-3"
                    >
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0a1310] transition-all duration-500 group-hover/tile:scale-105 group-hover/tile:border-[#00E5A0]/40 sm:h-11 sm:w-11">
                        <img
                          src={p.logo}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full object-contain p-1"
                        />
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block truncate font-sans text-[11px] font-black tracking-wide text-white transition-colors duration-300 group-hover/tile:text-[#00E5A0] sm:text-[12.5px]">
                          {p.name}
                        </span>
                        <span className="mt-0.5 block truncate font-sans text-[9px] text-white/40 sm:text-[10px]">
                          {p.person}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`hidden h-3.5 w-3.5 shrink-0 text-white/25 transition-all duration-300 group-hover/tile:scale-110 group-hover/tile:text-[#00E5A0] sm:block ${lang === "ar" ? "-rotate-90" : ""}`}
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Made in Palestine banner */}
          <div className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-[#00E5A0]/20 bg-[linear-gradient(120deg,rgba(0,229,160,0.13),rgba(5,12,10,0.86)_38%,rgba(5,12,10,0.9)_62%,rgba(228,49,43,0.14))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] md:mt-10 md:p-6">
            <div
              aria-hidden
              className="pointer-events-none absolute -start-16 -top-20 h-56 w-56 rounded-full bg-[#00E5A0]/20 blur-[80px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -end-12 h-56 w-56 rounded-full bg-[#E4312B]/20 blur-[85px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.16) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                maskImage: "linear-gradient(90deg, black, transparent 78%)",
                WebkitMaskImage: "linear-gradient(90deg, black, transparent 78%)",
              }}
            />
            <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:gap-7 sm:text-start">
              <div className="relative flex h-[118px] w-[58px] shrink-0 items-center justify-center">
                <span aria-hidden className="absolute h-24 w-24 rounded-full bg-[#00E5A0]/20 blur-2xl" />
                <span
                  aria-hidden
                  className="absolute h-24 w-24 rounded-full border border-[#00E5A0]/20"
                />
                <span className="palestine-glow relative animate-float">
                  <span
                    role="img"
                    aria-label={lang === "ar" ? "خريطة فلسطين" : "Map of Palestine"}
                    className="palestine-flag h-[110px] w-[41px]"
                  />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-black tracking-[0.22em] text-[#00E5A0]">
                  <MapPin className="h-3 w-3" />
                  {lang === "ar" ? "صُنع في فلسطين" : "MADE IN PALESTINE"}
                </span>
                <p className="mt-2 text-xl font-black leading-snug text-white md:text-2xl">
                  {lang === "ar" ? "من قلب غزة إلى العالم" : "From the heart of Gaza to the world"}
                </p>
                <p className="mt-1.5 max-w-xl font-sans text-[11.5px] leading-relaxed text-white/50">
                  {lang === "ar"
                    ? "اثنتا عشرة منصة رقمية مباشرة، لكل صانع محتوى هويته البصرية المستقلة — تصميم وتطوير من خانيونس، غزة."
                    : "Twelve live digital platforms, each creator with their own distinct identity — designed and built from Khan Younis, Gaza."}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-center gap-2.5 sm:items-end">
                <div className="flex items-center">
                  {platforms.slice(0, 6).map((p, i) => (
                    <span
                      key={p.name}
                      style={{ marginInlineStart: i === 0 ? 0 : -10 }}
                      className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[#07100d] bg-[#0d1513] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.9)]"
                    >
                      <img
                        src={p.logo}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-contain p-1"
                      />
                    </span>
                  ))}
                  <span
                    style={{ marginInlineStart: -10 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#07100d] bg-[#00E5A0] font-sans text-[10px] font-black text-[#03110c]"
                  >
                    +6
                  </span>
                </div>
                <p className="font-sans text-[10.5px] font-bold tracking-wide text-white/45">
                  {lang === "ar" ? "12 منصة رقمية مباشرة" : "12 live digital platforms"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
}

/* ─────────────────────────────  Cinematic card (iCG1)  ───────────────────────────── */

function CinematicCard({
  index,
  project,
  stats,
  accent,
}: {
  index: string;
  project: ShowcaseProject;
  stats: { value: string; label: string }[];
  accent: string;
}) {
  const { lang } = useLanguage();
  return (
    <TiltCard max={2}>
      <SpotlightCard className="project-frame group overflow-hidden rounded-[2.5rem]">
        <div className="surface relative overflow-hidden rounded-[2.45rem]">
          {/* Full-bleed visual */}
          <div className="project-sheen relative min-h-[310px] w-full overflow-hidden sm:aspect-[16/9] sm:min-h-0">
            <img
              src={project.img}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1.8s] ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050807] via-[#050807]/35 to-black/30" />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 20% 100%, ${rgba(accent, 0.24)}, transparent 55%)`,
              }}
            />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4 md:p-6">
              <LiveBadge label={project.badgeLeft} />
              <div className="flex items-center gap-2">
                <span
                  className="rounded-full border px-3.5 py-1.5 font-sans text-[10.5px] font-black tracking-wider backdrop-blur-md"
                  style={{
                    borderColor: rgba(accent, 0.35),
                    backgroundColor: "rgba(0,0,0,0.55)",
                    color: accent,
                  }}
                >
                  {project.badgeRight}
                </span>
                <span className="hidden rounded-full border border-white/10 bg-black/55 px-3.5 py-1.5 font-sans text-[10.5px] font-bold tracking-wider text-white/80 backdrop-blur-md sm:inline-block">
                  {project.imageBadge}
                </span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-4 md:p-6 lg:p-8">
              <div className="flex items-end gap-4">
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-black/65 p-1.5 backdrop-blur-md md:h-16 md:w-16"
                  style={{
                    borderColor: rgba(accent, 0.4),
                    boxShadow: `0 0 40px -8px ${rgba(accent, 0.75)}`,
                  }}
                >
                  {project.logo}
                </span>
                <div>
                  <p
                    className="flex items-center gap-2 font-sans text-[11px] font-black tracking-wide"
                    style={{ color: accent }}
                  >
                    <Gamepad2 className="h-3.5 w-3.5" />
                    {project.subtitle}
                  </p>
                  <h3
                    className="mt-1 font-display text-3xl font-black leading-none tracking-tight text-white md:text-5xl"
                    dir="ltr"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {stats.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border bg-black/55 px-4 py-2.5 backdrop-blur-md"
                    style={{ borderColor: rgba(accent, 0.28) }}
                  >
                    <p
                      className="font-display text-xl font-black leading-none"
                      style={{ color: accent }}
                      dir="ltr"
                    >
                      {s.value}
                    </p>
                    <p className="mt-1 font-sans text-[10px] font-bold text-white/60">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative grid gap-7 px-5 py-7 sm:px-8 md:px-10 md:py-9 lg:grid-cols-12 lg:gap-8">
            <span
              aria-hidden
              dir="ltr"
              className="pointer-events-none absolute -top-6 end-5 select-none font-display text-[7rem] font-black leading-none text-white/[0.035] md:text-[9rem]"
            >
              {index}
            </span>

            <div className="relative lg:col-span-7">
              <DescBlock text={project.desc} />
              <div className="mt-5">
                <TagsRow tags={project.tags} />
              </div>
            </div>

            <div className="relative flex flex-col justify-between gap-6 lg:col-span-5 lg:border-s lg:border-white/[0.06] lg:ps-8">
              <div>
                <p className="mb-3 font-sans text-[10.5px] font-black uppercase tracking-[0.2em] text-white/35">
                  {lang === "ar" ? "التقنيات المستخدمة" : "BUILT WITH"}
                </p>
                <ToolsRow tools={project.tools} />
              </div>
              <CtaButton text={project.button.text} link={project.button.link} />
            </div>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
}

/* ─────────────────────────────  Banner card (Arad Al-Lughah)  ───────────────────────────── */

function BannerCard({
  index,
  project,
  stats,
  accent,
}: {
  index: string;
  project: ShowcaseProject;
  stats: { value: string; label: string }[];
  accent: string;
}) {
  const { lang } = useLanguage();
  return (
    <TiltCard max={2}>
      <SpotlightCard className="project-frame group overflow-hidden rounded-[2.5rem]">
        <div className="surface relative overflow-hidden rounded-[2.45rem] p-2.5 md:p-3.5">
          {/* Banner */}
          <div className="project-sheen relative overflow-hidden rounded-[2rem] border border-white/[0.07]">
            <img
              src={project.img}
              alt={project.title}
              loading="lazy"
              className="aspect-[16/8] w-full object-cover object-center transition-transform duration-[1.8s] ease-out group-hover:scale-[1.04] sm:aspect-[16/7]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3 md:p-5">
              <LiveBadge label={project.badgeLeft} />
              <YearBadge label={project.badgeRight} />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 md:p-5">
              <span
                className="rounded-full px-3.5 py-1.5 font-sans text-[10.5px] font-black text-[#1a1204] shadow-[0_10px_30px_-10px_rgba(245,185,66,0.9)]"
                style={{ backgroundColor: accent }}
              >
                {project.imageBadge}
              </span>
              <span
                aria-hidden
                dir="ltr"
                className="font-display text-2xl font-black text-white/70 md:text-3xl"
              >
                {index}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="grid gap-8 px-3 pb-4 pt-7 sm:px-5 md:pt-9 lg:grid-cols-12 lg:gap-9 lg:px-7 lg:pb-6">
            <div className="relative lg:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-[#06100e]"
                  style={{
                    borderColor: rgba(accent, 0.35),
                    boxShadow: `0 0 30px -8px ${rgba(accent, 0.6)}`,
                  }}
                >
                  {project.logo}
                </span>
                <div className="min-w-0">
                  <p
                    className="font-sans text-[11px] font-black tracking-wide"
                    style={{ color: accent }}
                  >
                    {project.subtitle}
                  </p>
                  <h3 className="mt-0.5 text-2xl font-black leading-tight text-white md:text-[2rem]">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="mt-5">
                <DescBlock text={project.desc} />
              </div>
              <div className="mt-6">
                <TagsRow tags={project.tags} />
              </div>
            </div>

            <div className="relative flex flex-col gap-6 lg:col-span-5 lg:border-s lg:border-white/[0.06] lg:ps-8">
              <div className="grid grid-cols-2 gap-2.5">
                {stats.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-colors duration-300"
                    style={{ borderColor: rgba(accent, 0.16) }}
                  >
                    <p
                      className="font-display text-2xl font-black leading-none"
                      style={{ color: accent }}
                      dir="ltr"
                    >
                      {s.value}
                    </p>
                    <p className="mt-1.5 font-sans text-[10px] font-bold text-white/45">{s.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="mb-3 font-sans text-[10.5px] font-black uppercase tracking-[0.2em] text-white/35">
                  {lang === "ar" ? "التقنيات المستخدمة" : "BUILT WITH"}
                </p>
                <ToolsRow tools={project.tools} />
              </div>

              <CtaButton text={project.button.text} link={project.button.link} />
            </div>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
}

/* ─────────────────────────────  Split showcase card  ───────────────────────────── */

function SplitShowcaseCard({
  index,
  project,
  imageFirst,
  accent,
}: {
  index: string;
  project: ShowcaseProject;
  imageFirst: boolean;
  accent: string;
}) {
  return (
    <TiltCard max={2.6} className="h-full">
      <SpotlightCard className="project-frame group relative h-full overflow-hidden rounded-[2.5rem]">
        <div className="surface relative grid h-full overflow-hidden rounded-[2.45rem] lg:grid-cols-12">
          {/* Visual */}
          <div
            className={`project-sheen relative min-h-[260px] overflow-hidden sm:min-h-[340px] lg:col-span-7 lg:min-h-[540px] ${
              imageFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <img
              src={project.img}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.8s] ease-out group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050807] via-black/10 to-black/45" />
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background: `radial-gradient(ellipse at 50% 100%, ${rgba(accent, 0.28)}, transparent 62%)`,
              }}
            />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4 md:p-6">
              <LiveBadge label={project.badgeLeft} />
              <YearBadge label={project.badgeRight} />
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-6">
              <span
                className="rounded-full px-3.5 py-1.5 font-sans text-[10.5px] font-black text-[#03110c] shadow-[0_12px_34px_-12px_rgba(0,0,0,0.9)]"
                style={{ backgroundColor: accent }}
              >
                {project.imageBadge}
              </span>
              <span
                aria-hidden
                dir="ltr"
                className="font-display text-5xl font-black leading-none text-white/15 md:text-7xl"
              >
                {index}
              </span>
            </div>
          </div>

          {/* Content */}
          <div
            className={`relative flex flex-col justify-center p-5 sm:p-8 lg:col-span-5 lg:p-9 ${
              imageFirst ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <span
              aria-hidden
              dir="ltr"
              className="pointer-events-none absolute top-5 end-5 select-none font-display text-5xl font-black leading-none text-white/[0.045] md:text-6xl"
            >
              {index}
            </span>

            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
                style={{ boxShadow: `0 0 32px -10px ${rgba(accent, 0.85)}` }}
              >
                {project.logo}
              </span>
              <div className="min-w-0">
                <p
                  className="truncate font-sans text-[11px] font-black tracking-wide"
                  style={{ color: accent }}
                >
                  {project.subtitle}
                </p>
                <p className="mt-0.5 truncate font-sans text-[11px] text-white/40">{project.company}</p>
              </div>
            </div>

            <h3 className="mt-5 text-2xl font-black leading-tight text-white md:text-[2.05rem]">
              {project.title}
            </h3>

            <div className="mt-4">
              <DescBlock text={project.desc} />
            </div>

            <div className="mt-5">
              <TagsRow tags={project.tags} />
            </div>
            <div className="mt-5">
              <ToolsRow tools={project.tools} />
            </div>

            <div className="mt-7">
              <CtaButton text={project.button.text} link={project.button.link} />
            </div>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
}

/* ─────────────────────────────  Section  ───────────────────────────── */

export default function Projects() {
  const { t, lang } = useLanguage();
  const ar = lang === "ar";

  const platforms: PlatformLink[] = [
    {
      name: "FAHAD",
      person: ar ? "فهد المطيري" : "Fahad Al-Mutairi",
      link: "https://fahad89.vercel.app/",
      logo: "/assets/images/platforms/fahad89.png",
    },
    {
      name: "OFLAG",
      person: ar ? "أوفلاق — لفل ون" : "OFLAG — Level One",
      link: "https://oflag.vercel.app/",
      logo: "/assets/images/platforms/oflag.webp",
    },
    {
      name: "XTROET",
      person: ar ? "ناصر العنزي" : "Nasser Al-Anazi",
      link: "https://ixtroet.vercel.app/",
      logo: "/assets/images/platforms/ixtroet.jpg",
    },
    {
      name: "iABS",
      person: ar ? "محمد القحطاني" : "Mohammed Al-Qahtani",
      link: "https://iabssmm.vercel.app/",
      logo: "/assets/images/platforms/iabssmm.png",
    },
    {
      name: "XLXWI",
      person: ar ? "علي الهاشمي" : "Ali Al-Hashimi",
      link: "https://xlxwi.vercel.app/",
      logo: "/assets/images/platforms/xlxwi.webp",
    },
    {
      name: "TMNAA",
      person: ar ? "عبدالله الشمري" : "Abdullah Al-Shammari",
      link: "https://tmnaa.vercel.app/",
      logo: "/assets/images/platforms/tmnaa.webp",
    },
    {
      name: "FIRASX",
      person: ar ? "فراس أبو فهدة" : "Firas Abu Fahda",
      link: "https://firasx.vercel.app/",
      logo: "/assets/images/platforms/firas-mark.webp",
    },
    {
      name: "AB2DY",
      person: ar ? "أبو جيزن" : "Abu Jeezan",
      link: "https://ab2dyy.vercel.app/",
      logo: "/assets/images/platforms/ab2dyy.png",
    },
    {
      name: "MADARA9",
      person: ar ? "مادارا" : "Madara",
      link: "https://madara9.vercel.app/",
      logo: "/assets/images/platforms/madara9.webp",
    },
    {
      name: "VILON46",
      person: ar ? "فيلون" : "Vilon",
      link: "https://vilon46.vercel.app/",
      logo: "/assets/images/platforms/vilon46.png",
    },
    {
      name: "MESH7",
      person: ar ? "ميش ٧" : "Mesh 7",
      link: "https://mesh7.vercel.app/",
      logo: "/assets/images/platforms/mesh7.png",
    },
    {
      name: "MOSCW0",
      person: ar ? "مسكو" : "Moscw",
      link: "https://moscw0.vercel.app/",
      logo: "/assets/images/platforms/moscw0.jpg",
    },
  ];

  const icg1: ShowcaseProject = {
    company: t("proj_6_company"),
    subtitle: t("proj_6_subtitle"),
    badgeLeft: t("proj_6_badgeLeft"),
    badgeRight: t("proj_6_badgeRight"),
    imageBadge: ar ? "25+ لعبة تفاعلية" : "25+ Interactive Games",
    title: t("proj_6_title"),
    desc: t("proj_6_desc"),
    tags: ar
      ? ["ألعاب تفاعلية", "تكامل مع الشات", "Kick.com"]
      : ["Interactive Games", "Chat Integration", "Kick.com"],
    img: "/assets/images/icg1-showcase.webp",
    logo: (
      <img
        src="/assets/images/platforms/icg1.png"
        alt="iCG1 ARENA"
        className="h-full w-full rounded-xl object-contain"
      />
    ),
    button: { text: t("projects_view_btn"), link: "https://icg1.vercel.app/" },
    tools: [
      { label: "React", icon: toolIcon.react },
      { label: "TypeScript", icon: toolIcon.ts },
      { label: "Vite", icon: toolIcon.vite },
      { label: "Supabase", icon: toolIcon.supabase },
      { label: "Framer Motion", icon: toolIcon.framer },
    ],
  };

  const arad: ShowcaseProject = {
    company: t("proj_2_company"),
    subtitle: t("proj_2_subtitle"),
    badgeLeft: t("proj_2_badgeLeft"),
    badgeRight: t("proj_2_badgeRight"),
    imageBadge: ar ? "تعليم بالذكاء الاصطناعي" : "AI-Powered Learning",
    title: t("proj_2_title"),
    desc: t("proj_2_desc"),
    tags: ar
      ? ["المنهاج الفلسطيني", "ذكاء اصطناعي", "بوابة الطالب والمعلم"]
      : ["Palestinian Curriculum", "AI-Powered", "Student & Teacher Portals"],
    img: "/assets/images/arad-allugha-banner.webp",
    logo: (
      <img
        src="/assets/images/arad-emblem.png"
        alt={t("proj_2_title")}
        className="h-full w-full object-contain p-1"
      />
    ),
    button: { text: t("projects_view_btn"), link: "https://www.dalilek.online/" },
    tools: [
      { label: "React", icon: toolIcon.react },
      { label: "TypeScript", icon: toolIcon.ts },
      { label: "Tailwind", icon: toolIcon.tailwind },
      { label: "Supabase", icon: toolIcon.supabase },
      { label: "OpenAI", icon: toolIcon.openai },
    ],
  };

  const splitProjects: {
    index: string;
    accent: string;
    imageFirst: boolean;
    project: ShowcaseProject;
  }[] = [
    {
      index: "04",
      accent: "#34D399",
      imageFirst: true,
      project: {
        company: t("proj_3_company"),
        subtitle: t("proj_3_subtitle"),
        badgeLeft: t("proj_3_badgeLeft"),
        badgeRight: t("proj_3_badgeRight"),
        imageBadge: ar ? "القرآن والأذان" : "Quran & Athan",
        title: t("proj_3_title"),
        desc: t("proj_3_desc"),
        tags: ar
          ? ["القرآن الكريم", "مواقيت الصلاة", "يعمل على جميع الأجهزة"]
          : ["Quran Platform", "Islamic Services", "Cross Platform"],
        img: "/assets/images/nooralislam.webp",
        logo: (
          <img
            src="/assets/images/nooralislam_logo.webp"
            alt="Noor Al-Islam Logo"
            className="h-full w-full rounded-full bg-white object-contain p-0.5"
          />
        ),
        button: { text: t("projects_view_btn"), link: "https://noor-al-islam.vercel.app/" },
        tools: [
          { label: "React", icon: toolIcon.react },
          { label: "Firebase", icon: toolIcon.firebase },
          { label: "PWA", icon: toolIcon.pwa },
          { label: "Android", icon: toolIcon.android },
        ],
      },
    },
    {
      index: "05",
      accent: "#38BDF8",
      imageFirst: false,
      project: {
        company: t("proj_4_company"),
        subtitle: t("proj_4_subtitle"),
        badgeLeft: t("proj_4_badgeLeft"),
        badgeRight: t("proj_4_badgeRight"),
        imageBadge: ar ? "الطب والرعاية الصحية" : "Medical & Healthcare",
        title: t("proj_4_title"),
        desc: t("proj_4_desc"),
        tags: ar
          ? ["موقع طبي", "تجربة مستخدم", "تحسين محركات البحث"]
          : ["Medical Website", "Healthcare Platform", "SEO Optimized"],
        img: "/assets/images/ziad_abu_daqa.webp",
        logo: <FaClinicMedical className="h-5 w-5 text-[#38BDF8]" />,
        button: { text: t("projects_view_btn"), link: "https://dr-ziyad.vercel.app/" },
        tools: [
          { label: "React", icon: toolIcon.react },
          { label: "Next.js", icon: toolIcon.next },
          { label: "TypeScript", icon: toolIcon.ts },
          { label: "Node.js", icon: toolIcon.node },
          { label: "Prisma", icon: toolIcon.prisma },
          { label: "SEO", icon: toolIcon.seo },
        ],
      },
    },
    {
      index: "06",
      accent: "#E0A45E",
      imageFirst: true,
      project: {
        company: t("proj_5_company"),
        subtitle: t("proj_5_subtitle"),
        badgeLeft: t("proj_5_badgeLeft"),
        badgeRight: t("proj_5_badgeRight"),
        imageBadge: ar ? "إدارة الفروع" : "Branch Management",
        title: t("proj_5_title"),
        desc: t("proj_5_desc"),
        tags: ar
          ? ["موقع أعمال", "إدارة الفروع", "تجربة العملاء"]
          : ["Business Website", "Branch Management", "Customer Experience"],
        img: "/assets/images/badr_roastery.webp",
        logo: <FaCoffee className="h-5 w-5 text-[#E0A45E]" />,
        button: { text: t("projects_view_btn"), link: "https://badr-alden.vercel.app/" },
        tools: [
          { label: "Next.js", icon: toolIcon.next },
          { label: "TypeScript", icon: toolIcon.ts },
          { label: "Node.js", icon: toolIcon.node },
          { label: "Tailwind", icon: toolIcon.tailwind },
          { label: "SEO", icon: toolIcon.seo },
        ],
      },
    },
  ];

  const icgStats = ar
    ? [
        { value: "25+", label: "لعبة تفاعلية" },
        { value: "Kick", label: "بث مباشر" },
      ]
    : [
        { value: "25+", label: "Interactive games" },
        { value: "Kick", label: "Live streams" },
      ];

  const aradStats = ar
    ? [
        { value: "10", label: "مستويات تأسيس" },
        { value: "124", label: "درسًا تأسيسيًا" },
        { value: "7–11", label: "الصفوف الدراسية" },
        { value: "AI", label: "توليد الاختبارات" },
      ]
    : [
        { value: "10", label: "Foundation levels" },
        { value: "124", label: "Lessons" },
        { value: "7–11", label: "Grade levels" },
        { value: "AI", label: "Test generation" },
      ];

  return (
    <section id="projects" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute end-[-12%] top-24 h-[32rem] w-[32rem] rounded-full bg-[#00E5A0]/[0.07] blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -start-40 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-[#0ea5e9]/[0.05] blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t("projects_section_title")}
          title={t("projects_title")}
          description={
            ar
              ? "منصات لمبدعي المحتوى، ألعاب تفاعلية للبثوث، ومنصات تعليمية بالذكاء الاصطناعي — مشاريع حقيقية من الفكرة حتى الإطلاق."
              : "Creator platforms, interactive stream games, and AI-powered learning — real products taken from idea to launch."
          }
        />

        <div className="mt-14 flex flex-col gap-8 md:mt-16 md:gap-12">
          {/* 01 — Creator platforms hub */}
          <Reveal y={44}>
            <PlatformsHubCard
              title={t("proj_1_title")}
              subtitle={t("proj_1_subtitle")}
              company={t("proj_1_company")}
              desc={t("proj_1_desc")}
              badgeLeft={t("proj_1_badgeLeft")}
              badgeRight={t("proj_1_badgeRight")}
              tags={
                ar
                  ? ["بث مباشر", "مجتمعات المتابعين", "أداء عالي"]
                  : ["Live Streaming", "Community Management", "High Performance"]
              }
              tools={[
                { label: "React", icon: toolIcon.react },
                { label: "Next.js", icon: toolIcon.next },
                { label: "TypeScript", icon: toolIcon.ts },
                { label: "Node.js", icon: toolIcon.node },
                { label: "Tailwind", icon: toolIcon.tailwind },
              ]}
              platforms={platforms}
            />
          </Reveal>

          {/* 02 — iCG1 ARENA */}
          <Reveal y={44}>
            <CinematicCard index="02" project={icg1} stats={icgStats} accent="#F5B942" />
          </Reveal>

          {/* 03 — Arad Al-Lughah */}
          <Reveal y={44}>
            <BannerCard index="03" project={arad} stats={aradStats} accent="#F5B942" />
          </Reveal>

          {/* 04-06 — Noor Al-Islam, Ziad Abu Daqa, Badr Alden */}
          {splitProjects.map((item) => (
            <Reveal key={item.index} y={44}>
              <SplitShowcaseCard
                index={item.index}
                project={item.project}
                imageFirst={item.imageFirst}
                accent={item.accent}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
