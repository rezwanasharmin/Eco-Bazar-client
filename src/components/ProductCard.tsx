"use client";

import React from "react";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { ProductItem } from "@/data/homepageData";

interface ProductCardProps {
  product: ProductItem;
  isWishlisted: boolean;
  onAddToCart: (product: ProductItem) => void;
  onToggleWishlist: (id: string) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  const isFeatured = Boolean(product.featured);

  return (
    <div
      className={`group relative bg-white flex flex-col justify-between transition-all duration-200 border ${
        isFeatured
          ? "border-[#2C742F] shadow-[0_0_12px_rgba(32,181,38,0.32)] z-10"
          : "border-[#E6E6E6] hover:border-[#2C742F] hover:shadow-[0_0_12px_rgba(32,181,38,0.32)] hover:z-10"
      }`}
    >
      {/* Sale Badge */}
      {product.badge && (
        <span className="absolute top-4 left-4 z-10 bg-[#EA4B48] text-white text-[14px] font-normal px-2 py-[3px] rounded-[4px]">
          {product.badge}
        </span>
      )}

      {/* Wishlist & Quick View Buttons */}
      <div
        className={`absolute top-4 right-4 z-10 flex flex-col gap-1.5 transition-opacity duration-200 ${
          isFeatured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`Add ${product.name} to wishlist`}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted
              ? "bg-[#00B207] border-[#00B207] text-white"
              : "bg-white border-[#F2F2F2] text-[#1A1A1A] hover:bg-[#00B207] hover:border-[#00B207] hover:text-white"
          }`}
        >
          <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          aria-label={`Quick view ${product.name}`}
          className="w-10 h-10 rounded-full bg-white border border-[#F2F2F2] text-[#1A1A1A] hover:bg-[#00B207] hover:border-[#00B207] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <Eye className="w-[18px] h-[18px]" strokeWidth={1.6} />
        </button>
      </div>

      {/* Product Image */}
      <div className="p-2 h-[230px] flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-[200px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="px-3 pb-3 pt-1 flex items-center justify-between gap-2">
        <div>
          <h3
            className={`text-[14px] font-normal leading-[1.5] transition-colors ${
              isFeatured
                ? "text-[#2C742F]"
                : "text-[#4D4D4D] group-hover:text-[#2C742F]"
            }`}
          >
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[16px] font-medium leading-[1.5] text-[#1A1A1A]">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <span className="text-[16px] font-normal leading-[1.5] text-[#999999] line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-0.5 mt-1.5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-3 h-3 ${
                  idx < product.rating
                    ? "fill-[#FF8A00] text-[#FF8A00]"
                    : "fill-[#CCCCCC] text-[#CCCCCC]"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.name} to cart`}
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            isFeatured
              ? "bg-[#00B207] text-white hover:bg-[#2C742F]"
              : "bg-[#F2F2F2] text-[#1A1A1A] group-hover:bg-[#00B207] group-hover:text-white"
          }`}
        >
          <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
