'use client';

import Link from 'next/link';
import { FaFacebookF, FaWhatsapp, FaLinkedinIn, FaInstagram, FaGithub } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

export default function Footer() {
  const { darkMode } = useTheme();
  return (
    <footer className={`w-full pt-12 px-6 text-sm transition-colors duration-300`}>
      {/* Top: Social Icons Centered */}
      <div className="flex justify-center mb-8">
        <div
          className={`flex items-center gap-5 transition-colors duration-300 ${
            darkMode ? 'text-white' : 'text-black'
          }`}
        >
          <Link
            href="https://www.facebook.com/share/1Axrf5JuyQ/"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:-translate-y-0.5 transition-transform duration-300"
          >
            <FaFacebookF size={20} />
          </Link>
          <Link
            href="https://wa.me/923174037058"
            aria-label="WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:-translate-y-0.5 transition-transform duration-300"
          >
            <FaWhatsapp size={20} />
          </Link>
          <Link
            href="https://www.linkedin.com/in/muhammad-awais-39314a2bb/"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:-translate-y-0.5 transition-transform duration-300"
          >
            <FaLinkedinIn size={20} />
          </Link>
          <Link
            href="https://github.com/awaiszul"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:-translate-y-0.5 transition-transform duration-300"
          >
            <FaInstagram size={20} />
          </Link>
          <Link
            href="https://github.com/awaiszul"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:-translate-y-0.5 transition-transform duration-300"
          >
            <FaGithub size={20} />
          </Link>
        </div>
      </div>

      {/* Bottom: Links Left + Copyright Right */}
      <div
        className={`flex flex-col sm:flex-row items-center justify-between pt-8 border-t transition-colors duration-300 ${
          darkMode ? 'border-gray-700' : 'border-gray-300'
        }`}
      >
        {/* Page Links (Left) */}
        <div className="flex flex-wrap gap-4 sm:gap-6 mb-4 sm:mb-0">
          {['Home', 'About', 'Services', 'Contact'].map((item, i) => (
            <Link
              key={i}
              href={`/#${item.toLowerCase()}`}
              className={`font-medium transition-all ${
                darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-black'
              }`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Copyright (Right) */}
        <p
          className={`text-center sm:text-right transition-colors duration-300 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          © 2025{' '}
          <Link href="/" className="underline hover:text-indigo-500">
            Muhammad Awais
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
