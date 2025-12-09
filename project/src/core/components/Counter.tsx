import React, { useState, useEffect, useRef } from 'react'
import { ParallaxProvider, Parallax } from 'react-scroll-parallax'
import CountUp from 'react-countup'
import { TbHomeSpark } from "react-icons/tb"
import { LiaDonateSolid } from "react-icons/lia"
import { GrAchievement } from "react-icons/gr"
import { PiPlantThin } from "react-icons/pi"

type counter={
    counter1: string;
    counter2:string;
    counter3: string;
    counter4: string;
}

export default function Counter() {
  const [hasAnimated, setHasAnimated] = useState(false) 
  const [startCounting, setStartCounting] = useState(false)
  const counterRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (hasAnimated) return

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && !hasAnimated) {
        setStartCounting(true)
        setHasAnimated(true)
        observer.disconnect()
      }
    })

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [hasAnimated])

const counters=[
  {counter1:"المتطوعون"},
  {counter2:"المستفيدون"},
  {counter3:"الإنجازات"},
  {counter4:"المتبرعون"},
]

  return (
    <ParallaxProvider>
      <div ref={counterRef} className="h-[400px] relative w-full overflow-hidden">
        <Parallax speed={-50}>
          <img
            src="/facts.jpg"
            alt="About Momken Foundation"
            className="w-full h-full"
          />
        </Parallax>
        
        <div className='inset-0 bg-black/50 absolute top-0 left-0 w-full h-full flex justify-center items-center text-white'>
          <div className='grid grid-cols-1 md:grid-cols-4 w-[90%] px-5 gap-8'>
            
            {/* المتطوعون */}
            <div className='flex justify-between mx-auto items-center'>
              <div className='me-6 mb-5 w-22 h-20 flex justify-center items-center'>
                <PiPlantThin className='text-[#FDBE33] text-6xl font-medium w-full' />
              </div>
              <div className='mx-auto'>
                <h2 className='text-5xl font-bold after:content-["+"] after:ml-1 after:-right-7 after:-top-5 after:absolute relative'>
                  {startCounting ? (
                    <CountUp end={40} duration={2} />
                  ) : hasAnimated ? (
                    '40' 
                  ) : (
                    '0'
                  )}
                </h2>
                <p className='text-2xl mt-2 font-semibold'>{counters[0].counter1}</p>
              </div>
            </div>

            {/* المستفيدون */}
            <div className='flex justify-center items-center mx-auto'>
              <div className='me-6 mb-5 w-22 h-20 flex justify-center items-center'>
                <TbHomeSpark className='text-[#FDBE33] text-6xl font-medium w-full' />
              </div>
              <div className='mx-auto'>
                <h2 className='text-5xl font-bold after:content-["+"] after:ml-1 after:-right-7 after:-top-5 after:absolute relative'>
                  {startCounting ? (
                    <CountUp end={500} duration={2} />
                  ) : hasAnimated ? (
                    '500'
                  ) : (
                    '0'
                  )}
                </h2>
                <p className='text-2xl mt-2 font-semibold'>{counters[1].counter2}</p>
              </div>
            </div>

            {/* الإنجازات */}
            <div className='flex justify-center items-center mx-auto'>
              <div className='me-6 mb-5 w-27 h-20 flex justify-center items-center'>
                <GrAchievement className='text-[#FDBE33] text-6xl font-medium w-full' />
              </div>
              <div className='mx-auto'>
                <h2 className='text-5xl font-bold after:content-["+"] after:ml-1 after:-right-7 after:-top-5 after:absolute relative'>
                  {startCounting ? (
                    <CountUp end={600} duration={2} />
                  ) : hasAnimated ? (
                    '600'
                  ) : (
                    '0'
                  )}
                </h2>
                <p className='text-2xl mt-2 font-semibold'>{counters[2].counter3}</p>
              </div>
            </div>

            {/* المتبرعون */}
            <div className='flex justify-center items-center mx-auto'>
              <div className='me-6 mb-5 w-27 h-20 flex justify-center items-center'>
                <LiaDonateSolid className='text-[#FDBE33] text-6xl font-medium w-full' />
              </div>
              <div className='mx-auto'>
                <h2 className='text-5xl font-bold after:content-["+"] after:ml-1 after:-right-7 after:-top-5 after:absolute relative'>
                  {startCounting ? (
                    <CountUp end={60} duration={2} />
                  ) : hasAnimated ? (
                    '60'
                  ) : (
                    '0'
                  )}
                </h2>
                <p className='text-2xl mt-2 font-semibold'>{counters[3].counter4}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </ParallaxProvider>
  )
}