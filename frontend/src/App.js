import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HeroSection from "./components/HeroSection";
import TrustStrip from "./components/TrustStrip";
import SignatureStyles from "./components/SignatureStyles";
import FeaturedTransformations from "./components/FeaturedTransformations";
import ServicesSection from "./components/ServicesSection";
import ProcessTimeline from "./components/ProcessTimeline";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import FinalCTA from "./components/FinalCTA";

// Homepage Component
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <SignatureStyles />
      <FeaturedTransformations />
      <ServicesSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
};

// Placeholder pages for future implementation
const ProjectsPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] pt-20">
    <div className="text-center">
      <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4">Projects</h1>
      <p className="text-[#9A9590]">Coming soon</p>
    </div>
  </div>
);

const ServicesPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] pt-20">
    <div className="text-center">
      <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4">Services</h1>
      <p className="text-[#9A9590]">Coming soon</p>
    </div>
  </div>
);

const AboutPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] pt-20">
    <div className="text-center">
      <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4">About Us</h1>
      <p className="text-[#9A9590]">Coming soon</p>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] pt-20">
    <div className="text-center">
      <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4">Contact</h1>
      <p className="text-[#9A9590]">Coming soon</p>
    </div>
  </div>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </BrowserRouter>
    </div>
  );
}

export default App;
