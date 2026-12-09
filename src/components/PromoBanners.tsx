"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoBanners() {
  const [secondsLeft, setSecondsLeft] = useState(2 * 3600 + 18 * 60 + 46);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="pb-[60px]">
      <div className="ecobazar-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Blue - Sale of the Month */}
          <div className="relative rounded-[8px] overflow-hidden h-[536px] bg-[#1E6BA8] text-white text-center pt-9 px-6">
            <img
              src="/images/banner-sale-month.png"
              alt="Sale of the Month"
              className="absolute inset-0 w-full h-full object-cover object-bottom"
            />
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-[14px] font-medium uppercase tracking-[0.03em] mb-4">
                BEST DEALS
              </p>
              <h3 className="text-[36px] sm:text-[40px] font-semibold leading-[1.2] mb-2">
                Sale of the Month
              </h3>

              {/* Countdown */}
              <div className="flex items-start justify-center gap-3 mt-1 mb-6">
                <div>
                  <div className="text-[24px] font-normal leading-[1.5]">
                    {pad(days)}
                  </div>
                  <div className="text-[12px] uppercase tracking-[0.03em] text-white/80">
                    DAYS
                  </div>
                </div>
                <span className="text-[20px] leading-[1.5] text-white/70">:</span>
                <div>
                  <div className="text-[24px] font-normal leading-[1.5]">
                    {pad(hours)}
                  </div>
                  <div className="text-[12px] uppercase tracking-[0.03em] text-white/80">
                    HOURS
                  </div>
                </div>
                <span className="text-[20px] leading-[1.5] text-white/70">:</span>
                <div>
                  <div className="text-[24px] font-normal leading-[1.5]">
                    {pad(mins)}
                  </div>
                  <div className="text-[12px] uppercase tracking-[0.03em] text-white/80">
                    MINS
                  </div>
                </div>
                <span className="text-[20px] leading-[1.5] text-white/70">:</span>
                <div>
                  <div className="text-[24px] font-normal leading-[1.5]">
                    {pad(secs)}
                  </div>
                  <div className="text-[12px] uppercase tracking-[0.03em] text-white/80">
                    SECS
                  </div>
                </div>
              </div>

              <Link
                href="#hot-deals"
                className="inline-flex items-center gap-3 bg-white hover:bg-[#F2F2F2] text-[#00B207] text-[14px] font-semibold px-8 py-3.5 rounded-[43px] transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Black - Low-Fat Meat */}
          <div className="relative rounded-[8px] overflow-hidden h-[536px] bg-black text-white text-center pt-9 px-6">
            <img
              src="/images/banner-low-fat-meat.png"
              alt="Low-Fat Meat"
              className="absolute inset-x-0 bottom-0 w-full h-[330px] object-cover object-center"
            />
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-[14px] font-medium uppercase tracking-[0.03em] mb-4">
                85% FAT FREE
              </p>
              <h3 className="text-[36px] sm:text-[40px] font-semibold leading-[1.2] mb-3">
                Low-Fat Meat
              </h3>
              <p className="text-[18px] font-normal mb-7">
                Started at{" "}
                <span className="text-[#FF8A00] font-semibold">$79.99</span>
              </p>
              <Link
                href="#popular-products"
                className="inline-flex items-center gap-3 bg-white hover:bg-[#F2F2F2] text-[#00B207] text-[14px] font-semibold px-8 py-3.5 rounded-[43px] transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 3: Yellow - 100% Fresh Fruit */}
          <div className="relative rounded-[8px] overflow-hidden h-[536px] bg-[#FFC800] text-[#1A1A1A] text-center pt-9 px-6">
            <img
              src="/images/banner-fresh-fruit.png"
              alt="100% Fresh Fruit"
              className="absolute inset-0 w-full h-full object-cover object-bottom"
            />
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-[14px] font-medium uppercase tracking-[0.03em] mb-4">
                SUMMER SALE
              </p>
              <h3 className="text-[36px] sm:text-[40px] font-semibold leading-[1.2] mb-3">
                100% Fresh Fruit
              </h3>
              <div className="flex items-center justify-center gap-2 text-[18px] mb-6">
                <span>Up to</span>
                <span className="bg-[#1A1A1A] text-[#FCC900] text-[18px] font-semibold px-3 py-1 rounded-[5px]">
                  64% OFF
                </span>
              </div>
              <Link
                href="#popular-products"
                className="inline-flex items-center gap-3 bg-white hover:bg-[#F2F2F2] text-[#00B207] text-[14px] font-semibold px-8 py-3.5 rounded-[43px] transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
