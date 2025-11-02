"use client";

import { useState } from "react";
import Image from "next/image";
import PrimaryButton from "../comman/PrimaryButton";
import Image8 from "../../images/image 8.png";
import Image9 from "../../images/image 9.png";
import Image14 from "../../images/image 14.png";
import Image15 from "../../images/image 15.png";
import Image16 from "../../images/image 16.png";
import Image17 from "../../images/image 17.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function OurWork() {
  const [caseStudies] = useState([
    {
      alt: "Creative Agency Website",
      image: Image8,
    },
    {
      alt: "Statistical Dashboard",
      image: Image9,
    },
    {
      alt: "Wallet Management App",
      image: Image14,
    },
    {
      alt: "Medical Consultation Platform",
      image: Image15,
    },
    {
      alt: "Gaming Social Platform",
      image: Image16,
    },
    {
      alt: "Business Website Builder",
      image: Image17,
    },
  ]);

  return (
    <div className="bg-gray-50 py-12">
  <div className="container mx-auto px-4">
    {/* Section Title */}
    <h2 className="text-center text-3xl font-bold text-gray-800 mb-4">
      Case Studies
    </h2>

    {/* Description */}
    <p className="text-center text-gray-600 mb-12 leading-relaxed max-w-4xl mx-auto">
      For our clients, we build result-oriented websites. We've built
      websites from scratch capable of competing with market leaders.
      We've redesigned outdated, low-performing websites and implemented
      CRO strategies to improve results. Cube InfoTech, a 6-year-old
      web design company in Toronto, values clients' businesses and
      investments. Explore our case studies to see why clients appreciate our work.
    </p>

    {/* Case Study Carousel */}
    <div className="relative block m-auto lg:hidden">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        breakpoints={{
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
        }}
      >
        {caseStudies.map((study, index) => (
          <SwiperSlide key={index} className="flex justify-center">
            <Image
              src={study.image}
              alt={study.title}
              height={300}
              width={300}
              className="rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 object-contain"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>


    {/* Grid for large screens */}
    <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8">
      {caseStudies.map((study, index) => (
        <div key={index} className="flex justify-center mb-8">
          <Image
            src={study.image}
            alt={study.alt}
            height={500}
            width={500}
            className="rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 object-contain"
          />
        </div>
      ))}
    </div>

    {/* CTA Button */}
    <div className="text-center mt-10">
      <PrimaryButton url="/contact" title="View More" />
    </div>
  </div>
</div>

  );
}
