import React from 'react'
import { useLocation } from 'react-router';
import { Parallax } from 'react-scroll-parallax';
import { ParallaxProvider } from 'react-scroll-parallax';
import type {contents} from '../Modules/Home.type'

export default function Home() {
  


const location = useLocation();
  const isAboutPage = location.pathname === '/about';

const content = {
    about:"مؤسسة ممكن للأشخاص ذوي الإعاقة هي مؤسسة مصرية تنموية غير هادفة للربح مشهرة بوزارة التضامن الاجتماعي برقم 4440 لسنة 2012، تهدف المؤسسة إلى العمل على تحسين جودة حياة الأشخاص ذوي الإعاقة من الأطفال والشباب وأسرهم، والعمل على توفير حياة آمنة ذات جودة للأشخاص ذوي الإعاقة بعد وفاة والديهم. ولتحقيق ذلك تعمل على تنمية مهاراتهم طبقا لبرامج تعلم فردية يصممها وينفذها فريق عمل من الأخصائيين والاستشاريين طبقا لكل حالة، وتهدف البرامج إلى تعزيز النمو الشخصي والاعتماد على الذات والاستقلالية لدى الأشخاص ذوي الإعاقة ودمجهم في المجتمع ودعمهم للمشاركة فيه بأفضل ما لديهم من قدرات. وإيمانا بأن الأسرة هي الداعم الرئيس للأشخاص ذوى الإعاقة جنبا إلى جنب مع كل المعنيين، فإن المؤسسة تولى إهتماما بالغا بتأهيل الأسر للتعامل مع أبنائها من ذوي الإعاقة بشكل تربوى سليم من خلال التدريبات وورش العمل ولقاءات الدعم الأسري، وتعمل على تمكينهم اقتصاديا من خلال مشروعاتها.",
    vision:"أن نكون الوجهة الأولي لكل من يبحث عن برامج تأهيل متميزة للدمج المجتمعى فى كافة المجالات",
    mision:"تقديم حلول تربوية ونفسية تساهم فى تمكين الأشخاص ذوي الإعاقة للوصول إلى إمكاناتهم الكاملة وتساعد الأسرة على تحقيق ذلك معهم، لإحداث نقلة نوعية فى مستوى جودة الحياة للأسرة وذلك من خلال تسخير قدراتنا المتطورة وخبراتنا الممتدة في المجال والعمل على توسيع المشاركة المجتمعية",
    interest:"احداث طفرة مميزة في حياة كل طفل وأسرته من خلال تسخير خبراتنا ومهاراتنا لتقديم حلول نفسية وتربوية تسهم في تمكين الأطفال من دوي الاعاقة للوصول إلى إمكاناتهم الكاملة.",
    moreDetails:"كما تقوم المؤسسة بتدريب الأشخاص ذوي الإعاقة على مراحل المناصرة الذاتية تنفيذا لشعار. (لا شيء عنا بدوننا – طبقا لاتفاقية حقوق الأشخاص ذوي الإعاقة – الأمم المتحدة). ",
    info:"يكتمل ذلك بالعمل على حملات لرفع وعي المجتمع تجاه قضايا الأشخاص ذوى الإعاقة وحقوقهم و الدفاع عنها كجزء من تفعيل أجندة ",
  }
const [activeTab, setActiveTab] = React.useState(content.about);
  return (
    <>
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-2  md:mx-15 mx-auto relative ${isAboutPage? "mt-18" : null}`}>
      {isAboutPage ? <div className=''>
        <img src="/about-1.jpg "  className="w-full  object-cover h-full "></img>
      </div> : <ParallaxProvider>
      <div className="relative w-full h-[450px] overflow-hidden ">
        <Parallax speed={-50}>
          <img
            src="/about-1.jpg"
            alt="About Momken Foundation"
            className="w-full h-full object-cover object-center"
          />
        </Parallax>
      </div>
    </ParallaxProvider>}


<div className=' ms-3'>
        <div>
            <h2 className='text-[#FDBE33] font-semibold text-2xl'>عن المؤسسة</h2>
            <h3 className='text-black font-bold text-2xl'>مؤسسة تنموية مصرية</h3>
        </div>
        <ul className='mt-7 flex items-center justify-between ms-12 me-3 text-[16px] text-center text-gray-700  font-semibold border-b pb-3 border-gray-300'>
        <li className='pe-5' >
          <a href="" onClick={(e) => { e.preventDefault(); setActiveTab(content.about); }} className={`hover:text-[#f4a300] hover:border-b-4 pb-2 hover:border-[#f4a300] px-6 py-1  transition-colors duration-300
             ${activeTab === content.about
                  ? "text-[#f4a300] border-b-3 pb-2 border-[#f4a300] "
                  : "text-gray-700"  
              }`}>عن المؤسسة</a></li>
        <li className='pe-5'>
            <a href="" onClick={(e) => { e.preventDefault(); setActiveTab(content.vision); }} className={`hover:text-[#f4a300] hover:border-b-4 pb-2 hover:border-[#f4a300] px-6 py-1  transition-colors duration-300
             ${activeTab === content.vision
                  ? "text-[#f4a300] border-b-4 pb-2 border-[#f4a300]"
                  : "text-gray-700"  
              }`}>رؤيتنا
              </a>
              </li>
        <li className='me-15'>
            <a href="" onClick={(e) => { e.preventDefault(); setActiveTab(content.mision); }}  className={`hover:text-[#f4a300] hover:border-b-4 pb-2 hover:border-[#f4a300] px-6 py-1  transition-colors duration-300 ${
                activeTab === content.mision
                  ? "text-[#f4a300] border-b-4 pb-2 border-[#f4a300]"
                  : "text-gray-700"
              }`}>رسالتنا
              </a>
              </li>
       {isAboutPage ?  ( <li className='me-13'>
            <a href="" onClick={(e) => { e.preventDefault(); setActiveTab(content.interest); }}  className={`hover:text-[#f4a300] hover:border-b-4 pb-2 hover:border-[#f4a300] px-6 py-1  transition-colors duration-300 ${
                activeTab === content.interest
                  ? "text-[#f4a300] border-b-4 pb-2 border-[#f4a300]"
                  : "text-gray-700"
              }`}>مهمتنا
              </a>
              </li>) : null}
        </ul>
        <div className='font-medium mt-5 text-[#777777] px-4 text-justify text-[17px]'>
             {activeTab === content.about && <p>{content.about}</p>}
             {activeTab === content.vision && <p>{content.vision}</p>}
             {activeTab === content.mision && <p>{content.mision}</p>}
             {isAboutPage ? (activeTab === content.interest && <p>{content.interest}</p>) : null}
             {isAboutPage ? (activeTab ===content.about && <div >
              <p>{content.moreDetails}</p>
              <a className='text-[#f4a300] cursor-pointer'>
                تصفح المزيد </a>
                <p className='mt-6'>{content.info} <a className='text-[#f4a300] cursor-pointer'>التنميه المستدامة بالتعاون مع المنظمات الشريكة</a></p>
             </div>):null}
          </div>
      </div>
    </div>
    </>
  )
}
