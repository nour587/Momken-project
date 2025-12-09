import React, { useEffect, useState } from 'react'
import { IoIosArrowUp } from "react-icons/io";

export default function DownButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 150) setVisible(true)
      else setVisible(false)
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const smoothScrollToTop = () => {
    const scrollStep = -window.scrollY / 40
    const interval = setInterval(() => {
      if (window.scrollY !== 0) {
        window.scrollBy(0, scrollStep)
      } else {
        clearInterval(interval)
      }
    }, 10) 
  }

  return (
    <>
      {visible && (
        <button
          onClick={smoothScrollToTop}
          className="bg-[#FDBE33] p-3 hover:bg-[#343a40] group fixed bottom-6 right-6  shadow-lg transition-all duration-300 ease-in-out z-50"
        >
          <IoIosArrowUp className="text-2xl text-gray-700 group-hover:text-[#FDBE33]" />
        </button>
      )}
    </>
  )
}
