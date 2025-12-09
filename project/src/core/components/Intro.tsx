import React from 'react'
import { Parallax, ParallaxProvider } from 'react-scroll-parallax'
import { Link } from 'react-router'

type header ={
  title:string
  linkTo:string
}
export default function Intro({title ,linkTo} :header) {
  return (
    <>
        <ParallaxProvider>
      <div className="h-[80vh] relative w-full overflow-hidden">
        <Parallax speed={-50}>
          <img
            src="/Momken-img-home.jpg"
            alt="About Momken Foundation"
            className="w-full h-full"
          />
        </Parallax>
        
        <div className='inset-0 bg-black/50 absolute top-0 left-0  h-full flex items-center text-white'>
       <div className='flex-col md:flex-row justify-center items-center w-[80%] mx-auto relative'>
          <h2 className='font-bold text-[#fdbe33] text-[63px]  absolute mx-auto top-1/3'>{title} </h2>
         <div className='flex flex-col mt-5 text-center justify-center items-center mx-auto'>
             <div className=" text-center  mt-36 bg-[#FDBE33] w-0.5 h-28 mx-auto rotate-90 "> </div>
            <div className='mb-5 -mt-7 flex gap-4  '>
           <Link to="/" className='font-medium text-[22px] hover:text-[#fdbe33] hover:transition-all duration-300 ease-in-out'>الرئيسية</Link>
            <p className='mt-1 text-[#777777]'>|</p>
           <Link to={linkTo} className='font-medium text-[22px] hover:text-[#fdbe33] hover:transition-all duration-300 ease-in-out'>{title} </Link>     
            </div>
         </div>
       </div>
        </div>
      </div>
    </ParallaxProvider>
    </>
  )
}
