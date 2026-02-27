import React from "react";
import profile from "../../public/logo.jpg";
import { ReactTyped } from "react-typed";
import { FaLinkedin } from "react-icons/fa";

const Home = () => {
  return (
    <section
      id="Home"
      className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#030014] to-[#050022] 
      text-white py-20"
    >
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] 
        bg-purple-500/20 blur-[120px] top-1/2 left-1/3 
        -translate-x-1/2 -translate-y-1/2"></div>

      {/* Grid */}
      <div className="absolute inset-0 
        bg-[linear-gradient(#a855f71a_1px,transparent_1px),
        linear-gradient(90deg,#a855f71a_1px,transparent_1px)] 
        bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">

        {/* LEFT */}
        <div className="md:w-1/2 space-y-6">

          <h3 className="text-xl font-bold bg-gradient-to-r 
            from-purple-400 via-blue-400 to-cyan-400 
            bg-clip-text text-transparent">
            Welcome To My Portfolio
          </h3>

          <h1 className="text-4xl md:text-5xl font-bold">
            Hi, I'm Ajay Maurya 👋
          </h1>

          <div className="min-h-[52px] flex items-center">
            <span className="text-2xl md:text-3xl font-semibold 
              bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 
              bg-clip-text text-transparent">

              <ReactTyped
                strings={[
                  "MFG Leader / Shift Incharge ⚙️",
                  "Electronics & ECE Engineer 📡",
                  "Quality & Process Specialist 📊",
                  "4+ Years Manufacturing Experience 🏭",
                ]}
                typeSpeed={60}
                backSpeed={50}
                loop
              />
            </span>
          </div>

          <p className="text-gray-300 leading-relaxed">
            Experienced manufacturing professional with 4+ years in 
            electronics production, quality control, and process improvement. 
            Currently working at Sensetek Optical Pvt. Ltd., managing 
            production lines, defect analysis, manpower planning, and 
            continuous improvement initiatives.
          </p>

          {/* LinkedIn */}
          <div>
            <h4 className="mb-3 text-gray-300">Connect with me</h4>

            <a
              href="https://www.linkedin.com/in/ajay-maurya-7b00511ba"
              target="_blank"
              rel="noreferrer"
              className="text-4xl hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>
          </div>

          {/* Key Skills */}
          <div>
            <h4 className="mb-4 text-lg text-gray-300">💎 Key Skills</h4>

            <div className="flex flex-wrap gap-3">
              {[
                "Process Improvement",
                "Quality Control",
                "Camera Module Testing",
                "LTE Calibration",
                "Manufacturing Planning",
                "MES & SAP",
                "Manpower Management",
                "Kaizen & 7S",
                "Troubleshooting",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm 
                  bg-purple-500/20 border border-purple-400/30 
                  hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={profile}
            alt="profile"
            className="w-72 h-72 md:w-[420px] md:h-[420px] 
            rounded-full object-cover border-4 border-white/20 
            shadow-[0_0_60px_rgba(168,85,247,0.5)]"
          />
        </div>

      </div>
    </section>
  );
};

export default Home;