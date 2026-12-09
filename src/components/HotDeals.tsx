"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { HOT_DEALS_ITEMS, ProductItem } from "@/data/homepageData";
import ProductCard from "./ProductCard";

interface HotDealsProps {
  wishlistIds: string[];
  onAddToCart: (product: ProductItem) => void;
  onToggleWishlist: (id: string) => void;
}

const BIG_DEAL_PRODUCT: ProductItem = {
  id: "hd-big",
  name: "Chinese cabbage",
  price: 12.00,
  oldPrice: 24.00,
  rating: 5,
  image: "/images/prod-green-apple-sliced.png",
  badge: "Sale 50%",
};

export default function HotDeals({
  wishlistIds,
  onAddToCart,
  onToggleWishlist,
}: HotDealsProps) {
  const [secondsLeft, setSecondsLeft] = useState(
    1 * 86400 + 23 * 3600 + 34 * 60 + 57
  );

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

  const isBigWishlisted = wishlistIds.includes(BIG_DEAL_PRODUCT.id);

  return (
    <section id="hot-deals" className="bg-[#F7F7F7] py-[60px]">
      <div className="ecobazar-container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A]">
            Hot Deals
          </h2>
          <Link
            href="#popular-products"
            className="inline-flex items-center gap-3 text-[16px] font-medium text-[#00B207] hover:text-[#2C742F] transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 5-column grid matching Figma Hot Deals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {/* Large 2x2 Featured Deal Card */}
          <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2 relative bg-white border border-[#2C742F] shadow-[0_0_12px_rgba(32,181,38,0.32)] z-10 p-6 flex flex-col justify-between">
            {/* Badges */}
            <div className="flex items-center gap-2">
              <span className="bg-[#EA4B48] text-white text-[14px] px-2 py-[3px] rounded-[4px]">
                Sale 50%
              </span>
              <span className="bg-[#2388FF] text-white text-[14px] px-2 py-[3px] rounded-[4px]">
                Best Sale
              </span>
            </div>

            {/* Product Image */}
            <div className="my-4 flex items-center justify-center h-[310px]">
              <img
                src={BIG_DEAL_PRODUCT.image}
                alt={BIG_DEAL_PRODUCT.name}
                className="max-h-[290px] w-auto object-contain"
              />
            </div>

            {/* Action Row: Heart + Add to Cart + Eye */}
            <div className="flex items-center gap-2 mb-5">
              <button
                type="button"
                onClick={() => onToggleWishlist(BIG_DEAL_PRODUCT.id)}
                aria-label="Add to wishlist"
                className={`w-[46px] h-[46px] rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  isBigWishlisted
                    ? "bg-[#00B207] text-white"
                    : "bg-[#F2F2F2] text-[#1A1A1A] hover:bg-[#00B207] hover:text-white"
                }`}
              >
                <Heart className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => onAddToCart(BIG_DEAL_PRODUCT)}
                className="flex-1 h-[45px] bg-[#00B207] hover:bg-[#2C742F] text-white text-[14px] font-semibold rounded-[43px] flex items-center justify-center gap-3 transition-colors cursor-pointer"
              >
                <span>Add to Cart</span>
                <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                aria-label="Quick view"
                className="w-[46px] h-[46px] rounded-full bg-[#F2F2F2] text-[#1A1A1A] hover:bg-[#00B207] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Eye className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Title, Price, Rating, Countdown */}
            <div className="text-center">
              <h3 className="text-[18px] font-normal leading-[1.5] text-[#2C742F]">
                {BIG_DEAL_PRODUCT.name}
              </h3>
              <div className="flex items-center justify-center gap-1.5 mt-1">
                <span className="text-[24px] font-medium leading-[1.5] text-[#1A1A1A]">
                  ${BIG_DEAL_PRODUCT.price.toFixed(2)}
                </span>
                <span className="text-[24px] font-normal leading-[1.5] text-[#999999] line-through">
                  ${BIG_DEAL_PRODUCT.oldPrice?.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-center gap-1 mt-1.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#FF8A00] text-[#FF8A00]"
                  />
                ))}
                <span className="text-[12px] text-[#808080] ml-1">
                  (524 Feedback)
                </span>
              </div>

              <p className="text-[14px] text-[#999999] mt-4 mb-2">
                Hurry up! Offer ends in:
              </p>

              <div className="flex items-start justify-center gap-3">
                <div>
                  <div className="text-[18px] font-medium text-[#1A1A1A] leading-[1.5]">
                    {pad(days)}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.03em] text-[#999999]">
                    DAYS
                  </div>
                </div>
                <span className="text-[18px] text-[#808080]">:</span>
                <div>
                  <div className="text-[18px] font-medium text-[#1A1A1A] leading-[1.5]">
                    {pad(hours)}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.03em] text-[#999999]">
                    HOURS
                  </div>
                </div>
                <span className="text-[18px] text-[#808080]">:</span>
                <div>
                  <div className="text-[18px] font-medium text-[#1A1A1A] leading-[1.5]">
                    {pad(mins)}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.03em] text-[#999999]">
                    MINS
                  </div>
                </div>
                <span className="text-[18px] text-[#808080]">:</span>
                <div>
                  <div className="text-[18px] font-medium text-[#1A1A1A] leading-[1.5]">
                    {pad(secs)}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.03em] text-[#999999]">
                    SECS
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remaining 11 Hot Deal Product Cards */}
          {HOT_DEALS_ITEMS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
