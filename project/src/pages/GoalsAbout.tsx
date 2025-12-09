import React from 'react'

type Item = {
  icon: string
  title: string
  topic?: string
  desc?: string
  subtitle?: string
  detail?: string
  desc2?: string
}

type AboutProps = {
  title: string
  items?: Item[] 
  desc?: string
  subtitle?: string
  detail?: string
  desc2?: string
}

export default function GoalsAbout() {
  const topics = [
    {
      icon: "/family.png",
      title: "تقديم نموذج لحياة طبيعية",
      topic: "لأشخاص ذوي الإعاقة دون تمييز",
    },
    {
      icon: "/awareness.png",
      title: "زيادة الوعي داخل المجتمع",
      topic: "بقدرات الأشخاص ذوي الإعاقة",
    },
    {
      icon: "/planet-earth.png",
      title: "التعاون مع الشركاء الحكوميين",
      topic: "والمجتمع المدني لدعم حقوق الأشخاص ذوي الإعاقة",
    },
    {
      icon: "/professional-development.png",
      title: "تنمية",
      topic: "دعمهم وتزويدهم في تنميتهم و ثقافتهم",
    },
    {
      icon: "/environment.png",
      title: "بيئة",
      topic: " جعل بيئتهم أكثر سهولة ويسر ومرونة",
    },
    {
      icon: "/healthcare.png",
      title: "رعاية مخصصة",
      topic: "تزويدهم بأفضل رعاية مخصصة ممكنة",
    },
    {
      icon: "/healthcare.png",
      title: "التعاون",
      topic: " يمكننا القيام بذلك بفضل التزام المتبرعين والمتطوعين والشركات والمؤسسات التي نتعاون معها",
    },
    {
      icon: "/developing.png",
      title: "دعم فردي",
      topic: "مخصص للأطفال و للبالغين من ذوي الاعاقة الدهنية",
    },
    {
      icon: "/planet-earth.png",
      title: "التواصل",
      topic: "نحن لا نصل إلى الأطفال فحسب ، بل نصل أيضًا إلى أولياء الأمور والمعلمين",
    },
    {
      icon: "/family.png",
      title: "تحفيز الشباب",
      topic: " من أجل التطوع في مجال الإعاقة ومجالات عمل المؤسسة من خلال الندوات التوعوية والبرامج التدريبية",
    },
    {
      icon: "/honesty.png",
      title: "التعاون مع الشركاء",
      topic: "مل بروتوكولات تعاون مع الشركاء من المجتمع المدني والحكوميين وغير الحكوميين لدعم الأشخاص ذوي الإعاقة",
    },
    {
      icon: "/people.png",
      title: "التدريب المتميز والمتطور",
      topic: "دريب الأخصائيين والمدرسين والميسرين للعمل في مجال الإعاقة على يد خبراء متخصصين في كافة المجالات",
    },
    {
      icon: "/love.png",
      title: "الدعم",
      topic: "دعم الأشخاص ذوي الإعاقة بأفضل وسائل التمكين المتاحة لتنمية مهاراتهم من خلال:• برامج التعلم الفردي للأطفال وللكبار من ذوي الإعاقة الذهنية وذوي التوحد• دمجهم من خلال الأنشطة الاجتماعية والثقافية والفنية والرياضية• التوعية الأسرية والمجتمعية",
    },
    {
      icon: "/environment.png",
      title: "التمكين",
      topic: "تمكين الأسر اقتصاديا ومعرفيا ونفسيا من خلال:• التدريب على الحرف وإقامة المشروعات ومنها الخضراء والصديقة للبيئة.• الندوات والمحاضرات في المجلات الطبية والتربوية والحقوقية ذات الصلة.• الارشاد الاسري وجلسات الدعم النفسي الجماعية.",
    },
  ]

  return (
    <div className="flex flex-col items-center justify-center w-[80%] mx-auto">
      <h1 className="text-4xl font-medium text-[#44a954] mb-2">اهدافنا</h1>
      <p className="font-semibold text-lg text-[#777777] text-center">
        تستخدم مؤسسة ممكن نهج إعادة التأهيل المجتمعي لتمكين
        <br />
        الأطفال والشباب ذوي الإعاقة؛ تقوم بذلك عن طريق
      </p>

      <div className="text-center grid gap-6 grid-cols-1  md:grid-cols-3 justify-between mt-10 transition-all duration-700 ease-in-out">
        {topics.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-start justify-start gap-3 py-4"
          >
            <div className="flex gap-4">
              <img src={item.icon} className="w-15 h-15 mt-2" alt={item.title} />
              <div className="w-[80%] flex flex-col text-start relative border-s border-[rgba(0,0,0,0.1)] ps-4">
                <div className="absolute -right-[1.5px] bg-[#FDBE33] top-[40%] w-1 h-10"></div>
                <h3 className="font-bold text-[24px] text-[#4a4c70]  ">{item.title}</h3>
                <p className="font-medium text-[17px] text-[#777777] pt-2">{item.topic}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <img src='/Line.png' className='w-[375px] mx-auto my-10'/>
    </div>
  )
}
