"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PopularCategories from "@/components/PopularCategories";
import ProductCard from "@/components/ProductCard";
import PromoBanners from "@/components/PromoBanners";
import HotDeals from "@/components/HotDeals";
import DiscountBanner from "@/components/DiscountBanner";
import LatestNews from "@/components/LatestNews";
import Testimonials from "@/components/Testimonials";
import LogosAndInstagram from "@/components/LogosAndInstagram";
import NewsletterAndFooter from "@/components/NewsletterAndFooter";
import {
  POPULAR_PRODUCTS,
  FEATURED_PRODUCTS,
  ProductItem,
} from "@/data/homepageData";

export default function HomePage() {
  const [cartCount, setCartCount] = useState(2);
  const [cartTotal, setCartTotal] = useState(57.0);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddToCart = (product: ProductItem) => {
    setCartCount((prev) => prev + 1);
    setCartTotal((prev) => Number((prev + product.price).toFixed(2)));
    setToastMessage(`${product.name} added to cart`);
    setTimeout(() => setToastMessage(null), 2200);
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredPopularProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return POPULAR_PRODUCTS;
    return POPULAR_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <HeroSection />

        <PopularCategories />

        {/* Popular Products */}
        <section id="popular-products" className="pb-[60px]">
          <div className="ecobazar-container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A]">
                Popular Products
              </h2>
              <Link
                href="#popular-products"
                className="inline-flex items-center gap-3 text-[16px] font-medium text-[#00B207] hover:text-[#2C742F] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {filteredPopularProducts.length === 0 ? (
              <div className="py-12 text-center text-[#666666] border border-[#E6E6E6] rounded-[8px]">
                No products found matching &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {filteredPopularProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <PromoBanners />

        <HotDeals
          wishlistIds={wishlistIds}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />

        <DiscountBanner />

        {/* Featured Products */}
        <section id="featured-products" className="pb-[60px]">
          <div className="ecobazar-container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A]">
                Featured Products
              </h2>
              <Link
                href="#popular-products"
                className="inline-flex items-center gap-3 text-[16px] font-medium text-[#00B207] hover:text-[#2C742F] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {FEATURED_PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          </div>
        </section>

        <LatestNews />

        <Testimonials />

        <LogosAndInstagram />
      </main>

      <NewsletterAndFooter />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#002603] text-white text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
