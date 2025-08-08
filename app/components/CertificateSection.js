"use client";

import { certificates } from "../assets/assets";
import { useTheme } from "../ThemeContext";
import CertificateCard from "./CertificateCard";

export default function CertificateSection() {
  const {darkMode} = useTheme();
  return (
    <section id="certificates" className="py-12 px-6 max-w-6xl mx-auto">
       <div className="text-center mb-12">
        <h4 className={`text-sm uppercase tracking-widest mb-2 font-outfit ${darkMode ? "text-white" : "text-black"}`}>
          What I Have Achieved
        </h4>
        <h2 className={`text-3xl md:text-5xl font-bold mb-4 font-ovo ${darkMode ? "text-white" : "text-gray-800"}`}>
          My Certificates
        </h2>
        <p className={`max-w-2xl mx-auto font-ovo ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          I specialize in crafting customized digital solutions that elevate user experiences across web development, mobile applications, UI/UX design, and graphic design. These certificates reflect my dedication and expertise in delivering high-quality, innovative, and user-centric projects tailored to meet diverse client needs.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <CertificateCard key={cert.id} certificate={cert} />
        ))}
      </div>
    </section>
  );
}
