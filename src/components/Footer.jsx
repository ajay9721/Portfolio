import React from "react";
import { FaEnvelope, FaLinkedin, FaPhone } from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="relative overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#030014] to-[#050022] 
      text-white py-10"
    >

      {/* Glow */}
      <div className="absolute w-[400px] h-[400px] 
      bg-purple-500/20 blur-[120px] top-1/2 left-1/2 
      -translate-x-1/2 -translate-y-1/2"></div>

      {/* Grid */}
      <div className="absolute inset-0 
      bg-[linear-gradient(#a855f71a_1px,transparent_1px),
      linear-gradient(90deg,#a855f71a_1px,transparent_1px)] 
      bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center text-center">

        {/* Name */}
        <h2 className="text-xl font-semibold text-purple-300">
          Ajay Maurya
        </h2>

        {/* Role */}
        <p className="text-gray-400 text-sm mt-1">
          MFG Leader / Shift Incharge — Electronics Manufacturing
        </p>

        {/* Social / Contact Icons */}
        <div className="flex gap-6 text-xl mt-5 text-gray-300">

          {/* Email */}
          <a
            href="mailto:ajaymaurya110806@gmail.com"
            aria-label="Email"
            className="hover:text-purple-400 hover:scale-110 transition"
          >
            <FaEnvelope />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/ajay-maurya-7b00511ba"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-400 hover:scale-110 transition"
          >
            <FaLinkedin />
          </a>

          {/* Phone */}
          <a
            href="tel:9807024504"
            aria-label="Phone"
            className="hover:text-green-400 hover:scale-110 transition"
          >
            <FaPhone />
          </a>

        </div>

        {/* Divider */}
        <div className="w-full max-w-md h-px bg-white/10 my-6"></div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Ajay Maurya. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;