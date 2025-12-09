import React, { useEffect, useState } from 'react';
import { getActivities } from '../Requests/ActivitiesApi';
import AchievementCard from '@/pages/AchievementCard';

interface ActivityType {
  id: string;
  image?: string;
  name: string;
  description: string | string[];
  date1String?: string;
  links?: string[];
   details? :string
   richContent?:string
}

interface FormattedActivity {
  id: string;
  img: string;
  title: string;
  desc: string;
  date: string;
  links?: string[];
  link?: string;
  details? :string
}


export default function HomeActivities() {
  const [activities, setActivities] = useState<ActivityType[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<FormattedActivity | null>(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await getActivities();
        setActivities(res.data);
      } catch (err) {
        console.log("error", err);
      }
    };
    fetchActivities();
  }, []);
  
  const formattedAct: FormattedActivity[] = activities.map(item => ({
    id: item.id,
    img: item.image || "/Bloges-series.jpg",
    title: item.name,
    desc: Array.isArray(item.description) ? item.description.join(' ') : item.description,
    date: item.date1String || "بتاريخ 25\\7\\2024",
    links: item.links || ["https://www.facebook.com/share/r/SnAzgHX7s8ehbAEb/"],
    link: `/achievementCard/${item.id}`,
    details : item.richContent
  }));

  if (selectedActivity) {
    return <AchievementCard activity={selectedActivity} />;
  }

  return (
    <div className='flex flex-col my-10 gap-8 w-[85%] mx-auto'>
      <h1 className="text-4xl font-medium text-center text-[#ff9800] mt-10">أنشطة وفعاليات</h1>
      <p className='font-semibold text-lg mx-auto w-[730px] text-[#777777] text-center text-[17px] -mt-4'>
        الأنشطة التي تقوم بها المؤسسة (تدريب ابناء المؤسسة من ذوي الإعاقة، توزيع كراتين بنك الطعام، إلخ)
        <br /> والفعاليات الخارجية التي تشارك فيها المؤسسة (المتاحف وغيره)
      </p>

      <h2 className="text-4xl font-medium text-[#ff9800] text-start ms-3 mt-4">الفعاليات</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto px-4">
        {formattedAct.map((activity, index) => (
          <div key={activity.id} className="bg-[#f3f6ff] flex flex-col h-full pb-4">
            <div className="w-full">
              <img src={activity.img} className="w-full h-[350px] object-cover" alt={activity.title} />
            </div>

            <div className="flex relative">
              <div className="absolute right-0 text-center mt-9 bg-[rgb(216,218,227)] w-px h-58 ms-7">
                <div className="absolute -right-[1.5px] bg-[#FDBE33] top-19 w-1 h-12"></div>
              </div>

              <div className="flex flex-col ps-6">
                <div className="flex flex-col grow justify-start items-start px-6 py-7">
                  <h3 className="font-bold text-2xl text-[#4a4c70] pb-2">{activity.title}</h3>

                  <p className="font-medium text-[16px]/6 text-[#777777] leading-7 mt-2">
                     {activity.desc}
                       </p>
                  {activity.links?.map((link, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#4a4c70] hover:text-[#ff9800] cursor-pointer hover:transition-all ease-in-out font-medium text-[16px]/6 mt-2"
                    >
                      {link}
                    </a>
                  ))}

                  <p className="font-medium text-[17px]/6 text-[#ff9800] leading-7 pt-4">{activity.date}</p>
                </div>

                {index < 2 && (
                  <div className="col-span-3 flex justify-start ms-7 items-start mt-5">
                    <button
                      onClick={() => setSelectedActivity(activity)}
                      className="mt-4 px-6 py-2 border-2 border-amber-400 text-[#777777] hover:bg-amber-400 transition-all"
                    >
                      إكتشف المزيد
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
