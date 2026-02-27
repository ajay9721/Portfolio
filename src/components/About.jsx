import React from "react";

const About = () => {
  return (
    <section
      id="About"
      className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#030014] to-[#050022] 
      text-white py-20"
    >

      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] 
      bg-purple-500/20 blur-[120px] top-1/2 left-1/2 
      -translate-x-1/2 -translate-y-1/2"></div>

      {/* Grid */}
      <div className="absolute inset-0 
      bg-[linear-gradient(#a855f71a_1px,transparent_1px),
      linear-gradient(90deg,#a855f71a_1px,transparent_1px)] 
      bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-12 text-center">
          About{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 
          bg-clip-text text-transparent">
            Me
          </span>
        </h1>

        <p className="text-gray-300 text-center max-w-3xl mx-auto mb-16">
          Manufacturing professional with expertise in electronics production, 
          process optimization, and quality assurance. Skilled in leading teams, 
          managing production lines, and implementing continuous improvement 
          strategies in high-volume manufacturing environments.
        </p>

        {/* Education */}
        <div className="bg-white/10 p-6 rounded-xl mb-8 border border-white/10">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">
            🎓 Education
          </h2>

          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>
              B.Tech in Electronics & Communication Engineering — 
              GBTI Allahabad (2021–2024)
            </li>

            <li>
              Diploma in Electrical Engineering — 
              Ambalika Institute of Professional Studies (2018–2021)
            </li>
          </ul>
        </div>

        {/* Experience */}
        <div className="bg-white/10 p-6 rounded-xl border border-white/10">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">
            🧑‍💼 Professional Experience
          </h2>

          <ul className="list-disc pl-5 space-y-2 text-gray-300">

            <li>
              <b>MFG Leader / Shift Incharge — Sensetek Optical Pvt Ltd</b>  
              (Aug 2023 — Present)
            </li>

            <li>
              Assistant Engineer — VVDN Technologies  
              (2021 — 2023)
            </li>

            <li>Production line setup & process optimization</li>
            <li>Defect analysis & quality improvement</li>
            <li>Supplier coordination & KPI monitoring</li>
            <li>Training employees & safety management</li>
            <li>Production planning & manpower control</li>

          </ul>
        </div>

      </div>
    </section>
  );
};

export default About;