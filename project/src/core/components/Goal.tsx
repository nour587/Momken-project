import React from 'react'
import About from "./Cards";
import { useLocation } from 'react-router';

export default function Goal() {
  const goals = [
    { icon: "/collaborate.png", title: "النزاهة و الشفافية" },
    { icon: "/honesty.png", title: "الأمانة في العمل" },
    { icon: "/people.png", title: "احترام و إنصاف" },
  ]
  
  const contents = [
    { icon: "/collaborate.png", title: "النزاهة و الشفافية" },
    { icon: "/honesty.png", title: "الأمانة في العمل" },
    { icon: "/people.png", title: "احترام و إنصاف" },
    { icon: "/eco-light.png", title: "تعزيز الاستدامة فى الخدمات و البرامج" },
    { icon: "/love.png", title: "صون كرامة الأشخاص ذوى الإعاقة و حمايتهم" },
    { icon: "/targeting.png", title: "الانفتاح على كل تطور فعال يعزز تحقيق مهمة المؤسسة" },
  ]
  
  const secondaryColor = "#44a954"
  const primaryColor = "#ff9800"
  
  const location = useLocation();
  const isAboutPage = location.pathname === '/about';

  const aboutParagraphs = [
    "▪ احترام الكرامة المتأصلة ، والاستقلالية الفردية بما في ذلك حرية اختيار المرء واستقلاله",
    "▪ عدم التمييز",
    "▪ المشاركة الكاملة والفعالة والاندماج في المجتمع",
    "▪ احترام الاختلاف وقبول الأشخاص ذوي الإعاقة كجزء من التنوع البشري والإنسانية",
    "▪ تكافؤ الفرص",
    "▪ إمكانية الوصول",
    "▪ المساواة بين الرجل والمرأة",
    "▪ احترام القدرات المتطورة للأطفال ذوي الإعاقة واحترام حق الأطفال ذوي الإعاقة في الحفاظ على هويتهم",
    "▪ الإيمان بإمكانات الأشخاص ذوي الإعاقة"
  ];

  return (
  <>
    <About
      title="قيم المؤسسة" 
      ToLink='/about'
      items={isAboutPage ? contents : goals}
      color={isAboutPage ? secondaryColor : primaryColor}   
      desc="مؤسسة ممكن للأشخاص ذوى الإعاقة هى بيئة مرحبة ودودة و محفزة للتعلم و الاندماج"
      subtitle="يلتزم جميع موظفيها وأعضاء مجلس أمنائها:"
      subtitle2={isAboutPage ? 'يتصرف جميع الموظفين وأعضاء مجلس الإدارة بأمانة ونزاهة وانفتاح في العمل نحو مهمة المؤسسة' : undefined}
      subtitle3={isAboutPage ? '. تعزز المؤسسة بيئة عمل تقدر الاحترام والإنصاف والكرامة والنزاهة واحترام المبادئ العامة' : undefined}
      subtitle4={isAboutPage ? 'المنصوص عليها في اتفاقية حقوق الأشخاص ذوي الإعاقة (المادة 3) ، على النحو التالي' : undefined}
    />
    
    {isAboutPage && (
      <div className="mx-auto px-4 mt-40 w-[80%] md:mt-20">
        <p className="text-[18px] text-[#777777] font-medium mb-4">
          وتتخذ المؤسسة من المبادئ العامة المنصوص عليها في (المادة 3) من الاتفاقية الدولية لحقوق الأشخاص ذوي الإعاقة دستورا لها ، والتى وردت على النحو التالي:
        </p>

        {aboutParagraphs.map((paragraph, index) => (
          <p key={index} className="text-[18px] text-[#777777] font-medium">
            {paragraph}
          </p>
        ))}

        <a className='text-[#ff9800] text-[16px] font-medium block mt-4' href="">
          اضغط هنا للمزيد
        </a>
      </div>
    )}
  </>
)
}
