"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function NewsletterAndFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="footer">
      {/* Subscribe our Newsletter */}
      <div className="bg-[#F7F7F7] py-10">
        <div className="ecobazar-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-[448px]">
            <h2 className="text-[24px] font-semibold leading-[1.5] text-[#1A1A1A]">
              Subscribe our Newsletter
            </h2>
            <p className="text-[14px] leading-[1.5] text-[#999999] mt-1">
              Pellentesque eu nibh eget mauris congue mattis mattis nec tellus.
              Phasellus imperdiet elit eu magna.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 w-full lg:w-auto">
            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-white border border-[#E6E6E6] rounded-[46px] h-[52px] w-full sm:w-[492px] overflow-hidden pl-6"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  subscribed ? "Subscribed! Thank you." : "Your email address"
                }
                className="flex-1 text-[16px] text-[#1A1A1A] placeholder-[#808080] outline-none bg-transparent pr-3"
              />
              <button
                type="submit"
                className="h-full px-10 bg-[#00B207] hover:bg-[#2C742F] text-white text-[16px] font-semibold rounded-[43px] transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#00B207] text-white flex items-center justify-center text-[15px] font-semibold hover:bg-[#2C742F] transition-colors"
              >
                f
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full text-[#4D4D4D] hover:bg-[#00B207] hover:text-white flex items-center justify-center text-[15px] font-semibold transition-colors"
              >
                𝕏
              </a>
              <a
                href="#pinterest"
                aria-label="Pinterest"
                className="w-10 h-10 rounded-full text-[#4D4D4D] hover:bg-[#00B207] hover:text-white flex items-center justify-center text-[15px] font-semibold transition-colors"
              >
                P
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full text-[#4D4D4D] hover:bg-[#00B207] hover:text-white flex items-center justify-center text-[14px] font-semibold transition-colors"
              >
                IG
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <div className="bg-[#1A1A1A] text-[#999999] pt-[60px]">
        <div className="ecobazar-container pb-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[336px_1fr_1fr_1fr_1fr] gap-10">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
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
              </svg>
              <span className="text-[32px] font-medium tracking-[-0.03em] leading-[38px] text-white">
                Ecobazar
              </span>
            </Link>

            <p className="text-[14px] leading-[1.5] text-[#808080] mb-4">
              Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis
              dui, eget bibendum magna congue nec.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-[14px] text-white">
              <a
                href="tel:2195550114"
                className="font-medium border-b-2 border-[#20B526] pb-1 hover:text-[#84D187] transition-colors"
              >
                (219) 555-0114
              </a>
              <span className="text-[#808080]">or</span>
              <a
                href="mailto:Proxy@gmail.com"
                className="font-medium border-b-2 border-[#20B526] pb-1 hover:text-[#84D187] transition-colors"
              >
                Proxy@gmail.com
              </a>
            </div>
          </div>

          {/* My Account */}
          <div>
            <h3 className="text-[16px] font-medium text-white mb-5">
              My Account
            </h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <Link href="#account" className="hover:text-white transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="#orders" className="hover:text-white transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <Link href="#cart" className="text-white hover:text-[#00B207] transition-colors">
                  Shoping Cart
                </Link>
              </li>
              <li>
                <Link href="#wishlist" className="hover:text-white transition-colors">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Helps */}
          <div>
            <h3 className="text-[16px] font-medium text-white mb-5">Helps</h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <Link href="#contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#faqs" className="hover:text-white transition-colors">
                  Faqs
                </Link>
              </li>
              <li>
                <Link href="#terms" className="hover:text-white transition-colors">
                  Terms &amp; Condition
                </Link>
              </li>
              <li>
                <Link href="#privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Proxy */}
          <div>
            <h3 className="text-[16px] font-medium text-white mb-5">Proxy</h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <Link href="#about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#popular-products" className="hover:text-white transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="#featured-products" className="hover:text-white transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link href="#track" className="hover:text-white transition-colors">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[16px] font-medium text-white mb-5">
              Categories
            </h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <Link href="#popular-products" className="hover:text-white transition-colors">
                  Fruit &amp; Vegetables
                </Link>
              </li>
              <li>
                <Link href="#popular-products" className="hover:text-white transition-colors">
                  Meat &amp; Fish
                </Link>
              </li>
              <li>
                <Link href="#popular-products" className="hover:text-white transition-colors">
                  Bread &amp; Bakery
                </Link>
              </li>
              <li>
                <Link href="#popular-products" className="hover:text-white transition-colors">
                  Beauty &amp; Health
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Payment Badges */}
        <div className="ecobazar-container border-t border-[#333333] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14px] text-[#808080]">
            Ecobazar eCommerce © 2021. All Rights Reserved
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-[5px] border border-[#333333] bg-[#1A1A1A] text-white text-[11px] font-medium">
               Pay
            </span>
            <span className="px-2.5 py-1 rounded-[5px] border border-[#333333] bg-[#1A1A1A] text-white text-[11px] font-bold tracking-wider">
              VISA
            </span>
            <span className="px-2.5 py-1 rounded-[5px] border border-[#333333] bg-[#1A1A1A] text-white text-[11px] font-semibold">
              DISCOVER
            </span>
            <span className="px-2.5 py-1 rounded-[5px] border border-[#333333] bg-[#1A1A1A] text-white text-[11px] font-semibold flex items-center gap-1">
              <span className="inline-flex">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] -ml-1 inline-block" />
              </span>
            </span>
            <span className="px-2.5 py-1 rounded-[5px] border border-[#333333] bg-[#1A1A1A] text-white text-[10px] leading-tight font-medium">
              🔒 Secure <span className="font-bold">Payment</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
