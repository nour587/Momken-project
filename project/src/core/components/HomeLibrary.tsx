import React from 'react'

type Item = {
  img: string
  title: string
  desc: string
}

export default function HomeLibrary() {

  const books=[
    {
        img:"/Childeren-Version.png",
        title:"نسخة الأطفال",
        desc:"من عمر ثلاث سنوات الى عمر 15 سنة",
    },
    {
        img:"/New-Job.png",
        title:"مقياس الصورة الجانبية",
        desc:"للتواصل الوظيفي",
    },
    {
        img:"/Childeren-Guide.png",
        title:" دليل تطبيق الأنشطة مع الأطفال",
        desc:" انشطة هامة جدا للتربية الجنسية للاطفال من عمر 10 سنوات الي 13 سنة ",
    },
    {
        img:"/Learning-Difficulties-Counselor.png",
        title:" المرشد في صعوبات التعلم",
        desc:"كتاب لا غني عنه للمتخصصين",
    },
    {
        img:"/EESE.png",
        title:" اداة تقييم وتعريف ببرنامج لوفاس",
        desc:"  الجزء الأول",
    },
    {
        img:"/Language-Games-for-Preschool-Childeren.png",
        title:" الألعاب اللغوية",
        desc:"للإطفال ما قبل المدرسة" ,
    },
    {
        img:"/Infant-Version.png",
        title:"نسخة الرضع",
        desc:"من عمر الميلاد الى عمر ستة أشهر",
    },
    {
        img:"/Infant-Version.png",
        title:"الطفولة المبكرة",
        desc:"من عمر ثلاث سنوات الى عمر 15 سنة",
    },
    {
        img:"/Behavior-modification-strategies.png",
        title:"إستراتيجيات تعديل السلوك",
        desc:"الجزء الثالث",
    },
    {
        img:"/EESE-Part.png",
        title:" مقياس فاينلاند للسلوك التكيفي",
        desc:"الجزء الثاني",
    },
  ]


  return (
    <>
      <div className='grid grid-cols-1 md:grid-cols-4 w-[80%] gap-7 mx-auto mt-15' >
      {books.map((book,index) =>(
     <div key={index} className='flex flex-col justify-between gap-2  group overflow-hidden'>
      <img src={book.img} className='w-full  object-cover transform transition-transform duration-500 group-hover:scale-110 peer' alt="" />
      <div className= 'mt-3 flex flex-col justify-start h-[110px]'>
        <h3 className='text-[#4a4c70] font-bold text-2xl '>{book.title}</h3>
        <p className='text-[#777777] text-[17px] font-medium pt-3 leading-tight'>{book.desc}</p>
      </div>
      <button className='bg-[#FDBE33] transition  peer-hover:[&+div>img]:scale-105  hover:text-white my-10 text-black w-full py-4 hover:transition-all ease-in-out duration-700'
      onMouseEnter={(e) => {
          e.currentTarget.closest('.group')?.querySelector('img')?.classList.add('scale-105')
        }}
        onMouseLeave={(e) => {
          e.currentTarget.closest('.group')?.querySelector('img')?.classList.remove('scale-105')
        }}>إقرأ المزيد</button>
     </div>
      )
      )}
      </div>
    </>
  )
}
