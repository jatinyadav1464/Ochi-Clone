<<<<<<< HEAD
import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

function About() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed='-.3' className='w-full py-10 sm:py-16 md:py-20 bg-[#cdea68] rounded-tl-3xl rounded-tr-3xl rounded-bl-3xl rounded-br-3xl'>
      {/* Paragraph Section */}
      <div className='px-5 sm:px-10 md:px-16 lg:px-20 xl:px-24 pb-10 sm:pb-14 md:pb-20 border-b border-zinc-400'>
        <p className='text-[5vw] xs:text-[4.5vw] sm:text-[3.5vw] md:text-[2.8vw] lg:text-[2.2vw] xl:text-[3.8vw] leading-[1.2] text-black'>
          Ochi is a strategic presentation agency for forward-thinking businesses that need to 
          <span className='underline'> raise funds, sell products, explain complex ideas</span>, and 
          <span className='underline'> hire great people.</span>
        </p>
      </div>

      {/* Content Section */}
      <div className='flex flex-col md:flex-row px-5 sm:px-10 md:px-16 lg:px-20 xl:px-24'>
        {/* Left Column - Text and Button */}
        <div className='w-full md:w-[40%] pt-5 sm:pt-8 md:pt-8'>
          <h1 className='text-[5vw] xs:text-[4.5vw] sm:text-[3.5vw] md:text-[2.8vw] lg:text-[2.2vw] xl:text-[2vw] leading-tigh text-black font-semibold'>
            Our approach:
          </h1>
          <button className='flex items-center mt-4 sm:mt-6 md:mt-8 text-[3vw] xs:text-[2.5vw] sm:text-[2vw] md:text-[1.5vw] lg:text-[1.1vw] xl:text-[0.9vw] 
                           border rounded-full border-zinc-900 w-fit px-4 sm:px-5 py-2 sm:py-3 bg-zinc-900 text-white hover:bg-[#cdea68] hover:text-zinc-900 transition-colors duration-300'>
            READ MORE
            <span className='ml-2 sm:ml-3 text-[3.5vw] xs:text-[3vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] xl:text-[1.2vw]'>
              <MdOutlineArrowOutward />
            </span>
          </button>
        </div>

        {/* Right Column - Image */}
        <div className='w-full md:w-[60%] mt-8 md:mt-8 md:pl-8 lg:pl-12 xl:pl-16'>
          <div className='w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden rounded-md'>
            <img 
              src="src/components/Homepage-Photo-1326x939.jpg" 
              alt="approach img" 
              className='w-full h-full object-cover'
            />
          </div>
        </div>
      </div>
    </div>
  );
}

=======
import React from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";

function About() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed='-.3' className='w-full py-10 sm:py-16 md:py-20 bg-[#cdea68] rounded-tl-3xl rounded-tr-3xl rounded-bl-3xl rounded-br-3xl'>
      {/* Paragraph Section */}
      <div className='px-5 sm:px-10 md:px-16 lg:px-20 xl:px-24 pb-10 sm:pb-14 md:pb-20 border-b border-zinc-400'>
        <p className='text-[5vw] xs:text-[4.5vw] sm:text-[3.5vw] md:text-[2.8vw] lg:text-[2.2vw] xl:text-[3.8vw] leading-[1.2] text-black'>
          Ochi is a strategic presentation agency for forward-thinking businesses that need to 
          <span className='underline'> raise funds, sell products, explain complex ideas</span>, and 
          <span className='underline'> hire great people.</span>
        </p>
      </div>

      {/* Content Section */}
      <div className='flex flex-col md:flex-row px-5 sm:px-10 md:px-16 lg:px-20 xl:px-24'>
        {/* Left Column - Text and Button */}
        <div className='w-full md:w-[40%] pt-5 sm:pt-8 md:pt-8'>
          <h1 className='text-[5vw] xs:text-[4.5vw] sm:text-[3.5vw] md:text-[2.8vw] lg:text-[2.2vw] xl:text-[2vw] leading-tigh text-black font-semibold'>
            Our approach:
          </h1>
          <button className='flex items-center mt-4 sm:mt-6 md:mt-8 text-[3vw] xs:text-[2.5vw] sm:text-[2vw] md:text-[1.5vw] lg:text-[1.1vw] xl:text-[0.9vw] 
                           border rounded-full border-zinc-900 w-fit px-4 sm:px-5 py-2 sm:py-3 bg-zinc-900 text-white hover:bg-[#cdea68] hover:text-zinc-900 transition-colors duration-300'>
            READ MORE
            <span className='ml-2 sm:ml-3 text-[3.5vw] xs:text-[3vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] xl:text-[1.2vw]'>
              <MdOutlineArrowOutward />
            </span>
          </button>
        </div>

        {/* Right Column - Image */}
        <div className='w-full md:w-[60%] mt-8 md:mt-8 md:pl-8 lg:pl-12 xl:pl-16'>
          <div className='w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden rounded-md'>
            <img 
              src="src/components/Homepage-Photo-1326x939.jpg" 
              alt="approach img" 
              className='w-full h-full object-cover'
            />
          </div>
        </div>
      </div>
    </div>
  );
}

>>>>>>> bc8e927c21081152e142beb2c6d8ec746cbd3bcb
export default About;