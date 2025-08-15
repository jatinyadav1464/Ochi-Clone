<<<<<<< HEAD
import React, { useEffect, useState, useCallback } from 'react';

function Eyes() {
    const [rotate, setRotate] = useState(0);

    const handleMouseMove = useCallback((e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const deltaX = mouseX - window.innerWidth / 2;
        const deltaY = mouseY - window.innerHeight / 2;
        
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        setRotate(angle - 180);
    }, []);

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [handleMouseMove]);

    return (
        <div data-scroll data-scroll-section data-scroll-speed='.3' className='eyes w-full h-screen overflow-hidden'>
            <div 
                data-scroll 
                data-scroll-speed='-.7' 
                className='relative w-full h-full bg-cover bg-center bg-[url("src/components/Top-Viewbbcbv-1-1440x921.webp")]'
            >
                <div className='absolute flex items-center justify-center gap-4 sm:gap-8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                    {/* Left Eye */}
                    <div className='flex items-center justify-center w-[30vw] h-[30vw] min-w-[100px] min-h-[100px] max-w-[200px] max-h-[200px] bg-zinc-100 rounded-full'>
                        <div className='relative w-2/3 h-2/3 rounded-full bg-zinc-900'>
                            <div 
                                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
                                className='line absolute top-1/2 left-1/2 w-full h-5 sm:h-8 md:h-10'
                            >
                                <div className='w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-zinc-100'></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Eye */}
                    <div className='flex items-center justify-center w-[30vw] h-[30vw] min-w-[100px] min-h-[100px] max-w-[200px] max-h-[200px] bg-zinc-100 rounded-full'>
                        <div className='relative w-2/3 h-2/3 rounded-full bg-zinc-900'>
                            <div 
                                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
                                className='line absolute top-1/2 left-1/2 w-full h-5 sm:h-8 md:h-10'
                            >
                                <div className='w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-zinc-100'></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

=======
import React, { useEffect, useState, useCallback } from 'react';

function Eyes() {
    const [rotate, setRotate] = useState(0);

    const handleMouseMove = useCallback((e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const deltaX = mouseX - window.innerWidth / 2;
        const deltaY = mouseY - window.innerHeight / 2;
        
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        setRotate(angle - 180);
    }, []);

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [handleMouseMove]);

    return (
        <div data-scroll data-scroll-section data-scroll-speed='.3' className='eyes w-full h-screen overflow-hidden'>
            <div 
                data-scroll 
                data-scroll-speed='-.7' 
                className='relative w-full h-full bg-cover bg-center bg-[url("src/components/Top-Viewbbcbv-1-1440x921.webp")]'
            >
                <div className='absolute flex items-center justify-center gap-4 sm:gap-8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                    {/* Left Eye */}
                    <div className='flex items-center justify-center w-[30vw] h-[30vw] min-w-[100px] min-h-[100px] max-w-[200px] max-h-[200px] bg-zinc-100 rounded-full'>
                        <div className='relative w-2/3 h-2/3 rounded-full bg-zinc-900'>
                            <div 
                                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
                                className='line absolute top-1/2 left-1/2 w-full h-5 sm:h-8 md:h-10'
                            >
                                <div className='w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-zinc-100'></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Eye */}
                    <div className='flex items-center justify-center w-[30vw] h-[30vw] min-w-[100px] min-h-[100px] max-w-[200px] max-h-[200px] bg-zinc-100 rounded-full'>
                        <div className='relative w-2/3 h-2/3 rounded-full bg-zinc-900'>
                            <div 
                                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
                                className='line absolute top-1/2 left-1/2 w-full h-5 sm:h-8 md:h-10'
                            >
                                <div className='w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-zinc-100'></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

>>>>>>> bc8e927c21081152e142beb2c6d8ec746cbd3bcb
export default Eyes;