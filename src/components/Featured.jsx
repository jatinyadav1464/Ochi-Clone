import { motion } from "framer-motion";
import React, { useState } from "react";

function Featured() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      name: "SALIENCE LABS",
      img: "src/components/Salience_Website_cover-1326x1101.png",
    },
    {
      name: "SOMA",
      img: "src/components/Soma_Website_0-1.png",
    },
  ];

  return (
    <div className="w-full py-20 bg-white border-none rounded-3xl overflow-hidden">
      <div className="px-6 sm:px-12 lg:px-20">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-4">
          Featured projects
        </h1>
        <div className="border-b border-zinc-600 mb-10"></div>

        <div className="relative flex flex-col md:flex-row gap-10">
          {/* Text overlay between images on desktop */}
          {hoveredCard !== null && (
            <h1
              className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none
                text-5xl lg:text-8xl font-bold text-cyan-300 tracking-tighter flex-wrap justify-center"
            >
              {projects[hoveredCard].name.split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "100%" }}
                  transition={{ ease: [0, 0.55, 0.45, 1], delay: i * 0.06 }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          )}

          {/* Cards */}
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative w-full md:w-1/2 h-[60vh] md:h-[75vh] rounded-xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <img
                src={project.img}
                alt={project.name}
                className="w-full h-full object-cover rounded-xl"
              />

              {/* Text on top of each image for small screens (always visible) */}
              <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                text-4xl sm:text-5xl md:hidden font-semibold text-cyan-300 tracking-tighter flex flex-wrap justify-center"
              >
                {project.name.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ ease: [0, 0.55, 0.45, 1], delay: i * 0.06 }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Featured;
