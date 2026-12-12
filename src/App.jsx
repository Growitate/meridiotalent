import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import "@/App.css";
import HomePage from "@/pages/HomePage";
import AIChatWidget from "@/components/AIChatWidget";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";

export default function App() {
  return (
    <div className="App relative min-h-screen bg-[#F6F7FC] text-[#0F172A]">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <FloatingWhatsApp />
      <AIChatWidget />
      <BackToTop />
      <Toaster
        position="top-right"
        theme="light"
        toastOptions={{
          style: {
            background: "#FFFFFF",
            border: "1px solid rgba(31, 6, 172, 0.2)",
            color: "#0F172A",
          },
        }}
      />
    </div>
  );
}
