import Intro from '@/core/components/Intro'
import { getActivities } from '@/core/Requests/ActivitiesApi'
import { getCards } from '@/core/Requests/CardsApi'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

interface ActivityProps {
  activity: {
    id: string;
  img: string;
  title: string;
  desc: string;
  date: string;
  links?: string[];
  link?: string;
  details?:string
  };
}

export default function AchievementCard({ activity }: ActivityProps) {
const [activities, setActivities] = useState([]);

useEffect(()=>{
  const fetchactivities= async ()=>{
    try{
      const res = await getActivities()
      setActivities(res.data)
    }
    catch(err){
          console.log("erroor",err);
        }
  }
   fetchactivities();
},[])



  return (
    <>
      <Intro title="إنجازاتنا" linkTo="/achievementCard" />
      <h3 className="text-[#ff9800] ms-15 mt-10 text-[40px] font-medium">الإنجازات</h3>

      <div className="mx-auto px-4 flex flex-col ms-10 me-10 gap-5 mb-15">
        <div className="bg-[#f3f6ff] flex flex-col h-full pb-4 w-full">
          <div className="w-full">
            <img src={activity.img} className="w-[50%] h-[350px] object-cover" alt="" />
          </div>

          <div className="flex relative">
            <div className="absolute right-0 text-center mt-9 bg-[rgb(216,218,227)] w-px h-3/4 ms-7">
              <div className="absolute -right-[1.5px] bg-[#FDBE33] top-1/2 w-1 h-12"></div>
            </div>

            <div className="flex flex-col ps-6">
              <div className="flex flex-col grow justify-start items-start px-6 py-5">
                <h3 className="font-bold text-2xl text-[#4a4c70] pb-2 mb-2">{activity.title}</h3>

                  <h6
                    className="font-medium text-[16px]/6 text-[#777777] leading-7 "
                    style={{ textAlign: 'justify' }}
                  >
                    {activity.desc}
                  </h6>

           <div className="mt-4">
            <div
        className="font-medium text-[15px]/6 text-[#777777] leading-7"
        style={{ textAlign: 'justify' }}
         dangerouslySetInnerHTML={{
    __html: activity.details|| ''
  }}
      >
      </div>
  </div>

           <p className='font-medium text-[15px]/6 text-[#ff9800] leading-7 mt-7 mb-5'>بتاريخ 25\7\2024</p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
