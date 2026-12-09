"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/homepageData";

export default function Testimonials() {
  const [offset, setOffset] = useState(0);

  const rotatePrev = () =>
    setOffset((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const rotateNext = () =>
    setOffset((prev) => (prev + 1) % TESTIMONIALS.length);

  const visibleItems = [
    TESTIMONIALS[offset % TESTIMONIALS.length],
    TESTIMONIALS[(offset + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(offset + 2) % TESTIMONIALS.length],
  ];

  return (
    <section id="testimonials" className="bg-[#F2F2F2] py-[60px]">
      <div className="ecobazar-container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A]">
            Client Testimonials
          </h2>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Previous testimonial"
              className="w-[45px] h-[45px] rounded-full bg-white border border-[#E6E6E6] text-[#1A1A1A] hover:bg-[#00B207] hover:border-[#00B207] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Next testimonial"
              className="w-[45px] h-[45px] rounded-full bg-[#00B207] border border-[#00B207] text-white hover:bg-[#2C742F] hover:border-[#2C742F] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[8px] p-6 shadow-[0_10px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between"
            >
              <div>
                {/* Quote Icon */}
                <svg
                  width="32"
                  height="26"
                  viewBox="0 0 32 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mb-4"
                  aria-hidden="true"
                >
                  <path
                    d="M12.8 0H4.8C2.15 0 0 2.15 0 4.8V12.8C0 15.45 2.15 17.6 4.8 17.6H9.6V20.8C9.6 22.56 8.16 24 6.4 24H4.8C3.92 24 3.2 24.72 3.2 25.6C3.2 26.48 3.92 26 4.8 26H6.4C9.93 26 12.8 23.13 12.8 19.6V0ZM32 0H24C21.35 0 19.2 2.15 19.2 4.8V12.8C19.2 15.45 21.35 17.6 24 17.6H28.8V20.8C28.8 22.56 27.36 24 25.6 24H24C23.12 24 22.4 24.72 22.4 25.6C22.4 26.48 23.12 26 24 26H25.6C29.13 26 32 23.13 32 19.6V0Z"
                    fill="#00B207"
                    fillOpacity="0.3"
                  />
                </svg>

                <p className="text-[14px] leading-[1.5] text-[#4D4D4D] mb-6">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-[16px] font-medium leading-[1.5] text-[#1A1A1A]">
                      {item.name}
                    </div>
                    <div className="text-[14px] leading-[1.5] text-[#999999]">
                      {item.role}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-0.5">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#FF8A00] text-[#FF8A00]"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
