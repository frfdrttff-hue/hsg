import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Languages, Menu, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { EASE } from "./design/Primitives";

const SECTION_IDS = ["about", "services", "projects", "experience", "certificates", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    let offsets: { id: string; top: number }[] = [];
    const measure = () => {
      offsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.offsetTop : Number.POSITIVE_INFINITY };
      });
    };

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        setScrolled(y > 40);
        let current = "";
        for (let i = offsets.length - 1; i >= 0; i--) {
          if (y >= offsets[i].top - 220) {
            current = offsets[i].id;
            break;
          }
        }
        setActive(y < 200 ? "" : current);
      });
    };

    measure();
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { id: "about", label: t("nav_about") },
    { id: "services", label: t("nav_services") },
    { id: "projects", label: t("nav_projects") },
    { id: "experience", label: t("nav_experience") },
    { id: "certificates", label: t("nav_certificates") },
    { id: "contact", label: t("nav_contact") },
  ];

  const scrollToId = (id: string) => {
    setOpen(false);
    if (id === "top") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lenis = (window as any).lenis;
      if (lenis) lenis.scrollTo(0, { duration: 1.1 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenis = (window as any).lenis;
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.15 });
    else window.scrollTo({ top: el.offsetTop - 90, behavior: "smooth" });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <>
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 md:px-4 ${
          scrolled
            ? "border-white/10 bg-[#050a09]/80 shadow-[0_18px_50px_-22px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            : "border-white/[0.06] bg-white/[0.02] backdrop-blur-md"
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          className="group flex items-center gap-2.5 rounded-full pe-2"
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-[#00E5A0]/25 bg-[#050b09] shadow-[0_0_26px_-6px_rgba(0,229,160,0.75)] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-[#00E5A0]/60">
            <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,229,160,0.28),transparent_65%)]" />
            <img
              src="/assets/images/logo-mark-128.png"
              alt={t("hero_title").replace(".", "")}
              className="relative h-full w-full object-contain p-1"
            />
          </span>
          <img
            src="/assets/images/logo-name-sm.webp"
            alt={t("hero_title").replace(".", "")}
            className="h-7 w-auto object-contain drop-shadow-[0_0_18px_rgba(0,229,160,0.25)] md:h-8"
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.id} className="relative">
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative block rounded-full px-3.5 py-2 text-[13px] font-bold transition-colors duration-300 ${
                  active === link.id ? "text-[#00E5A0]" : "text-white/60 hover:text-white"
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-[#00E5A0]/25 bg-[#00E5A0]/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[11px] font-bold text-white/75 transition-all duration-300 hover:border-[#00E5A0]/40 hover:text-white"
          >
            <Languages className="h-3.5 w-3.5 text-[#00E5A0]" />
            {lang === "ar" ? "EN" : "AR"}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="btn-sheen group hidden items-center gap-2 rounded-full bg-[#00E5A0] px-4 py-2 text-[13px] font-black text-[#03110c] shadow-[0_0_26px_-8px_rgba(0,229,160,0.9)] transition-transform duration-300 hover:scale-[1.04] sm:inline-flex"
          >
            {t("nav_talk")}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-rotate-90 rtl:group-hover:translate-x-0 rtl:group-hover:-translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#00E5A0]/40 lg:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>
    </motion.nav>

    {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-40 bg-[#040807]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-7 pb-10 pt-28">
              <ul className="flex flex-col gap-1">
                {links.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: lang === "ar" ? 24 : -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.06, duration: 0.45, ease: EASE }}
                    className="border-b border-white/[0.06]"
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className="flex items-baseline gap-3 py-4 font-display text-3xl font-black text-white/90 transition-colors hover:text-[#00E5A0]"
                    >
                      <span className="font-sans text-xs font-bold text-[#00E5A0]/70">
                        0{i + 1}
                      </span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="flex items-center justify-center gap-2 rounded-full bg-[#00E5A0] py-4 text-base font-black text-[#03110c]"
              >
                {t("nav_talk")}
                <ArrowUpRight className="h-4 w-4 rtl:-rotate-90" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
