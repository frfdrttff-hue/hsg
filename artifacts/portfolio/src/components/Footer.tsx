import { motion } from "framer-motion";
import { FaEnvelope, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { ArrowLeft, ArrowUp, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useLanguage } from "../contexts/LanguageContext";
import { useAdminT } from "@/hooks/use-admin-t";
import { Reveal } from "./design/Primitives";

export default function Footer() {
  const { t, lang } = useLanguage();
  const adminT = useAdminT();

  const scrollToTop = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenis = (window as any).lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: t("nav_about"), href: "#about" },
    { label: t("nav_services"), href: "#services" },
    { label: t("nav_projects"), href: "#projects" },
    { label: t("nav_experience"), href: "#experience" },
    { label: t("nav_contact"), href: "#contact" },
  ];

  const socials = [
    { icon: FaEnvelope, href: `mailto:${siteConfig.email}`, label: "Email" },
    { icon: FiGithub, href: siteConfig.socials.github, label: "GitHub" },
    { icon: FaXTwitter, href: siteConfig.socials.x, label: "X" },
    { icon: FaLinkedinIn, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="relative overflow-hidden pt-6">
      {/* CTA Panel */}
      <div className="mx-auto max-w-6xl px-4">
        <Reveal y={36}>
          <div className="relative overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-[#00E5A0] via-[#2df0b5] to-[#09b884] px-6 py-12 text-[#03110c] shadow-[0_40px_100px_-40px_rgba(0,229,160,0.55)] md:rounded-[3rem] md:px-14 md:py-16">
            {/* Decorative layers */}
            <div aria-hidden className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full border border-black/10" />
            <div aria-hidden className="pointer-events-none absolute -end-32 -top-36 h-[26rem] w-[26rem] rounded-full border border-black/10" />
            <div aria-hidden className="pointer-events-none absolute -bottom-28 -start-16 h-64 w-64 rounded-full bg-black/[0.06] blur-2xl" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/[0.06] px-4 py-1.5 font-sans text-[11px] font-black uppercase tracking-[0.2em]"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#03110c]" />
                {t("footer_ready")}
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="mt-6 max-w-3xl text-3xl font-black leading-[1.18] md:text-5xl lg:text-[3.6rem]"
              >
                {t("footer_build")}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 max-w-xl font-sans text-sm font-medium leading-relaxed text-black/70 md:text-base"
              >
                {t("footer_desc")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="mt-9 flex flex-wrap items-center justify-center gap-3"
              >
                <a
                  href="#contact"
                  className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-[#03110c] px-7 py-3.5 font-sans text-sm font-black text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                    style={{ transform: lang === "en" ? "rotate(180deg)" : undefined }}
                  />
                  {t("footer_start")}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/45 px-7 py-3.5 font-sans text-sm font-black text-[#03110c] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#03110c] hover:bg-[#03110c] hover:text-white"
                >
                  {t("footer_hi")}
                </a>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Footer Links */}
      <div className="relative mt-16 border-t border-white/[0.06] px-4 pb-8 pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute start-1/2 top-0 h-64 w-[46rem] max-w-full -translate-x-1/2 rounded-full bg-[#00E5A0]/[0.05] blur-[110px] rtl:translate-x-1/2"
        />

        <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="group inline-flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-[#00E5A0]/25 bg-[#050b09] shadow-[0_0_26px_-6px_rgba(0,229,160,0.7)] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,229,160,0.28),transparent_65%)]" />
                <img
                  src="/assets/images/logo-mark-128.png"
                  alt={t("footer_name")}
                  className="relative h-full w-full object-contain p-1"
                />
              </span>
              <img
                src="/assets/images/logo-name-sm.webp"
                alt={t("footer_name")}
                className="h-7 w-auto object-contain md:h-8"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">{t("footer_bio")}</p>

            <div className="mt-6 flex gap-2.5">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#00E5A0]/40 hover:bg-[#00E5A0]/10 hover:text-[#00E5A0]"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-sans text-[11px] font-black uppercase tracking-[0.2em] text-white/35">
              {t("footer_nav")}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 font-sans text-sm font-bold text-white/60 transition-colors hover:text-[#00E5A0]"
                  >
                    <span className="h-px w-0 bg-[#00E5A0] transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="font-sans text-[11px] font-black uppercase tracking-[0.2em] text-white/35">
              {t("footer_contact")}
            </h4>
            <ul className="mt-4 space-y-3 font-sans text-sm font-bold text-white/60">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-[#00E5A0]" dir="ltr">
                  <FaEnvelope className="h-3.5 w-3.5 text-[#00E5A0]" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phoneTel}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-[#00E5A0]" dir="ltr">
                  <span className="flex h-3.5 w-3.5 items-center justify-center text-[#00E5A0]">
                    <FaWhatsapp className="h-3.5 w-3.5" />
                  </span>
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#25D366]"
                >
                  <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
                  {t("contact_whatsapp")}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-white/45">
                <span className="palestine-glow shrink-0" role="img" aria-label={lang === "ar" ? "خريطة فلسطين" : "Map of Palestine"}>
                  <span className="palestine-flag h-[18px] w-[7px]" />
                </span>
                {t("about_location")}
              </li>
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-sans text-[11px] font-bold text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00E5A0]/40 hover:text-[#00E5A0]"
            >
              {t("footer_top")}
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative mx-auto mt-12 max-w-6xl border-t border-white/[0.06] pt-6">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <p className="font-sans text-[11px] text-white/35">{t("footer_credit")}</p>
            <p className="font-sans text-[11px] text-white/35" dir="ltr">
              © {new Date().getFullYear()} {t("footer_name")}. {t("footer_rights")}
            </p>
            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 font-sans text-[11px] text-white/25 transition-colors hover:text-[#00E5A0]"
              aria-label={adminT("admin_title")}
              title={adminT("admin_title")}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {adminT("admin_title")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
