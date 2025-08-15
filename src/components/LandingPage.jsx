<<<<<<< HEAD
import { motion } from 'framer-motion';
import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

function LandingPage() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed=".1"
      className="w-full h-screen bg-zinc-900 pt-1"
    >
      {/* Text Section */}
      <div className="textstructure mt-35 px-6 sm:px-10 md:px-20">
        {["WE CREATE", "EYE OPENING", "PRESENTATIONS"].map((item, index) => (
          <div key={index} className="masker">
            <div className="w-fit flex items-center flex-wrap">
              
  {index === 1 && (
  <motion.div
    initial={{ width: 0 }}
    animate={{ width: 120 }} 
    transition={{
      ease: [0.34, 1.56, 0.64, 1],
      duration: 1.5
    }}
    className="bg-amber-200 border-none rounded-md mr-2 relative
               h-[18vw] sm:h-[10vw] md:h-[4.5vw] w-[28vw] sm:w-[10vw] md:w-[8vw]"
  ></motion.div>
)}




              <h1 className="flex text-[10vw] leading-[10vw] tracking-tighter font-bold md:text-[6vw] md:leading-[6vw]">
                {item}
              </h1>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Section */}
      <div className="border-t border-zinc-700 mt-37 flex flex-col md:flex-row justify-between items-start md:items-center px-6 sm:px-10 md:px-20 py-5 gap-4">
        {/* Texts */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 lg:gap-90">
          {[
            "For Public and Private Companies",
            "From the first pitch to IPO"
          ].map((item, index) => (
            <div key={index} className="masker2">
              <h1 className="text-sm sm:text-base md:text-md font-light tracking-tight leading-none">
                {item}
              </h1>
            </div>
          ))}
        </div>

        {/* Start Button */}
        <div className="start flex items-center gap-x-2 group">
          <div className="border border-zinc-600 rounded-full px-3 sm:px-4 py-1 group-hover:bg-white group-hover:text-zinc-900 cursor-pointer font-light text-sm sm:text-md md:text-md">
            START THE PROJECT
          </div>
          <div className="w-6 h-6 sm:w-7 sm:h-7 border border-zinc-600 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 cursor-pointer font-light text-md">
            <MdOutlineArrowOutward />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
=======
import { motion } from 'framer-motion';
import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

function LandingPage() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed=".1"
      className="w-full h-screen bg-zinc-900 pt-1"
    >
      {/* Text Section */}
      <div className="textstructure mt-35 px-6 sm:px-10 md:px-20">
        {["WE CREATE", "EYE OPENING", "PRESENTATIONS"].map((item, index) => (
          <div key={index} className="masker">
            <div className="w-fit flex items-center flex-wrap">
              
  {index === 1 && (
  <motion.div
    initial={{ width: 0 }}
    animate={{ width: 120 }} 
    transition={{
      ease: [0.34, 1.56, 0.64, 1],
      duration: 1.5
    }}
    className="bg-amber-200 border-none rounded-md mr-2 relative
               h-[18vw] sm:h-[10vw] md:h-[4.5vw] w-[28vw] sm:w-[10vw] md:w-[8vw]"
  ></motion.div>
)}




              <h1 className="flex text-[10vw] leading-[10vw] tracking-tighter font-bold md:text-[6vw] md:leading-[6vw]">
                {item}
              </h1>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Section */}
      <div className="border-t border-zinc-700 mt-37 flex flex-col md:flex-row justify-between items-start md:items-center px-6 sm:px-10 md:px-20 py-5 gap-4">
        {/* Texts */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 lg:gap-90">
          {[
            "For Public and Private Companies",
            "From the first pitch to IPO"
          ].map((item, index) => (
            <div key={index} className="masker2">
              <h1 className="text-sm sm:text-base md:text-md font-light tracking-tight leading-none">
                {item}
              </h1>
            </div>
          ))}
        </div>

        {/* Start Button */}
        <div className="start flex items-center gap-x-2 group">
          <div className="border border-zinc-600 rounded-full px-3 sm:px-4 py-1 group-hover:bg-white group-hover:text-zinc-900 cursor-pointer font-light text-sm sm:text-md md:text-md">
            START THE PROJECT
          </div>
          <div className="w-6 h-6 sm:w-7 sm:h-7 border border-zinc-600 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 cursor-pointer font-light text-md">
            <MdOutlineArrowOutward />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
>>>>>>> bc8e927c21081152e142beb2c6d8ec746cbd3bcb
