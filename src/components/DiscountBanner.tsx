import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DiscountBanner() {
  return (
    <section className="pt-[60px] pb-[60px]">
      <div className="ecobazar-container">
        <div className="relative rounded-[10px] overflow-hidden min-h-[320px] lg:h-[358px] bg-[#0B120C] flex items-center justify-end">
          <img
            src="/images/banner-discount-37.png"
            alt="Summer Sale 37% Off"
            className="absolute inset-0 w-full h-full object-cover object-left"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,18,12,0.05) 0%, rgba(11,18,12,0.55) 45%, rgba(11,18,12,0.85) 100%)",
            }}
          />

          <div className="relative z-10 w-full lg:w-[44%] px-8 sm:px-12 py-10 text-left">
            <p className="text-[16px] font-medium uppercase tracking-[0.02em] text-white mb-2">
              SUMMER SALE
            </p>
            <h2 className="text-[44px] sm:text-[56px] font-semibold leading-[1.2] text-white mb-4">
              <span className="text-[#FF8A00]">37%</span> OFF
            </h2>
            <p className="text-[16px] leading-[1.5] text-white/75 max-w-[440px] mb-7">
              Free on all your order, Free Shipping and 30 days money-back
              guarantee
            </p>
            <Link
              href="#popular-products"
              className="inline-flex items-center gap-4 bg-[#00B207] hover:bg-[#2C742F] text-white text-[16px] font-semibold px-10 py-4 rounded-[43px] transition-colors"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
