import React from "react";

function Projects() {
  const projectItems = [
    {
      name: "Production Line Setup for CCM",
      description:
        "Established new manufacturing lines for camera module assembly with layout planning and defect control.",
    },
    {
      name: "Process Improvement Initiative",
      description:
        "Implemented Kaizen techniques to improve productivity and reduce defect rate.",
    },
    {
      name: "New Product Launch Support",
      description:
        "Coordinated teams during new product introduction and mass production transition.",
    },
    {
      name: "Quality Risk Analysis",
      description:
        "Identified quality risk points and executed improvement plans.",
    },
  ];

  return (
    <section
      id="Projects"
      className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-[#020617] via-[#030014] to-[#050022] 
      text-white py-20"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        <h1 className="text-4xl font-bold mb-10 text-center">
          Key{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 
          bg-clip-text text-transparent">
            Projects
          </span>
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectItems.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md 
              border border-white/10 rounded-xl p-6 
              hover:bg-white/20 hover:-translate-y-2 
              transition duration-300 shadow-lg"
            >
              <h2 className="text-xl font-bold text-purple-300">
                {item.name}
              </h2>

              <p className="text-gray-300 text-sm mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;