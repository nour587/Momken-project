import React from 'react'


type Item = {
  title: string
  img?:string
  topic?:string
  
}

type AboutProps = {
  items: Item[] 
  head:string
  color:string
  subtitle? :string
}

export default function HomePartnership({head ,color ,items ,subtitle}:AboutProps) {



  return (
    <>
       <div className="flex flex-col items-center justify-center w-[80%] mx-auto mb-7">
      <h1 className="text-[44px] font-medium mb-2 mt-20" style={{ color: color }}>{head}</h1>
      {! items.some(item => item.img) &&(<p className="font-semibold text-lg text-[#777777] text-center mt-5">
       {subtitle}
      </p>) }
      {items.some(items => items.topic) && (<p className="font-semibold text-[16px] text-[#777777] text-center mt-5">
       {subtitle}
      </p>)}
      <div className="text-center grid gap-6 grid-cols-1  md:grid-cols-3 w-full mt-10 ">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 "
          >
            {item.img &&( <img src={item.img} className='w-16 h-12 mt-4'></img>)}
            <div className="flex flex-col items-start py-4">
              <div className=" flex  flex-col text-start relative border-s border-[rgba(0,0,0,0.1)] ">
                <div className="absolute -right-0.5 bg-[#FDBE33] top-[20%] w-1 h-10"></div>
                <h3 className={`font-bold text-[24px] text-[#4a4c70]  ps-4 ${item.img? "w-60" : "w-65"}`}>{item.title}</h3>
               {item.topic &&( <p className='text-[#777777] font-medium text-[16px] mt-2 ms-4'>{item.topic}</p>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}
