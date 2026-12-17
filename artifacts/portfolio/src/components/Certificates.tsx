import { CheckCircle2, ExternalLink } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal, SectionHeading, SpotlightCard } from "./design/Primitives";

export default function Certificates() {
  const { t, lang } = useLanguage();

  const certs = [
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      logo: "/assets/images/fcc-logo.png",
      desc: t("cert_1_desc"),
      date: t("cert_1_date"),
      id: "ID: 156676968",
      link: "https://www.freecodecamp.org/",
    },
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      logo: "/assets/images/cisco-logo.png",
      desc: t("cert_2_desc"),
      date: t("cert_2_date"),
      id: "ID: 173041626",
      link: "https://www.netacad.com/",
    },
    {
      title: "MongoDB Basics",
      issuer: "MongoDB University",
      logo: "/assets/images/mongodb-logo.png",
      desc: t("cert_3_desc"),
      date: t("cert_3_date"),
      id: "ID: 6f36df1d-56e2-42aa",
      link: "https://learn.mongodb.com/",
    },
    {
      title: "TypeScript Learning Path",
      issuer: "Microsoft Learn",
      logo: "/assets/images/microsoft-logo.png",
      desc: t("cert_4_desc"),
      date: t("cert_4_date"),
      id: "ID: 9f36df1d-42aa-8947",
      link: "https://learn.microsoft.com/",
    },
  ];

  return (
    <section id="certificates" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -start-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-[#00E5A0]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t("cert_section_title")}
          title={t("cert_title")}
          description={
            lang === "ar"
              ? "شهادات معتمدة من منصات عالمية في البرمجة وقواعد البيانات والتقنيات الحديثة."
              : "Certified credentials from global platforms in programming, databases, and modern tech."
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2">
          {certs.map((cert, idx) => (
            <Reveal key={idx} delay={idx * 0.08} y={34}>
              <SpotlightCard className="surface group relative flex h-full flex-col overflow-hidden rounded-[1.9rem] p-6 transition-all duration-500 hover:-translate-y-1.5 md:p-8">
                <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5A0]/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -end-10 -top-10 h-32 w-32 rounded-full bg-[#00E5A0]/[0.08] blur-2xl transition-opacity duration-500 group-hover:bg-[#00E5A0]/[0.16]" />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white p-1.5 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.8)]">
                      <img src={cert.logo} alt={cert.issuer} className="h-full w-full object-contain" />
                    </span>
                    <div>
                      <p className="font-sans text-sm font-bold text-white">{cert.issuer}</p>
                      <p className="mt-0.5 font-sans text-[10.5px] text-white/40">{t("cert_valid")}</p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#00E5A0]/30 bg-[#00E5A0]/10 px-3 py-1 font-sans text-[10.5px] font-bold text-[#00E5A0]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t("cert_verified")}
                  </span>
                </div>

                <h3 className="relative mt-7 text-xl font-black leading-snug text-white md:text-[1.6rem]">
                  {cert.title}
                </h3>

                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-white/55">
                  {cert.desc}
                </p>

                <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-sans text-[10.5px] font-bold text-white/65">
                      <span className="h-1 w-1 rounded-full bg-[#00E5A0]" />
                      {cert.date}
                    </span>
                    <span
                      className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 font-mono text-[9.5px] text-white/35"
                      dir="ltr"
                    >
                      {cert.id}
                    </span>
                  </div>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5A0]/30 bg-[#00E5A0]/[0.07] px-4 py-2 font-sans text-[11px] font-black text-[#00E5A0] transition-all duration-300 hover:bg-[#00E5A0] hover:text-[#03110c]"
                  >
                    {t("cert_verify_btn")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
