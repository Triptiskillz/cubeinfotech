"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function SliderBanner({ SliderBannerList, title }) {
  return (
    <div className="mt-10 mx-12 shadow-md md:mx-20 lg:mx-32 overflow-hidden">
    <div className="bg-[#F8F9FB] rounded-[20px] px-2 py-4 md:px-6 md:py-4">
      <div className="flex flex-col md:flex-row items-center md:items-center justify-center md:justify-between gap-6 mb-6">
        
        {/* Title */}
        <h3 className="text-[#0F2B89] text-xl font-semibold text-center md:text-left whitespace-nowrap">
          {title}
        </h3>
  
        {/* Swiper */}
        <div className="w-1/2 md:w-full flex justify-center items-center">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={4}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              1024: { slidesPerView: 4 },
            }}
          >
            {SliderBannerList.map((li, index) => (
              <SwiperSlide key={index} className="flex justify-center px-15 w-auto">
                <Image src={li.image} alt={li.title} height={150}  width={100} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  </div>
  
  );
}
