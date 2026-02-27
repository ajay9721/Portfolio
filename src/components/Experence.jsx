import React from "react";

function Experience() {
  const skillCategories = [
    {
      title: "Manufacturing & Quality",
      skills: [
        "Process Improvement",
        "Quality Control",
        "Kaizen & 7S",
        "Defect Analysis",
        "Production Planning",
      ],
    },
    {
      title: "Electronics & Testing",
      skills: [
        "Camera Module Testing",
        "LTE Calibration",
        "Networking Devices Testing",
        "Basic Electronics",
      ],
    },
    {
      title: "Management & Operations",
      skills: [
        "Manpower Management",
        "Shift Handling",
        "Supplier Coordination",
        "KPI Monitoring",
      ],
    },
    {
      title: "Software & Tools",
      skills: ["MES", "SAP", "MS Excel", "MS Office"],
    },
  ];

  return (
    <section
      id="Experience"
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        <h1 className="text-4xl font-bold mb-10 text-center">
          Professional{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 
          bg-clip-text text-transparent">
            Skills
          </span>
        </h1>

        <p className="text-center text-gray-400 mb-16">
          Core skills and expertise in manufacturing, quality and electronics
        </p>

        <div className="space-y-14">
          {skillCategories.map((category, index) => (
            <div key={index}>

              <h2 className="text-2xl font-bold mb-6 text-purple-300">
                {category.title}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center 
                    bg-white/10 backdrop-blur-md 
                    border border-white/10 rounded-xl p-5
                    hover:bg-white/20 hover:-translate-y-1 
                    transition duration-300 shadow-lg
                    text-center font-medium"
                  >
                    {skill}
                  </div>
                ))}

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;