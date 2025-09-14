import React, { useEffect, useState } from "react";

function Eyes() {
  const [rotate, setRotate] = useState(0);
  const [isPointerActive, setIsPointerActive] = useState(true); // eyes follow pointer on md+

  // Detect pointer-active screens (md and up)
  useEffect(() => {
    const handleResize = () => setIsPointerActive(window.innerWidth >= 640); // >=640px = md and up
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track mouse movement only if pointer is active
  useEffect(() => {
    if (!isPointerActive) return;
    const handleMouseMove = (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const deltaX = mouseX - window.innerWidth / 2;
      const deltaY = mouseY - window.innerHeight / 2;
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isPointerActive]);

  return (
    <div className="eyes w-full h-screen overflow-hidden mt-0">
      <div
        data-scroll
        data-scroll-speed="-.7"
        className='relative w-full h-full bg-cover bg-center bg-[url("src/components/Top-Viewbbcbv-1-1440x921.webp")]'
      >
        <div className="absolute flex gap-4 sm:gap-8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className={`flex items-center justify-center 
                ${isPointerActive ? "w-[15vw] h-[15vw]" : "w-[30vw] h-[30vw]"} 
                bg-zinc-100 rounded-full`}
            >
              <div
                className={`relative 
                  ${isPointerActive ? "w-2/3 h-2/3" : "w-3/4 h-3/4"} 
                  rounded-full bg-zinc-900`}
              >
                <div
                  style={{
                    transform: `translate(-50%, -50%) rotate(${
                      isPointerActive ? rotate : 0
                    }deg)`,
                  }}
                  className={`line absolute top-1/2 left-1/2 
                    ${isPointerActive ? "w-full h-10" : "w-full h-12"}`}
                >
                  <div
                    className={`rounded-full bg-zinc-100 
                      ${isPointerActive ? "w-10 h-10" : "w-12 h-12"}`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Eyes;
