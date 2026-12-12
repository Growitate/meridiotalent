import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  EnvelopeSimple,
  MapPin,
  Clock,
  PaperPlaneTilt,
  ArrowClockwise,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { COMPANY, VISA_STATUSES } from "@/lib/site";
import { apiClient } from "@/lib/api";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    visa_status: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const waLink = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Meridio Talent, I'd like to book a free consultation."
  )}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill name, email, and message");
      return;
    }
    setLoading(true);
    try {
      await apiClient.post("/contact", form);
      toast.success("Received. We'll reach out within 24 hours.");
      setForm({ name: "", email: "", phone: "", visa_status: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl bg-[#F6F7FC] border border-slate-200 px-4 py-3 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1F06AC] focus:bg-white transition-colors";

  return (
    <section id="contact" className="section-y relative bg-white border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left info */}
          <div className="lg:col-span-5">
            <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
              08 / Contact
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.06]">
              <span className="ink-text font-medium">Let&apos;s plan</span>
              <br />
              <span className="brand-text font-bold">your next offer.</span>
            </h2>
            <p className="mt-5 text-sm md:text-base text-slate-600 leading-relaxed">
              Book a confidential 1-on-1 career review with a senior partner. We&apos;ll map
              your target roles, visa timeline, and compensation strategy.
            </p>

            <div className="mt-8 space-y-4">
              <div className="glass rounded-2xl p-4 flex items-start gap-3.5">
                <EnvelopeSimple size={20} className="text-[#1F06AC] mt-0.5 shrink-0" weight="duotone" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm font-medium text-[#0F172A] hover:text-[#1F06AC] transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="glass rounded-2xl p-4 flex items-start gap-3.5">
                <WhatsAppIcon className="w-6 h-6 mt-0.5" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    WhatsApp Direct
                  </div>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-[#0F172A] hover:text-[#1F06AC] transition-colors"
                  >
                    {COMPANY.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="glass rounded-2xl p-4 flex items-start gap-3.5">
                <MapPin size={20} className="text-[#1F06AC] mt-0.5 shrink-0" weight="duotone" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    US Headquarters
                  </div>
                  <div className="text-sm text-slate-700">{COMPANY.address}</div>
                </div>
              </div>

              <div className="glass rounded-2xl p-4 flex items-start gap-3.5">
                <Clock size={20} className="text-[#1F06AC] mt-0.5 shrink-0" weight="duotone" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Office Hours
                  </div>
                  <div className="text-sm text-slate-700">{COMPANY.hours}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            className="lg:col-span-7 glass-strong rounded-3xl p-6 md:p-9 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
                  Full Name *
                </div>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
                  Email Address *
                </div>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
                  Phone / WhatsApp
                </div>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
                  Work Authorization
                </div>
                <select
                  value={form.visa_status}
                  onChange={(e) => setForm({ ...form, visa_status: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select visa / work status</option>
                  {VISA_STATUSES.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
                Career Goals &amp; Target Role *
              </div>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us your target US roles, years of experience, preferred locations, and timeline..."
                className={`${inputClass} resize-none`}
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-brand px-8 py-3.5 rounded-full text-xs inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <ArrowClockwise size={15} className="animate-spin" />
                ) : (
                  <PaperPlaneTilt size={15} weight="fill" />
                )}
                {loading ? "Sending..." : "Request Free Consultation"}
              </button>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="btn-outline px-6 py-3.5 rounded-full text-xs inline-flex items-center justify-center gap-2.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Message on WhatsApp
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
