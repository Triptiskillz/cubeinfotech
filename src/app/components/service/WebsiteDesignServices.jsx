"use client";
import React from "react";
import Image from "next/image";

const WebsiteDesignServices = ({ services ,title,subtitle,rounded, card_bg,fourCard}) => {
  return (
<div className="py-16 text-center">
  <h2 className="font-bold text-gray-900 mb-14">{title}</h2>
  <p className="text-gray-600 mb-10 mx-auto">{subtitle}</p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-11/12 mx-auto place-items-stretch">
    {services.map((service, index) => (
      <div
        key={index}
        className={`flex flex-col items-center justify-between h-full rounded-2xl text-center shadow-md overflow-hidden px-5 pb-5 ${card_bg}`}
      >
        <Image
          src={service.image}
          alt={service.title}
          className={`object-cover ${rounded ? "rounded-full" : ""} w-20 h-20 m-8 shadow-lg`}
        />
        <div className="flex flex-col mt-4 gap-4 flex-grow justify-between">
          <span className="text-lg font-bold text-[#1C2C5B]">{service.title}</span>
          <span className="text-gray-700 text-sm leading-relaxed flex-grow">
            {service.description}
          </span>
        </div>
      </div>
    ))}
  </div>
</div>


   
  );
};

export default WebsiteDesignServices;
