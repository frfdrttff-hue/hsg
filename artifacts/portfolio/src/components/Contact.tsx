import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Loader2, Copy, Check, Phone, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";
import { supabase, isMissingColumnError } from "@/lib/supabase";
import { siteConfig } from "@/lib/site";
import { PROJECT_TYPES, type ProjectType } from "@/lib/project-types";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal, SectionHeading } from "./design/Primitives";

export default function Contact() {
  const { toast } = useToast();
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    projectType: "general" as ProjectType,
  });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.phoneTel);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: lang === "ar" ? "رقم الواتساب" : "WhatsApp number",
        description: siteConfig.phoneDisplay,
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: lang === "ar" ? "خطأ" : "Error",
        description: lang === "ar" ? "يرجى تعبئة جميع الحقول المطلوبة." : "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const fullMessage = formData.subject
        ? `الموضوع: ${formData.subject}\n\nالرسالة:\n${formData.message}`
        : formData.message;

      // 1) المحاولة الكاملة — تتطلّب الأعمدة الجديدة (phone / subject / project_type)
      const { error } = await supabase.from("messages").insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          subject: formData.subject || null,
          message: formData.message,
          project_type: formData.projectType,
        },
      ]);

      // 2) احتياطي: لو الأعمدة الجديدة لسه ما اتضافتش في القاعدة
      if (error && isMissingColumnError(error)) {
        const { error: fallbackError } = await supabase.from("messages").insert([
          {
            name: formData.name,
            email: formData.email,
            message: fullMessage,
          },
        ]);
        if (fallbackError) throw fallbackError;
      } else if (error) {
        throw error;
      }

      toast({
        title: t("contact_success"),
        description:
          lang === "ar"
            ? "شكراً لتواصلك، سأرد عليك في أقرب وقت."
            : "Thank you for reaching out, I will get back to you shortly.",
      });

      setFormData({ name: "", email: "", phone: "", subject: "", message: "", projectType: "general" });
    } catch (error) {
      console.error(error);
      toast({
        title: lang === "ar" ? "حدث خطأ" : "Error",
        description:
          lang === "ar"
            ? "تعذّر إرسال الرسالة. تأكد من تنفيذ ملف SQL (supabase/add-contact-fields.sql) في Supabase."
            : "Could not send the message. Make sure you ran supabase/add-contact-fields.sql in Supabase.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const labelClass = "flex items-center gap-2 font-sans text-[12.5px] font-bold text-white/75";

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] start-1/2 h-[34rem] w-[52rem] max-w-full -translate-x-1/2 rounded-full bg-[#00E5A0]/[0.08] blur-[130px] rtl:translate-x-1/2"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          align="start"
          eyebrow={t("contact_section_title")}
          title={t("contact_title")}
          description={t("contact_desc")}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="surface relative overflow-hidden rounded-[2rem] p-5 sm:p-7 md:p-8">
              <span className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5A0]/70 to-transparent" />

              <form className="flex flex-col gap-5" onSubmit={handleSubmit} dir={lang === "ar" ? "rtl" : "ltr"}>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className={labelClass}>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                      {t("contact_form_name")}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={t("contact_form_name_ph")}
                      className="field-input"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className={labelClass}>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                      {t("contact_form_email")}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={t("contact_form_email_ph")}
                      className="field-input text-left"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-phone" className={labelClass}>
                    <Phone className="h-3.5 w-3.5 text-[#00E5A0]" />
                    {t("contact_form_phone")}
                    <span className="font-normal text-white/35">
                      ({t("contact_form_phone_optional")})
                    </span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t("contact_form_phone_ph")}
                    className="field-input text-left"
                    dir="ltr"
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className={labelClass}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                    {t("contact_form_project_type")}
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {PROJECT_TYPES.map((type) => {
                      const Icon = type.icon;
                      const selected = formData.projectType === type.value;
                      return (
                        <button
                          type="button"
                          key={type.value}
                          onClick={() => setFormData((prev) => ({ ...prev, projectType: type.value }))}
                          aria-pressed={selected}
                          className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-start transition-all duration-300 ${
                            selected
                              ? "border-[#00E5A0]/60 bg-[#00E5A0]/[0.09] shadow-[0_0_0_1px_rgba(0,229,160,0.35)]"
                              : "border-white/[0.08] bg-white/[0.025] hover:border-[#00E5A0]/30 hover:bg-white/[0.05]"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-opacity ${type.tone} ${
                              selected ? "" : "opacity-75 group-hover:opacity-100"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span
                            className={`font-sans text-[11px] font-bold leading-tight ${
                              selected ? "text-[#00E5A0]" : "text-white/60"
                            }`}
                          >
                            {lang === "ar" ? type.label : type.labelEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-subject" className={labelClass}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                    {t("contact_form_subject")}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t("contact_form_subject_ph")}
                    className="field-input"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className={labelClass}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A0]" />
                    {t("contact_form_message")}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={t("contact_form_message_ph")}
                    className="field-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-sheen group mt-1 flex items-center justify-center gap-2.5 rounded-2xl bg-[#00E5A0] py-4 text-base font-black text-[#03110c] shadow-[0_18px_45px_-18px_rgba(0,229,160,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Send className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:group-hover:translate-y-0 group-hover:rotate-12" />
                  )}
                  {loading ? t("contact_btn_sending") : t("contact_btn")}
                </button>

                <p className="text-center font-sans text-[11px] text-white/35">
                  {lang === "ar"
                    ? "بياناتك سرية ولن تُستخدم إلا للتواصل بخصوص مشروعك."
                    : "Your details stay private and are only used to reply about your project."}
                </p>
              </form>
            </div>
          </Reveal>

          {/* Info */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="surface group flex items-start gap-4 rounded-[1.6rem] p-5 transition-colors duration-500 hover:border-[#00E5A0]/25">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00E5A0]/25 bg-[#00E5A0]/[0.08] text-[#00E5A0] transition-all duration-500 group-hover:bg-[#00E5A0] group-hover:text-[#03110c]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white">{t("contact_location")}</h4>
                  <p className="mt-1.5 flex items-start gap-2 font-sans text-xs leading-relaxed text-white/50">
                    <span className="palestine-glow mt-0.5 shrink-0" role="img" aria-label={lang === "ar" ? "خريطة فلسطين" : "Map of Palestine"}>
                      <span className="palestine-flag h-5 w-[7.5px]" />
                    </span>
                    <span>
                      {t("contact_location_desc")
                        .split(/<br\s*\/?>/i)
                        .map((line, i, arr) => (
                          <span key={i}>
                            {line}
                            {i < arr.length - 1 && <br />}
                          </span>
                        ))}
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="surface group flex items-start gap-4 rounded-[1.6rem] p-5 transition-colors duration-500 hover:border-[#00E5A0]/25">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00E5A0]/25 bg-[#00E5A0]/[0.08] text-[#00E5A0] transition-all duration-500 group-hover:bg-[#00E5A0] group-hover:text-[#03110c]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h4 className="font-sans text-sm font-bold text-white">{t("contact_form_email")}</h4>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1.5 inline-block break-all font-sans text-sm font-bold text-[#00E5A0] transition-opacity hover:opacity-80"
                    dir="ltr"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </Reveal>

            {/* WhatsApp card */}
            <Reveal delay={0.25} className="flex-1">
              <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#25D366]/60 via-[#25D366]/15 to-white/[0.06] p-px">
                <div className="relative flex h-full flex-col gap-4 overflow-hidden rounded-[1.55rem] bg-[#070c0b] p-5">
                  <div className="pointer-events-none absolute -top-16 start-1/2 h-36 w-40 -translate-x-1/2 rounded-full bg-[#25D366]/15 blur-3xl rtl:translate-x-1/2" />

                  <div className="relative flex items-center gap-4">
                    <div className="relative shrink-0">
                      <span className="animate-pulse-ring absolute inset-0 rounded-2xl bg-[#25D366]/35" />
                      <div className="relative flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)]">
                        <FaWhatsapp className="h-7 w-7 text-[#04110c]" />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-sans text-sm font-bold text-white">{t("contact_whatsapp")}</h4>
                      <p className="mt-0.5 flex items-center gap-1.5 font-sans text-[11px] font-bold text-[#25D366]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" />
                        {t("contact_whatsapp_online")}
                      </p>
                    </div>
                  </div>

                  <div className="relative flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
                    <p className="flex-1 truncate font-sans text-sm font-bold tracking-wider text-white" dir="ltr">
                      {siteConfig.phoneDisplay}
                    </p>
                    <button
                      type="button"
                      onClick={copyPhone}
                      aria-label={lang === "ar" ? "نسخ الرقم" : "Copy number"}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/50 transition-colors hover:border-[#25D366]/40 hover:text-[#25D366]"
                    >
                      {copied ? <Check className="h-4 w-4 text-[#25D366]" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  <p className="relative text-sm leading-relaxed text-white/55">{t("contact_whatsapp_desc")}</p>

                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen relative mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] py-3.5 text-sm font-black text-[#04110c] shadow-[0_14px_35px_-14px_rgba(37,211,102,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <FaWhatsapp className="h-5 w-5" />
                    {t("contact_whatsapp_btn")}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
