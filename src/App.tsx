import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ConsultationModal from "./components/ConsultationModal";

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-blue-900 font-sans text-gray-200 selection:bg-brand-teal-500 selection:text-brand-blue-900 overflow-x-hidden antialiased">
      {/* Navigation Header */}
      <Header onOpenConsultation={handleOpenConsultation} />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero onOpenConsultation={handleOpenConsultation} />

        {/* Company Overview, Mission, Vision & Statistics */}
        <About />

        {/* The 5 Core Service Pillars */}
        <Services />

        {/* Filterable Portfolio Showcase & Case Study lightbox */}
        <Portfolio />

        {/* Core Specialist Roles Grid & Full Bios */}
        <Team />

        {/* Autoplaying Testimonials Carousel */}
        <Testimonials />

        {/* Stateful Contact Form, Coordinates, Operational Hours & Map Mock */}
        <Contact />
      </main>

      {/* Footer Navigation & Social Channels */}
      <Footer />

      {/* Persistent Consultation Pop-up Modal */}
      <ConsultationModal isOpen={isConsultationOpen} onClose={handleCloseConsultation} />
    </div>
  );
}
