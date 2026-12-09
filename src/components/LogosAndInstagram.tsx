import React from "react";
import Link from "next/link";
import { INSTAGRAM_IMAGES } from "@/data/homepageData";

function InstagramIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function LogosAndInstagram() {
  return (
    <section className="py-[60px] bg-white">
      <div className="ecobazar-container">
        {/* Company Logos Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center pb-[60px]">
          <div className="flex items-center justify-center py-4 lg:border-r border-[#E6E6E6]">
            <span className="text-[26px] font-semibold italic tracking-tight text-[#00B207]">
              steps
            </span>
          </div>
          <div className="flex items-center justify-center py-4 lg:border-r border-[#E6E6E6]">
            <span className="text-[20px] font-semibold tracking-[0.22em] text-[#B3B3B3] uppercase">
              MANGO
            </span>
          </div>
          <div className="flex items-center justify-center py-4 lg:border-r border-[#E6E6E6]">
            <span className="text-[22px] italic font-serif text-[#B3B3B3] border border-[#CCCCCC] rounded-full px-3 py-0.5">
              food
            </span>
          </div>
          <div className="flex items-center justify-center py-4 lg:border-r border-[#E6E6E6]">
            <span className="text-[20px] font-bold tracking-[0.06em] text-[#B3B3B3] uppercase">
              FOOD
            </span>
          </div>
          <div className="flex items-center justify-center py-4 lg:border-r border-[#E6E6E6]">
            <span className="text-[20px] font-extrabold tracking-[0.04em] text-[#B3B3B3] uppercase">
              BOOK<span className="font-normal">·</span>OFF
            </span>
          </div>
          <div className="flex items-center justify-center py-4">
            <span className="text-[22px] font-bold text-[#B3B3B3]">
              G<span className="text-[15px] font-medium ml-0.5">Series</span>
            </span>
          </div>
        </div>

        {/* Follow us on Instagram */}
        <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A] text-center mb-8">
          Follow us on Instagram
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {INSTAGRAM_IMAGES.map((item) => (
            <Link
              key={item.id}
              href="#instagram"
              className="group relative aspect-square rounded-[10px] overflow-hidden block"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 bg-[#2B572E]/75 flex items-center justify-center transition-opacity duration-200 ${
                  item.active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                <InstagramIcon className="w-8 h-8 text-white" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
