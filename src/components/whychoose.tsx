"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Cpu,
  Laptop,
  Monitor,
  Building2,
  Layers,
  ArrowRight,
} from "lucide-react";
import HomeSeoSection from "./homeSeoSection";

export default function WhyChoose() {
  return (
    <>
      <section className="py-12 md:py-16 px-4 md:px-12 lg:px-20 bg-gradient-to-b from-slate-50/70 via-white to-orange-50/30">
        {/* Section 1: H1 Hero Showcase */}
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden bg-gradient-to-br from-white via-orange-50/40 to-amber-50/50 border border-orange-100 rounded-3xl p-6 md:p-10 lg:p-12 shadow-sm">
            {/* <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"> */}
            <div className="lg:col-span-7 text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 text-orange-700 text-xs md:text-sm font-semibold mb-5">
                <ShieldCheck className="w-4 h-4" />
                <span>FTDS Hardware • Chennai</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-gray-900 leading-tight mb-5">
                Refurbished Laptops &amp; Desktops in Chennai with 12-Month Warranty
              </h1>

              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                FTDS Hardware supplies professionally tested refurbished laptops, desktops and computer systems through wholesale and retail sales. Each device undergoes a multi-point quality inspection to check its working condition before sale. Customers can explore available brands and configurations based on their requirements and budget. With a 12-month warranty and quality checks, find reliable Refurbished laptops in Chennai for personal, business and professional use.
              </p>
            </div>

            <div className="lg:col-span-5">
              {/* <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white/80 bg-white group">
                  <Image
                    src="/assets/lap.webp"
                    alt="Refurbished Laptops & Desktops in Chennai with 12-Month Warranty"
                    width={600}
                    height={420}
                    className="w-full h-64 sm:h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div> */}
            </div>
            {/* </div> */}
          </div>
        </div>

        {/* Section 2: H2 + 4 Use-Case Cards */}
        <div className="max-w-7xl mx-auto mt-12">
          <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-10 lg:p-12 shadow-sm">
            <div className="max-w-4xl mx-auto text-center mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Choose Certified Refurbished Laptops and Desktops in Chennai for work
              </h2>

              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                Choosing a computer starts with your software needs, mobility and budget. FTDS Hardware deals in Dell, HP, Lenovo, Acer and ASUS systems. Depending on stock, options may include Intel Core and AMD Ryzen models, SSD refurbished laptops and business-class devices. Compare available configurations to find Refurbished laptops Chennai for your requirements before making your purchase decision.
              </p>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
              <li className="flex items-start gap-4 bg-slate-50/80 hover:bg-orange-50/40 border border-gray-200/80 rounded-2xl p-5 transition-colors">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <p className="text-gray-700 text-base leading-relaxed">
                  <span className="font-semibold text-gray-900">Study and home use:</span> Browsing, documents, online learning and everyday tasks.
                </p>
              </li>

              <li className="flex items-start gap-4 bg-slate-50/80 hover:bg-orange-50/40 border border-gray-200/80 rounded-2xl p-5 transition-colors">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-orange-100/80 text-orange-600 flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <p className="text-gray-700 text-base leading-relaxed">
                  <span className="font-semibold text-gray-900">Office productivity:</span> Spreadsheets, presentations, multitasking and video calls.
                </p>
              </li>

              <li className="flex items-start gap-4 bg-slate-50/80 hover:bg-orange-50/40 border border-gray-200/80 rounded-2xl p-5 transition-colors">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-purple-100/80 text-purple-600 flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <p className="text-gray-700 text-base leading-relaxed">
                  <span className="font-semibold text-gray-900">Professional workloads:</span> Compatibility with business applications and specialist software.
                </p>
              </li>

              <li className="flex items-start gap-4 bg-slate-50/80 hover:bg-orange-50/40 border border-gray-200/80 rounded-2xl p-5 transition-colors">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center">
                  <Laptop className="w-5 h-5" />
                </div>
                <p className="text-gray-700 text-base leading-relaxed">
                  <span className="font-semibold text-gray-900">Portability:</span> Screen size, weight, battery condition and connectivity for mobile use.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3 & 4: Two-Column Feature Cards */}
        <div className="max-w-7xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section 3: H2 */}
          <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mb-5">
                <Laptop className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                Choose certified Refurbished laptops in Chennai for work requirements
              </h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                FTDS Hardware helps buyers find suitable Refurbished laptops in Chennai based on their work needs and budget. Explore available models of{" "}
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 underline decoration-orange-300 underline-offset-4 font-semibold"
                >
                  used laptops in Chennai
                  <ArrowRight className="w-4 h-4" />
                </Link>{" "}
                for personal and professional use.
              </p>
            </div>
          </div>

          {/* Section 4: H2 */}
          <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                Choosing Refurbished desktops in Chennai for business requirements
              </h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                FTDS Hardware offers refurbished desktops for business workstations, accounting and administrative operations. Businesses can enquire about available models and bulk quantities to suit their workplace needs and budget.
              </p>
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

            <div className="lg:col-span-7 space-y-6">
              {/* Section 5: H2 */}
              <div className="bg-slate-50/80 border border-gray-200/70 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                    Choose Refurbished Laptops in Chennai for a Productive Workspace
                  </h2>
                </div>
                <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                  FTDS Hardware offers refurbished office desktops, All-in-One computers and workstation computers for business and professional workspace needs, subject to availability.
                </p>
              </div>

              {/* Section 6: H2 */}
              <div className="bg-slate-50/80 border border-gray-200/70 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                    Compare Certified Refurbished laptops &amp; desktops in Chennai for office
                  </h2>
                </div>
                <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                  FTDS Hardware helps businesses compare Certified Refurbished desktops in Chennai based on office applications, connectivity and workplace needs. Explore suitable laptop and desktop options for your team&apos;s daily operations.
                </p>
              </div>
            </div>
          </div>
        </div>

        <HomeSeoSection />
      </section>
    </>
  );
}
