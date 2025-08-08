"use client";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import ContactSection from "./components/ConatctSection";
import { useTheme } from "./ThemeContext";
import CertificateSection from "./components/CertificateSection";
import WhatsAppIcon from "./components/Whatsapp";
export default function Home() {
  // no darkMode state or localStorage code here!
const { darkMode } = useTheme();

  return (
    <>
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}`}>
      {/* Baaki components */}
      <Navbar />
      <Header />
      <WhatsAppIcon/>
      <About />
      <Services />
      <Work />
      <CertificateSection/>
      <ContactSection />
    </div>
    </>
  );
}
