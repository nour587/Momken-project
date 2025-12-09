import React from 'react'
import { Mail, Phone } from 'lucide-react'
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { MdWhatsapp } from 'react-icons/md';

export default function Navbar() {
  return (
    <>
<nav className= "border-b -mt-4 border-white/30  dark:bg-gray-900 z-50 top-0 left-0 right-0 fixed w-full">
  <div className=" flex flex-wrap items-center justify-between  w-[90%] ms-5">
    <div justify-content="center" className="flex  md:w-auto -mb-4 gap-6  right-0">
      <a href="#" className="flex items-center justify-between p-2 gap-3 border-white/30 border-l h-full">
        <Phone className="mr-3 h-6 w-6 text-amber-400 "></Phone>
        <span className="self-center text-l font-semibold whitespace-nowrap text-white">01555256016 | 0020237495982</span>
    </a>
    <a href="#" className="flex items-center justify-between gap-3 p-2 ml-auto  border-white/30 border-l h-full">
      <Mail className="mr-3 h-6 w-6 text-amber-400 " />
      <span className='text-white text-l font-semibold whitespace-nowrap '>info@momkenpwd.org</span>
    </a>
    </div>
    <div className='flex mt-4 text-xl gap-1 text-[#777777]'>
                     <div className='border-s border-white/30 p-3'>
                       <FaFacebookF className='text-[#FDBE33] text-[18px]' />
                     </div>
                     <div className='border-s border-white/30 p-2'>
                       <MdWhatsapp className='text-[#FDBE33] text-[22px]' />
                     </div>
                   </div>
  </div>

</nav>




    </>
  )
}
