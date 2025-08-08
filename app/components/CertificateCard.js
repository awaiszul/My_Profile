"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaFilePdf } from "react-icons/fa";

export default function CertificateCard({ certificate }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [showDummy, setShowDummy] = useState(false);

  useEffect(() => {
    // Agar iframe 5 second mein load nahi hota toh dummy show kar do
    const timer = setTimeout(() => {
      if (!iframeLoaded) setShowDummy(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [iframeLoaded]);

  return (
    <div className="border-white rounded-md p-4 shadow-lg hover:shadow-lg transition duration-300 bg-white dark:bg-gray-800 text-black dark:text-white">
      {/* PDF Preview */}
      <div
        className="mb-4 w-full h-48 border rounded overflow-hidden relative flex items-center justify-center bg-gray-100 dark:bg-gray-700"
        style={{ overflow: "hidden" }}
      >
        {!showDummy ? (
          <iframe
            src={certificate.pdfUrl}
            title={`${certificate.title} Preview`}
            className="absolute top-0 left-0"
            style={{
              width: "110%",
              height: "110%",
              border: "none",
              pointerEvents: "none",
            }}
            sandbox="allow-same-origin allow-presentation"
            onLoad={() => setIframeLoaded(true)}
          />
        ) : (
          // Dummy fallback
          <FaFilePdf className="text-red-600 text-9xl" />
        )}
      </div>

      <h3 className="text-xl font-semibold mb-2">{certificate.title}</h3>
      <p className="text-sm mb-1">
        <strong>Issuer:</strong> {certificate.issuer}
      </p>
      <p className="text-sm mb-1">
        <strong>Platform:</strong> {certificate.platform}
      </p>
      <p className="text-sm mb-3">{certificate.description}</p>
      <Link
        href={certificate.pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-3 py-1 bg-red-600 text-white rounded hover:bg-orange-600 transition"
      >
        View Certificate
      </Link>
    </div>
  );
}
