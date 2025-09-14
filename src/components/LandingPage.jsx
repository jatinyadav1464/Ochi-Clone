import { motion } from "framer-motion";
import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";

function LandingPage() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed="-.3"
      className="w-full h-screen bg-white pt-1 flex flex-col justify-between"
    >
      {/* ======= Text Section ======= */}
      <div className="textstructure flex flex-col justify-center flex-grow px-6 md:px-12 lg:px-20">
        {["WE CREATE", "EYE OPENING", "PRESENTATIONS"].map((item, index) => {
          return (
            <div key={index} className="masker mb-2 sm:mb-4">
              <div className="w-fit flex items-center">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8vw" }}
                    transition={{
                      ease: [0.34, 1.56, 0.64, 1],
                      duration: 1.5,
                    }}
                    className="hidden sm:block w-[8vw] h-[4.5vw] bg-[url('src/components/pexels-suzyhazelwood-1762973.jpg')] border-none rounded-md mr-2 relative bg-cover bg-center"
                  ></motion.div>
                )}
                <h1 className="flex text-4xl sm:text-5xl md:text-[6vw] leading-tight sm:leading-[6vw] tracking-tighter font-bold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      {/* ======= Footer Section ======= */}
      <div className="border-t border-zinc-700 flex flex-col md:flex-row justify-between items-center px-6 md:px-12 lg:px-20 py-5 gap-4 md:gap-0 mb-15">
        {/* Left Text */}
        <div className="flex flex-col sm:flex-row sm:gap-8 lg:gap-95 text-center md:text-left">
          {[
            "For Public and Private Companies",
            "From the first pitch to IPO",
          ].map((item, index) => {
            return (
              <div key={index} className="masker2">
                <h1 className="text-sm sm:text-md font-light tracking-tight leading-none">
                  {item}
                </h1>
              </div>
            );
          })}
        </div>

        {/* Right CTA */}
        <div className="start flex items-center gap-x-2 group">
          <div className="border border-zinc-600 rounded-full px-4 py-1 sm:px-6 sm:py-2 text-sm sm:text-md group-hover:bg-black group-hover:text-zinc-100 cursor-pointer font-light">
            START THE PROJECT
          </div>
          <div className="w-8 h-8 sm:w-9 sm:h-9 border border-zinc-600 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-zinc-100 cursor-pointer font-light text-lg">
            <MdOutlineArrowOutward />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
