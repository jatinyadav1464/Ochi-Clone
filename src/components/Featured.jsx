<<<<<<< HEAD
import React from 'react'

function Featured() {
  return (
    <div className='w-full py-10 sm:py-16 md:py-20 bg-black border-t border-zinc-800 rounded-t-3xl'>
      {/* Title Section */}
      <div className='px-5 sm:px-10 md:px-15 lg:px-20'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-5 sm:mb-8 md:mb-10'>Featured projects</h1>
        <div className='border-b border-zinc-600 w-full'></div>
      </div>
      
      {/* Projects Grid */}
      <div className='px-5 sm:px-10 md:px-15 lg:px-20 mt-8 sm:mt-12 md:mt-16'>
        <div className='flex flex-col lg:flex-row gap-5 sm:gap-8 md:gap-10'>
          {/* Project 1 - Salience Labs */}
          <div className='relative w-full lg:w-1/2 h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh]'>
            <h1 className='absolute left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] 
                          text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 
                          font-semibold leading-none tracking-tighter text-cyan-300'>
              SALIENCE LABS
            </h1>
            <div className='w-full h-full rounded-xl overflow-hidden'>
              <img 
                src="src/components/Salience_Website_cover-1326x1101.png" 
                alt="Salience Labs Project" 
                className='w-full h-full object-cover'
              />
            </div>
          </div>

          {/* Project 2 - SOMA */}
          <div className='relative w-full lg:w-1/2 h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh]'>
            <h1 className='absolute right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] 
                          text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 
                          font-semibold leading-none tracking-tighter text-cyan-300'>
              {"SOMA".split('').map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </h1>
            <div className='w-full h-full rounded-xl overflow-hidden'>
              <img 
                src="src/components/Soma_Website_0-1.png" 
                alt="SOMA Project" 
                className='w-full h-full object-cover'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

=======
import React from 'react'

function Featured() {
  return (
    <div className='w-full py-10 sm:py-16 md:py-20 bg-black border-t border-zinc-800 rounded-t-3xl'>
      {/* Title Section */}
      <div className='px-5 sm:px-10 md:px-15 lg:px-20'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-5 sm:mb-8 md:mb-10'>Featured projects</h1>
        <div className='border-b border-zinc-600 w-full'></div>
      </div>
      
      {/* Projects Grid */}
      <div className='px-5 sm:px-10 md:px-15 lg:px-20 mt-8 sm:mt-12 md:mt-16'>
        <div className='flex flex-col lg:flex-row gap-5 sm:gap-8 md:gap-10'>
          {/* Project 1 - Salience Labs */}
          <div className='relative w-full lg:w-1/2 h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh]'>
            <h1 className='absolute left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] 
                          text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 
                          font-semibold leading-none tracking-tighter text-cyan-300'>
              SALIENCE LABS
            </h1>
            <div className='w-full h-full rounded-xl overflow-hidden'>
              <img 
                src="src/components/Salience_Website_cover-1326x1101.png" 
                alt="Salience Labs Project" 
                className='w-full h-full object-cover'
              />
            </div>
          </div>

          {/* Project 2 - SOMA */}
          <div className='relative w-full lg:w-1/2 h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh]'>
            <h1 className='absolute right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] 
                          text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 
                          font-semibold leading-none tracking-tighter text-cyan-300'>
              {"SOMA".split('').map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </h1>
            <div className='w-full h-full rounded-xl overflow-hidden'>
              <img 
                src="src/components/Soma_Website_0-1.png" 
                alt="SOMA Project" 
                className='w-full h-full object-cover'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

>>>>>>> bc8e927c21081152e142beb2c6d8ec746cbd3bcb
export default Featured