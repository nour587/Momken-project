import React from "react";
import { Link } from "react-router";

type AchievementsProps = {
  subtitle?: string;
  subtitle2?: string; 
  ToLink: string;
};

export default function Achievements({
  subtitle,
  subtitle2,
  ToLink,
}: AchievementsProps) {
  const achievementsData = [
    {
      id: "act1",
      img: "/Achievements1.jpg",
      title: "تكريم الأسر بالمؤسسة",
      desc: `تشرفت مؤسسة ممكن للأشخاص ذوي الإعاقة بدعوة المجلس القومي للإعاقة
      لندوة بعنوان "الدمج الثقافي بين التوعية والإتاحة" بمعرض القاهرة الدولي
      للكتاب في دورته الـ٥٥ يوم الجمعة الموافق ٢٦ يناير ٢٠٢٤.`,
      link: "/achievementCard/act1",
    },
    {
      id: "act2",
      img: "/Achievements2.jpg",
      title: "محاضرة إدارة السلوك لأولياء أمور",
      desc: `ألقت الدكتورة ناهد عبد الخالق عضو مجلس الأمناء في يوم 10 أكتوبر 2023
      محاضرات متتالية لأولياء أمور المؤسسة عن إدارة سلوك أبنائهم من ذوي الإعاقة،
      وتم عقد الدورة على مجموعة من أولياء الأمور من المركز القومي للبحوث لأطفال التوحد.`,
      link: "/achievementCard/act2",
    },
  ];

  return (
    <div className="flex flex-col mt-10 gap-8">
      <h1 className="text-4xl text-center font-medium text-[#ff9800]">
        إنجازاتنا
      </h1>

      <p className="font-semibold text-lg mx-auto w-[740px] text-[#777777] text-center -mt-4">
        برؤية ثاقبة، وأهداف محددة، وخطوات ثابتة، استطاعت مؤسسة ممكن للأشخاص
        ذوي الإعاقة تحقيق عدد من الإنجازات الرائدة والمؤثرة إيجابيًا في حياة
        الكثير من الأشخاص ذوي الإعاقة وأسرهم، والتي تنوعت بين الإنجازات
        التأهيلية والتدريبية والفنية والرياضية وكذلك المجتمعية.
      </p>

      {subtitle && (
        <h3 className="text-[#ff9800] ms-15 mt-5 text-[40px] font-medium">
          {subtitle}
        </h3>
      )}

      <div
        className={`mx-auto px-4 ${
          subtitle
            ? "flex flex-col ms-10 me-10 gap-5 mb-15"
            : "grid grid-cols-1 gap-4 md:grid-cols-2 w-[87%]"
        }`}
      >
        {achievementsData.map((item, index) => (
          <div key={item.id} className="flex flex-col">
            {subtitle2 && index === 1 && (
              <h3 className="text-[#ff9800] text-[30px] font-medium mb-6 mt-5 ">
                {subtitle2}
              </h3>
            )}

            <div
              className={`bg-[#f3f6ff] flex flex-col h-full pb-4 ${
                subtitle ? "w-full" : ""
              }`}
            >
              <div className="w-full">
                <img
                  src={item.img}
                  className={`${
                    subtitle ? "w-[50%]" : "w-full"
                  } h-[350px] object-cover`}
                  alt={item.title}
                />
              </div>

              <div className="flex relative">
                <div className="absolute right-0 text-center mt-9 bg-[rgb(216,218,227)] w-px h-58 ms-7">
                  <div className="absolute -right-[1.5px] bg-[#FDBE33] top-19 w-1 h-12"></div>
                </div>

                <div className="flex flex-col ps-6">
                  <div className="flex flex-col grow justify-start items-start px-6 py-5">
                    <h3 className="font-bold text-2xl text-[#4a4c70] pb-2">
                      {item.title}
                    </h3>

                    <p className="font-medium text-[16px]/6 text-[#777777] leading-7 ">
                      {item.desc}
                    </p>
                  </div>

                  <div
                    className={`${
                      subtitle ? "mb-32" : ""
                    } col-span-3 flex justify-start ms-7 items-start mt-7`}
                  >
                    <button className="relative border-2 border-[#FDBE33] text-[#777777] py-2 px-8 mt-2 font-medium cursor-pointer overflow-hidden group">
                      <Link
                        to={item.link}
                        className="relative z-10 group-hover:text-black transition-colors duration-300 ease-in-out"
                      >
                        إكتشف المزيد
                      </Link>
                      <span className="absolute inset-0 bg-yellow-500 scale-0 group-hover:-scale-105 transition-transform duration-700 ease-in-out perspective-origin-top-left"></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
