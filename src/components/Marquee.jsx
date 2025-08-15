import { motion } from 'framer-motion'
import React from 'react'
function Marquee() {
  motion
  return (
    <div data-scroll data-scroll-section data-scroll-speed='.4' className='w-full py-10 bg-[#004d43] rounded-tl-3xl rounded-tr-3xl'>
      <div className='text border-t-[1px] border-b-[1px] border-zinc-400 flex whitespace-nowrap overflow-hidden pr-10'>
        <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease:"linear", repeat:Infinity, duration:10}} className='text-[20vw] leading-none font-extrabold -mt-[2vw]'>WE ARE OCHI</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease:"linear", repeat:Infinity, duration:10}} className='text-[20vw] leading-none font-extrabold -mt-[2vw]'>WE ARE OCHI</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease:"linear", repeat:Infinity, duration:10}} className='text-[20vw] leading-none font-extrabold -mt-[2vw]'>WE ARE OCHI</motion.h1>

      </div>
    </div>
  )
}

export default Marquee