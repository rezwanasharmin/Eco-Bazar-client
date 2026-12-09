import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/homepageData";

export default function PopularCategories() {
  return (
    <section className="pb-[50px]">
      <div className="ecobazar-container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A]">
            Popular Categories
          </h2>
          <Link
            href="#popular-products"
            className="inline-flex items-center gap-3 text-[16px] font-medium text-[#00B207] hover:text-[#2C742F] transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href="#popular-products"
              className={`group rounded-[5px] bg-white pt-4 pb-6 px-3 flex flex-col items-center text-center transition-all duration-200 border ${
                cat.active
                  ? "border-[#2C742F] shadow-[0_0_12px_rgba(32,181,38,0.32)]"
                  : "border-[#E6E6E6] hover:border-[#2C742F] hover:shadow-[0_0_12px_rgba(32,181,38,0.32)]"
              }`}
            >
              <div className="w-[190px] max-w-full h-[130px] flex items-center justify-center mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="max-h-[120px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span
                className={`text-[18px] font-medium leading-[1.5] transition-colors ${
                  cat.active
                    ? "text-[#2C742F]"
                    : "text-[#1A1A1A] group-hover:text-[#2C742F]"
                }`}
              >
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
