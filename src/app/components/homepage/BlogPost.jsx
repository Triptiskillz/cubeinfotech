"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { FaArrowRight } from "react-icons/fa";

import PrimaryButton from "../comman/PrimaryButton";
import companylog from "../../images/companylogo.png";
import Blog from "../../images/Blogs.png";

export default function BlogPost() {
  const blogPosts = [
    {
      date: "19 Feb. 2022",
      author: "By Admin",
      title: "UI/UX DESIGN TIPS",
      description: "Promotion World has once placed PageTraffic among the top.",
      image: companylog,
    },
    {
      date: "09 Apr. 2022",
      author: "By Admin",
      title: "IMPROVE YOUR UX/UI",
      description: "Promotion World has once placed PageTraffic among the top.",
      image: companylog,
    },
    {
      date: "25 Jan. 2022",
      author: "By Admin",
      title: "META TECHNOLOGY",
      description: "Promotion World has once placed PageTraffic among the top.",
      image: companylog,
    },
    {
      date: "13 Nov. 2022",
      author: "By Admin",
      title: "PAGETRAFFIC RANKS",
      description: "Promotion World has once placed PageTraffic among the top.",
      image: companylog,
    },
  ];

  return (
    <div className="mt-4">
      {/* Blog Header */}
      <header
        className="text-center pt-10 relative text-black bg-center"
        style={{
          backgroundImage: `url(${Blog.src})`,
          backgroundPosition: "center",
          backgroundSize: "contain",
          height: "89px",
          width: "auto",
          margin: "0 auto",
          backgroundRepeat: "no-repeat",
        }}
      >
        <h3 className="text-2xl font-bold">See Our Post</h3>
      </header>

      {/* Blog Section */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        {/* 🟩 Swiper for Mobile/Tablet */}
        <div className="block lg:hidden">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            breakpoints={{
              480: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
          >
            {blogPosts.map((post, index) => {
              const isGreen = index === 0 || index % 4 === 3;
              return (
                <SwiperSlide
                  key={index}
                  className={`flex flex-col p-4 rounded-lg overflow-hidden border ${
                    isGreen
                      ? "bg-green-50 border-green-300"
                      : "bg-red-50 border-red-300"
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative w-full rounded-lg border-b-4 overflow-hidden mb-4 ${
                      isGreen
                        ? "bg-[#2EC4B6] border-[#2EC4B6]"
                        : "bg-[#FF1D03] border-[#FF1D03]"
                    }`}
                    style={{ height: "200px" }}
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Text */}
                  <div className="p-2 flex-1 text-center">
                    <small className="text-gray-600">
                      {post.date} • {post.author}
                    </small>
                    <p className="text-lg font-semibold text-gray-800 mt-1">
                      {post.title}
                    </p>
                    <small className="text-sm text-gray-700 mt-2 block">
                      {post.description}
                    </small>
                    <Link
                      href="#"
                      className={`mt-2 inline-flex items-center justify-center ${
                        isGreen ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      READ MORE <FaArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* 🟥 Static Grid for Large Screens */}
        <div className="hidden lg:grid grid-cols-2 gap-6">
          {blogPosts.map((post, index) => {
            const isGreen = index === 0 || index % 4 === 3;
            return (
              <div
                key={index}
                className={`flex rounded-lg overflow-hidden border ${
                  isGreen
                    ? "bg-green-50 border-green-300"
                    : "bg-red-50 border-red-300"
                }`}
              >
                {/* Image Section */}
                <div
                  className={`relative w-1/3 rounded-lg m-3 overflow-hidden border-b-4 ${
                    isGreen
                      ? "bg-[#2EC4B6] border-[#2EC4B6]"
                      : "bg-[#FF1D03] border-[#FF1D03]"
                  }`}
                  style={{ height: "150px" }}
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover "
                  />
                </div>

                {/* Text Section */}
                <div className="p-4 flex-1">
                  <small className="text-gray-600">
                    {post.date} • {post.author}
                  </small>
                  <p className="text-lg font-semibold text-gray-800 mt-1">
                    {post.title}
                  </p>
                  <small className="text-sm text-gray-700 mt-2 block">
                    {post.description}
                  </small>
                  <Link
                    href="#"
                    className={`mt-2 inline-flex items-center ${
                      isGreen ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    READ MORE <FaArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <PrimaryButton url="/contact" title="View More" />
        </div>
      </section>
    </div>
  );
}
