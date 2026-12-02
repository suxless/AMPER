"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import LeadModal from "@/components/LeadModal";

// Lazy load 3D section to improve initial page load performance
const ThreeDSection = dynamic(() => import("@/components/ThreeDSection"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full bg-slate-950 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  ),
});

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Ремонт под ключ");

  const openModal = (service?: string) => {
    if (service) setSelectedService(service);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <main className="relative bg-slate-950 min-h-screen">
      <Header onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <TrustBar />
      <Services onOpenModal={openModal} />
      <Process />
      <ThreeDSection onOpenModal={openModal} />
      <Portfolio onOpenModal={openModal} />
      <Benefits />
      <Testimonials />
      <FAQ />
      <FinalCTA onOpenModal={openModal} />
      <Footer />

      <LeadModal
        isOpen={modalOpen}
        onClose={closeModal}
        defaultService={selectedService}
      />
    </main>
  );
}
