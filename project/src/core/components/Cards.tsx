import React from "react";
import { Link } from "react-router";
import type {AboutProps} from '../Modules/Home.type'

export default function About({
  ToLink,
  title,
  items,
  desc,
  subtitle,
  subtitle2,
  subtitle3,
  subtitle4,
  color,
  desc2,
  detail,
}: AboutProps) {
  const showButton =
    !subtitle2 &&
    !subtitle3 &&
    !subtitle4 &&
    !items.some((item) => item.detail || item.desc2);

  return (
    <div
      dir="rtl"
      className="flex flex-col items-center justify-center mt-20 w-[85%] mx-auto"
    >
      <h1
        className="text-3xl md:text-4xl font-medium mb-10"
        style={{ color: color }}
      >
        {title}
      </h1>

      {desc && (
        <p className="font-semibold text-lg text-[#777777] -mt-4">{desc}</p>
      )}
      {subtitle2 && (
        <p className="font-semibold text-lg text-[#777777]">{subtitle2}</p>
      )}
      {subtitle3 && (
        <p className="font-semibold text-lg text-[#777777]">{subtitle3}</p>
      )}
      {subtitle4 && (
        <p className="font-semibold text-lg text-[#777777] mb-5">
          {subtitle4}
        </p>
      )}

      {!subtitle2 && (
        <span className="text-[#fdbe33] font-semibold text-[22px] my-7">
          {subtitle}
        </span>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full md:w-[90%] text-right">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start justify-start gap-4"
          >
           <div className="flex flex-col mb-4">
            <div className="flex">
             <div className="shrink-0">
              <img
                src={item.icon}
                alt={item.title}
                className={`${
                  item.detail ? "w-20 h-20 " : "w-14 h-14 me-4 mt-2"
                } object-contain`}
              />
            </div>

            <div className={`relative ${ item.detail ? "" :" md:border-r md:border-gray-300"} pr-3 md:pr-4`}>
             { !item.detail && ( <div className="hidden md:block absolute -right-0.5 top-[40%] w-1 h-8 bg-[#FDBE33]" />)}
              <h3 className="font-bold text-lg md:text-xl text-[#4a4c70]">
                {item.title}
              </h3>

              {item.topic && (
                <p className="font-medium text-[#777777] text-[15px] mt-1">
                  {item.topic}
                </p>
              )}

              {item.desc2 && (
                <p className="font-medium text-[#777777] text-[15px] italic mt-1 border-b border-b-gray-300 pb-2">
                  {item.desc2}
                </p>
              )}

            </div>
           </div>
            {item.detail && (
                <p className="font-medium text-[#777777] text-[15px] mt-2 leading-6 mb-7 ">
                  {item.detail}
                </p>
              )}
           </div>
          </div>
        ))}
        
             
      </div>

      {showButton && (
        <div className="flex justify-end mt-10 w-full md:w-[90%] md:mb-14 md:mt-14 mb-5">
          <button className="relative border-2 border-[#FDBE33] text-[#777777] py-2 px-5 font-medium cursor-pointer overflow-hidden group">
            <Link
              to={ToLink}
              className="relative z-10 group-hover:text-black transition-colors duration-300 ease-in-out"
            >
              اضغط لمشاهدة المزيد
            </Link>
            <span className="absolute inset-0 bg-yellow-500 scale-0 group-hover:scale-105 transition-transform duration-700 ease-in-out origin-top-right"></span>
          </button>
        </div>
      )}
    </div>
  );
}
