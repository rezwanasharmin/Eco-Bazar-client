"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ChevronDown,
  Search,
  Heart,
  ShoppingBag,
  PhoneCall,
} from "lucide-react";

interface HeaderProps {
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function Header({
  cartCount,
  cartTotal,
  wishlistCount,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [language, setLanguage] = useState("Eng");
  const [currency, setCurrency] = useState("USD");

  return (
    <header className="w-full bg-white">
      {/* Top Bar */}
      <div className="border-b border-[#E6E6E6] bg-white">
        <div className="ecobazar-container flex flex-wrap items-center justify-between py-3 text-[12px] leading-[1.3] text-[#666666] gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#666666] shrink-0" strokeWidth={1.5} />
            <span>Store Location: Lincoln- 344, Illinois, Chicago, USA</span>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-4 border-r border-[#E6E6E6] pr-5">
              <button
                type="button"
                onClick={() => setLanguage(language === "Eng" ? "Bn" : "Eng")}
                className="flex items-center gap-1 hover:text-[#1A1A1A] transition-colors cursor-pointer"
              >
                <span>{language}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setCurrency(currency === "USD" ? "BDT" : "USD")}
                className="flex items-center gap-1 hover:text-[#1A1A1A] transition-colors cursor-pointer"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            <div className="flex items-center gap-1">
              <Link href="#signin" className="hover:text-[#00B207] transition-colors">
                Sign In
              </Link>
              <span>/</span>
              <Link href="#signup" className="hover:text-[#00B207] transition-colors">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Header */}
      <div className="ecobazar-container flex flex-wrap items-center justify-between py-6 gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M16.0001 27.9999C16.0001 27.9999 26.6667 23.9999 26.6667 12.6666C26.6667 6.66659 22.0001 3.99992 16.0001 3.99992C16.0001 3.99992 15.6667 11.9999 16.0001 27.9999Z"
              fill="#00B207"
            />
            <path
              d="M15.9999 27.9999C15.9999 27.9999 5.33325 23.9999 5.33325 12.6666C5.33325 6.66659 9.99992 3.99992 15.9999 3.99992C15.9999 3.99992 16.3333 11.9999 15.9999 27.9999Z"
              fill="#84D187"
            />
            <path
              d="M16 10V28"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[32px] font-medium tracking-[-0.03em] leading-[38px] text-[#002603]">
            Ecobazar
          </span>
        </Link>

        {/* Search Bar */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center w-full max-w-[498px] h-[45px] border border-[#E6E6E6] rounded-[6px] overflow-hidden focus-within:border-[#00B207] transition-colors"
        >
          <div className="flex items-center gap-2 pl-4 pr-2 flex-1">
            <Search className="w-5 h-5 text-[#1A1A1A] shrink-0" strokeWidth={1.75} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search"
              className="w-full text-[15px] text-[#1A1A1A] placeholder-[#808080] outline-none bg-transparent"
            />
          </div>
          <button
            type="submit"
            className="h-full px-6 bg-[#00B207] hover:bg-[#2C742F] text-white text-[14px] font-semibold transition-colors cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        {/* Wishlist & Cart */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            aria-label="Wishlist"
            className="relative p-1 text-[#1A1A1A] hover:text-[#00B207] transition-colors cursor-pointer"
          >
            <Heart className="w-7 h-7" strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-[#2C742F] text-white text-[10px] font-medium flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <div className="w-[1px] h-6 bg-[#CCCCCC]" />

          <button
            type="button"
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag
                className="w-7 h-7 text-[#1A1A1A] group-hover:text-[#00B207] transition-colors"
                strokeWidth={1.5}
              />
              <span className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full bg-[#2C742F] text-white text-[10px] font-medium flex items-center justify-center border border-white">
                {cartCount}
              </span>
            </div>
            <div className="leading-tight">
              <div className="text-[11px] text-[#4D4D4D]">Shopping cart:</div>
              <div className="text-[14px] font-medium text-[#1A1A1A]">
                ${cartTotal.toFixed(2)}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="w-full bg-[#333333] text-[#999999]">
        <div className="ecobazar-container flex flex-wrap items-center justify-between min-h-[60px] py-2 gap-4">
          <ul className="flex flex-wrap items-center gap-8 text-[14px] font-medium">
            <li>
              <Link
                href="/"
                className="flex items-center gap-1 text-white hover:text-[#00B207] transition-colors"
              >
                <span>Home</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
            </li>
            <li>
              <Link
                href="#popular-products"
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>Shop</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
            </li>
            <li>
              <Link
                href="#hot-deals"
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>Pages</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
            </li>
            <li>
              <Link
                href="#latest-news"
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>Blog</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
            </li>
            <li>
              <Link href="#testimonials" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="#footer" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>

          <a
            href="tel:2195550114"
            className="flex items-center gap-2 text-white text-[14px] font-medium hover:text-[#84D187] transition-colors"
          >
            <PhoneCall className="w-5 h-5" strokeWidth={1.5} />
            <span>(219) 555-0114</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
