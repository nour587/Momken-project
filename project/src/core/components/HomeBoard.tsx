import React, { useEffect } from 'react'
import type { Item } from '../Modules/News.type'
import type { Boardprops } from '../Modules/News.type'

export default function HomeBoard({data ,head ,subtitle ,functions } :Boardprops) {

   
     
  return (
    <div className="flex flex-col items-center justify-center w-[80%] mx-auto pb-28">
      <h1 className="text-[44px] font-medium text-[#ff9800] mb-5 mt-20">{head}</h1>

      <div className="flex flex-col gap-6 w-full">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row items-center gap-6  pb-4 mt-2"> 
            <img
              src={item.img}
              alt={item.title}
              className="w-56 object-cover mb-auto pe-5 "
            />

            <div className="text-right flex flex-col gap-1 relative  border-s border-gray-400 ps-10 ">
                <div className="absolute -right-0.5 bg-[#FDBE33] top-[40%] w-1 h-12"></div>
              <h2 className="text-[25px] font-bold text-[#4a4c70] my-2">{item.title}</h2>
              {item.position && (<span className='text-[#ff9800] text-lg '>{subtitle}</span>)}
              <p className="text-[#777777] font-medium text-[18px]">{item.position}</p>
              {item.position &&(<span className="text-[#ff9800] font-medium text-lg mt-3">{functions}</span>)}
              {item.role &&(<p className="text-[#777777] text-[18px] font-medium leading-6 text-justify">{item.role}</p>)}
              {item.role2 &&(<p className="text-[#777777] text-[18px] font-medium leading-6 text-justify">{item.role2}</p>)}
              
              {item.cv && (
                <a className=" px-4 py-2  text-[#ff9800] cursor-pointer ">
                  {item.cv}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


