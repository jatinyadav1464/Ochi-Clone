import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";

function About() {
  return (
    <div
      data-scroll
      data-scroll-speed=".2"
      className="w-full py-16 sm:py-20 bg-[#cdea68] rounded-3xl overflow-hidden"
    >
      {/* ===== Paragraph Section ===== */}
      <div className="para text-black px-6 sm:px-12 lg:px-20 text-xl sm:text-2xl md:text-[2vw] lg:text-[3.5vw] border-b border-zinc-400 sm:leading-normal md:leading-[2.5vw] lg:leading-[3.5vw]">
        <p className="mb-10 sm:mb-16">
          Ochi is a strategic presentation agency for forward-thinking
          businesses that need to{" "}
          <span className="underline">raise funds, sell prod­ucts, ex­plain com­plex ideas</span>, and{" "}
          <span className="underline">hire great peo­ple.</span>
        </p>
      </div>

      {/* ===== Approach Section ===== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 px-6 sm:px-12 lg:px-20 mt-10">
        {/* Left Text */}
        <div className="w-full lg:w-2/5 flex flex-col gap-6">
          <h1 className="text-black text-2xl sm:text-3xl md:text-[2.5vw]">
            Our approach:
          </h1>
          <button className="flex items-center justify-center text-sm sm:text-base md:text-lg border rounded-full border-[#cdea68] w-fit gap-3 sm:gap-4 py-2 sm:py-3 px-5 sm:px-7 bg-zinc-900 text-white hover:bg-white hover:text-black transition-colors">
            READ MORE
            <span className="text-lg sm:text-xl md:text-2xl">
              <MdOutlineArrowOutward />
            </span>
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-3/5 flex justify-center">
          <img
            src="src/components/Homepage-Photo-1326x939.jpg"
            alt="approach img"
            className="w-full max-w-2xl lg:max-w-none lg:w-[90%] rounded-md"
          />
        </div>
      </div>
    </div>
  );
}

export default About;
