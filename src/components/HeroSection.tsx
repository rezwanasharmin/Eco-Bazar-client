import React from "react";
import Link from "next/link";
import { ArrowRight, Truck, Headphones, ShoppingBag, PackageCheck } from "lucide-react";

const FEATURES = [
  {
    icon: Truck,
    title: "Free Shipping",
    subtitle: "Free shipping on all your order",
  },
  {
    icon: Headphones,
    title: "Customer Support 24/7",
    subtitle: "Instant access to Support",
  },
  {
    icon: ShoppingBag,
    title: "100% Secure Payment",
    subtitle: "We ensure your money is save",
  },
  {
    icon: PackageCheck,
    title: "Money-Back Guarantee",
    subtitle: "30 Days Money-Back Guarantee",
  },
];

export default function HeroSection() {
  return (
    <section className="pt-6 pb-[60px]">
      <div className="ecobazar-container">
        {/* Hero Grid: 872px + 424px on 1320px */}
        <div className="grid grid-cols-1 lg:grid-cols-[872fr_424fr] gap-6">
          {/* Main Left Banner */}
          <div
            className="relative rounded-[10px] overflow-hidden min-h-[460px] lg:h-[600px] flex items-center"
            style={{
              background:
                "linear-gradient(99deg, #003314 0%, #006622 45%, #009933 100%)",
            }}
          >
            {/* Background hero image aligned to right */}
            <img
              src="/images/hero-main.png"
              alt="Fresh & Healthy Organic Food"
              className="absolute inset-0 w-full h-full object-cover object-right"
            />
            {/* Subtle left gradient overlay for crisp text contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,38,3,0.72) 0%, rgba(0,38,3,0.35) 48%, rgba(0,38,3,0) 72%)",
              }}
            />

            <div className="relative z-10 px-8 sm:px-[60px] max-w-[596px]">
              <h1 className="text-[36px] sm:text-[48px] font-semibold leading-[1.2] text-white mb-7">
                Fresh &amp; Healthy
                <br />
                Organic Food
              </h1>

              <div className="border-l-2 border-[#84D187] pl-3 mb-7">
                <div className="flex items-center gap-2 text-[20px] font-medium text-white leading-[1.5]">
                  <span>Sale up to</span>
                  <span className="inline-block bg-[#FF8A00] text-white text-[14px] font-semibold px-3 py-1 rounded-[5px]">
                    30% OFF
                  </span>
                </div>
                <p className="text-[14px] text-white/80 mt-1.5">
                  Free shipping on all your order.
                </p>
              </div>

              <Link
                href="#popular-products"
                className="inline-flex items-center gap-4 bg-white hover:bg-[#F2F2F2] text-[#00B207] text-[16px] font-semibold px-10 py-4 rounded-[53px] transition-colors shadow-sm"
              >
                <span>Shop now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Stacked Promo Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:h-[600px]">
            {/* Top Card: SUMMER SALE 75% OFF */}
            <div className="relative rounded-[10px] overflow-hidden bg-[#F2F2F2] min-h-[260px] lg:h-[288px] p-8 flex flex-col justify-start">
              <img
                src="/images/hero-summer-sale.png"
                alt="Summer Sale 75% Off"
                className="absolute inset-0 w-full h-full object-cover object-right-bottom"
              />
              <div className="relative z-10 max-w-[210px]">
                <p className="text-[14px] font-medium uppercase tracking-[0.03em] text-[#1A1A1A] mb-2">
                  SUMMER SALE
                </p>
                <h2 className="text-[32px] font-semibold leading-[1.2] text-[#1A1A1A] mb-3">
                  75% OFF
                </h2>
                <p className="text-[14px] text-[#666666] mb-6">
                  Only Fruit &amp; Vegetable
                </p>
                <Link
                  href="#popular-products"
                  className="inline-flex items-center gap-3 text-[16px] font-semibold text-[#00B207] hover:text-[#2C742F] transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Bottom Card: BEST DEAL Special Products Deal of the Month */}
            <div className="relative rounded-[10px] overflow-hidden bg-[#002603] min-h-[260px] lg:h-[288px] p-8 flex flex-col items-center justify-center text-center">
              <img
                src="/images/hero-best-deal.png"
                alt="Best Deal Special Products"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#002603]/80" />
              <div className="relative z-10 max-w-[343px]">
                <p className="text-[14px] font-medium uppercase tracking-[0.03em] text-white mb-3">
                  BEST DEAL
                </p>
                <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-white mb-8">
                  Special Products Deal of the Month
                </h2>
                <Link
                  href="#hot-deals"
                  className="inline-flex items-center gap-3 text-[16px] font-semibold text-[#00B207] hover:text-[#84D187] transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Feature Items Bar */}
        <div className="mt-6 bg-white rounded-[8px] shadow-[0_8px_40px_rgba(0,38,3,0.08)] px-6 sm:px-10 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center text-[#00B207] shrink-0">
                    <Icon className="w-9 h-9" strokeWidth={1.35} />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold leading-[1.2] text-[#1A1A1A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.5] text-[#999999]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
