import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import WhyChoose from "@/components/WhyChoose";
import Services from "@/components/Services";
import Process from "@/components/Process";
import SuccessDashboard from "@/components/SuccessDashboard";
import Testimonials from "@/components/Testimonials";
import Insights from "@/components/Insights";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F6F7FC] text-[#0F172A]">
      <Header />
      <main>
        <Hero />
        <LogoMarquee />
        <WhyChoose />
        <Services />
        <Process />
        <SuccessDashboard />
        <Testimonials />
        <Insights />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
