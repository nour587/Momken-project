import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Swiper as SwiperType } from 'swiper'
import { Link } from 'react-router'
import type { Topic } from '../Modules/Home.type'



export function EmblaCarousel() {
  const swiperRef = useRef<SwiperType | null>(null)

  const topics: Topic[] = [
    {
      title: 'مؤسسة ممكن للأشخاص ذوي الإعاقة',
      image: '/Momken-img-home.jpg',
      paragraph: 'Momken Foundation for Persons with Disabilities',
    },
    {
      title: 'المشاركة الكاملة والفعالة والاندماج في المجتمع',
      image: '/Slider1.jpg',
    },
    {
      title: 'احترام الاختلاف وقبول الأشخاص ذوي الإعاقة',
      image: '/Slider2.jpg',
    },
  ]

  return (
    <div className="relative w-full h-screen mb-10">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        loop={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="w-full h-full"
      >
        {topics.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-screen">
              <img
                src={item.image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center text-white px-3 flex flex-col items-center justify-center mt-20">
                  <h1 className="text-3xl font-medium mb-4">{item.title}</h1>
                  <span className="text-3xl font-medium">{item.paragraph}</span>
                  <div className="absolute top-[60%] left-1/2 -translate-x-1/2 py-3 px-5 mt-4 text-lg font-medium overflow-hidden">
        <button className="relative group px-4 py-2 mt-2 md:px-5 md:py-3 text-sm md:text-lg border-2 border-[#FDBE33] text-white bg-transparent overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[#FDBE33] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-700"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-[#FDBE33] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-700"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[#FDBE33] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
          <div className="absolute top-0 right-0 w-full h-full bg-[#FDBE33] origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
          <Link to={"/donations"} className="relative z-10 group-hover:text-black transition-colors duration-700 ease-in-out">
                      تبرع الآن
                    </Link>
        </button>
      </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        onClick={() => swiperRef.current?.slidePrev()}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/20 group hover:bg-[#FDBE33] backdrop-blur-sm p-4 transition-all duration-300 ease-in-out"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-[#FDBE33] group-hover:text-white" />
      </button>

      <button
        onClick={() => swiperRef.current?.slideNext()}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/20 opacity-90 group hover:bg-[#FDBE33] hover:text-white backdrop-blur-sm p-4 transition-all duration-300 ease-in-out"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-[#FDBE33] group-hover:text-white" />
      </button>
    </div>
  )
}
