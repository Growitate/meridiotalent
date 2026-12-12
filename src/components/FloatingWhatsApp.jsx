import React from "react";
import { motion } from "framer-motion";
import { COMPANY } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function FloatingWhatsApp() {
  const link = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Meridio Talent, I'd like to discuss my US tech job search."
  )}`;

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 }}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 left-4 sm:left-6 z-40 rounded-full hover:scale-105 transition-transform flex items-center justify-center"
      style={{
        boxShadow: "0 12px 28px -6px rgba(31, 6, 172, 0.55)",
      }}
    >
      <WhatsAppIcon className="w-12 h-12 sm:w-14 sm:h-14" />
    </motion.a>
  );
}
