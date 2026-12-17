import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/site";
import { useLanguage } from "../contexts/LanguageContext";

export default function FloatingWidgets() {
  const { t, lang } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("contact_whatsapp_btn")}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group fixed bottom-6 end-5 z-50 flex items-center gap-3 no-underline md:end-7"
        >
          {/* Pulsing halo */}
          <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35" />
          <span className="pointer-events-none absolute inset-0 -z-10 animate-pulse rounded-full bg-[#25D366]/25 [animation-delay:0.35s]" />

          {/* Tooltip */}
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: lang === "ar" ? 12 : -12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: lang === "ar" ? 12 : -12, scale: 0.9 }}
                className="glass hidden items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 font-sans text-xs font-bold text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] sm:flex"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" />
                {t("contact_whatsapp_cta")}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Button */}
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-[0_14px_40px_-8px_rgba(37,211,102,0.75)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
            <FaWhatsapp className="h-7 w-7 text-[#04110c]" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
