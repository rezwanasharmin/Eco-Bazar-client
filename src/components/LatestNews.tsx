import React from "react";
import Link from "next/link";
import { ArrowRight, Tag, User, MessageSquare } from "lucide-react";
import { LATEST_NEWS } from "@/data/homepageData";

export default function LatestNews() {
  return (
    <section id="latest-news" className="pb-[60px]">
      <div className="ecobazar-container">
        <h2 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-[#1A1A1A] text-center mb-8">
          Latest News
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LATEST_NEWS.map((post) => (
            <article
              key={post.id}
              className={`group rounded-[8px] bg-white overflow-hidden transition-all duration-200 border ${
                post.active
                  ? "border-transparent shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
                  : "border-[#E6E6E6] hover:border-transparent hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
              }`}
            >
              {/* Image + Date Badge */}
              <div className="relative h-[324px] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6 w-[58px] h-[58px] rounded-[4px] bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="text-[20px] font-medium leading-[1.2] text-[#1A1A1A]">
                    {post.day}
                  </span>
                  <span className="text-[12px] font-medium uppercase tracking-[0.03em] text-[#808080]">
                    {post.month}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-4 text-[14px] text-[#4D4D4D] mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-[#B3B3B3]" strokeWidth={1.6} />
                    <span>{post.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#B3B3B3]" strokeWidth={1.6} />
                    <span>{post.author}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare
                      className="w-4 h-4 text-[#B3B3B3]"
                      strokeWidth={1.6}
                    />
                    <span>{post.comments} Comments</span>
                  </span>
                </div>

                <h3
                  className={`text-[18px] font-medium leading-[1.5] mb-5 transition-colors ${
                    post.active
                      ? "text-[#2C742F]"
                      : "text-[#1A1A1A] group-hover:text-[#2C742F]"
                  }`}
                >
                  {post.title}
                </h3>

                <Link
                  href="#latest-news"
                  className="inline-flex items-center gap-3 text-[16px] font-semibold text-[#00B207] hover:text-[#2C742F] transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
