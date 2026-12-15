"use client";
import Image from "next/image";
import { GraduationCap, Building2, Cpu, Laptop, CheckCircle2 } from "lucide-react";
import HomeSeoSection from "./homeSeoSection";

export default function WhyChoose() {
  const useCases = [
    {
      title: "Study and home use",
      desc: "Browsing, documents, online learning and everyday tasks.",
      icon: GraduationCap,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
    },
    {
      title: "Office productivity",
      desc: "Spreadsheets, presentations, multitasking and video calls.",
      icon: Building2,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-100",
    },
    {
      title: "Professional workloads",
      desc: "Compatibility with business applications and specialist software.",
      icon: Cpu,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-100",
    },
    {
      title: "Portability",
      desc: "Screen size, weight, battery condition and connectivity for mobile use.",
      icon: Laptop,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-100",
    },
  ];

  const brandTags = ["Dell", "HP", "Lenovo", "Acer", "ASUS"];
  const configTags = ["Intel Core", "AMD Ryzen", "SSD Storage", "Business-Class Devices"];

  return (
    <>
      <section className="py-12 px-4 md:px-12 lg:px-20">
        {/* Section 1: H1 */}
        <div className="max-w-7xl mx-auto text-center">


          <h1 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-gray-900 leading-tight mb-5">
            Refurbished Laptops &amp; Desktops in Chennai with 12-Month Warranty
          </h1>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            FTDS Hardware supplies professionally tested refurbished laptops, desktops and computer systems through wholesale and retail sales. Each device undergoes a multi-point quality inspection to check its working condition before sale. Customers can explore available brands and configurations based on their requirements and budget. With a 12-month warranty and quality checks, find reliable Refurbished laptops in Chennai for personal, business and professional use.
          </p>
        </div>

        {/* Section 2: H2 */}
        <div className="max-w-7xl mx-auto text-center mt-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Choose Certified Refurbished Laptops and Desktops in Chennai for work
          </h2>

          <div className="relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl p-6 md:p-10 mt-4 lg:p-12 text-left">
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8 text-center max-w-4xl mx-auto">
              Choosing a computer starts with your software needs, mobility and budget. Compare available configurations to find Refurbished laptops Chennai for your requirements before making your purchase decision.
            </p>

            {/* Brands & Stock Highlights Box */}
            <div className="bg-gradient-to-r from-gray-50 via-blue-50/40 to-gray-50 border border-gray-200/80 rounded-2xl p-5 md:p-6 mb-8">
              <p className="text-gray-800 font-medium text-base md:text-lg mb-4 text-center">
                FTDS Hardware deals in Dell, HP, Lenovo, Acer and ASUS systems. Depending on stock, options may include Intel Core and AMD Ryzen models, SSD refurbished laptops and business-class devices.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
                {brandTags.map((brand) => (
                  <span
                    key={brand}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold bg-white border border-gray-200 text-gray-800 shadow-sm"
                  >
                    {brand}
                  </span>
                ))}
                <span className="text-gray-300 hidden sm:inline">|</span>
                {configTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200/70"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 5 & 6: Visual Showcase + Workspace Cards */}
        <div className="max-w-7xl mx-auto mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-gray-200/90 rounded-3xl p-6 md:p-10 shadow-sm">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100 group">
                <Image
                  src="/assets/about/1.webp"
                  alt="Refurbished laptops and desktops showroom in Chennai"
                  width={600}
                  height={450}
                  className="w-full h-64 sm:h-80 lg:h-[360px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Section 5 & 6: Visual Showcase + Workspace Cards */}
            <div className="max-w-7xl mx-auto mt-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-gray-200/90 rounded-3xl p-6 md:p-10 shadow-sm">
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100 group">
                    <Image
                      src="/assets/about/1.webp"
                      alt="Refurbished laptops and desktops showroom in Chennai"
                      width={600}
                      height={450}
                      className="w-full h-64 sm:h-80 lg:h-[360px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* 4 Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {useCases.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        className={`relative bg-white/90 backdrop-blur-md border ${item.borderColor} rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
                      >
                        <div>
                          <div
                            className={`w-12 h-12 rounded-xl ${item.bgColor} flex items-center justify-center ${item.color} mb-4`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <h3 className="text-lg font-bold text-gray-800 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <HomeSeoSection />
      </section>
    </>
  );
}
