"use client";
{/* ===================== READ MORE SECTION ===================== */ }
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ShoppingBag,
    ClipboardCheck,
    Cpu,
    MemoryStick,
    HardDrive,
    Laptop,
    Monitor,
    ArrowUpRight,
    User,
    Store,
    Building2,
    Package,
    ShieldCheck,
    MapPin,
    Mail,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    ArrowRight,
} from "lucide-react";

export default function HomeSeoSection() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Collapsible Info Section */}
            <div className="pt-10 pb-4">
                <div className="max-w-7xl mx-auto">
                    {/* HIDDEN CONTENT */}
                    <div
                        className={`transition-all duration-500 overflow-hidden ${open ? "max-h-[16000px] mt-4" : "max-h-0"
                            }`}
                    >
                        <section className="py-4 md:py-8 space-y-10">
                            {/* Section 7 & 8: Two-Column Feature Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Section 7: H3 */}
                                <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mb-5">
                                        <ShoppingBag className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl md:text-[1.65rem] font-bold text-gray-900 mb-4 leading-snug">
                                        Purchases with Certified Refurbished &amp; Second Hand Laptops in Chennai
                                    </h3>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware supports business bulk purchases with Certified Refurbished laptops in Chennai and wholesale options for Second Hand Laptops in Chennai. Enquire about available models and quantities to match your organisational needs and budget.
                                    </p>
                                </div>

                                {/* Section 8: H3 */}
                                <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                                        <ClipboardCheck className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl md:text-[1.65rem] font-bold text-gray-900 mb-4 leading-snug">
                                        Review Certified Refurbished desktops in Chennai before ordering
                                    </h3>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware helps buyers assess Certified Refurbished desktops in Chennai by checking physical condition, office equipment compatibility and intended usage before purchase.
                                    </p>
                                </div>
                            </div>

                            {/* Section 9: H3 Inspection Checklist with Image */}
                            <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-10 shadow-sm">
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                    <div className="lg:col-span-8">
                                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                                            What to inspect before choosing Bulk Refurbished Computers Chennai
                                        </h3>
                                        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
                                            Review these points before looking at price:
                                        </p>

                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                            <li className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4">
                                                <Cpu className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                                                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    <span className="font-semibold text-gray-900">Processor:</span> Verify the exact model and generation, not only the Intel Core or AMD Ryzen family.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4">
                                                <MemoryStick className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                                                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    <span className="font-semibold text-gray-900">Memory:</span> Select RAM capacity that suits your software and multitasking needs.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4">
                                                <HardDrive className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                                                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    <span className="font-semibold text-gray-900">Storage:</span> Check SSD or hard-drive type, capacity and working condition.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4">
                                                <Laptop className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                                                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    <span className="font-semibold text-gray-900">Laptop condition:</span> Examine the display, keyboard, touchpad, hinges, ports and battery.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4">
                                                <Monitor className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-1" />
                                                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    <span className="font-semibold text-gray-900">Desktop compatibility:</span> Check monitor outputs, USB ports, network connections and expansion options.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4">
                                                <ArrowUpRight className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                                                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    <span className="font-semibold text-gray-900">Upgrade potential:</span> Confirm which memory or storage upgrades the specific model supports.
                                                </span>
                                            </li>
                                        </ul>

                                        <div className="bg-orange-50/70 border border-orange-100 rounded-2xl p-4 md:p-5">
                                            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                                When comparing Used computers in Chennai, ask FTDS Hardware about inspection findings, repairs and each unit&apos;s condition before ordering.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-4">
                                        <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100 group">
                                            <Image
                                                src="/assets/about/3.webp"
                                                alt="Refurbished laptops and desktops inspection in Chennai"
                                                width={500}
                                                height={560}
                                                className="w-full h-72 sm:h-80 lg:h-[440px] object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 10: H3 Wholesale & Retail */}
                            <div className="py-4 md:py-8">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                                    {/* LEFT CONTENT */}
                                    <div>
                                        <h3 className="text-2xl sm:text-3xl md:text-[2rem] font-bold text-gray-900 leading-tight">
                                            Wholesale &amp; retail for Refurbished laptops &amp; desktops in Chennai
                                        </h3>

                                        <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed max-w-xl">
                                            FTDS Hardware caters to different customer requirements through retail sales and wholesale supply, depending on stock availability.
                                        </p>

                                        <div className="mt-6 md:mt-8 space-y-3.5">
                                            {[
                                                {
                                                    num: "01",
                                                    title: "Individual buyers",
                                                    desc: "Systems for education, personal use and professional work.",
                                                    badgeBg: "bg-blue-500",
                                                },
                                                {
                                                    num: "02",
                                                    title: "Small businesses",
                                                    desc: "Computers for accounting, administration and everyday business activities.",
                                                    badgeBg: "bg-purple-500",
                                                },
                                                {
                                                    num: "03",
                                                    title: "Corporate and institutional buyers",
                                                    desc: "Bulk supply based on employee requirements and organisational needs.",
                                                    badgeBg: "bg-emerald-500",
                                                },
                                                {
                                                    num: "04",
                                                    title: "Trade buyers",
                                                    desc: "Wholesale opportunities for resellers based on available stock.",
                                                    badgeBg: "bg-orange-500",
                                                },
                                            ].map(({ num, title, desc, badgeBg }) => (
                                                <div
                                                    key={num}
                                                    className="flex gap-4 items-center bg-slate-50/50 border border-gray-200/70 rounded-2xl p-4 md:p-5"
                                                >
                                                    <div
                                                        className={`flex-shrink-0 w-9 h-9 rounded-lg ${badgeBg} text-white flex items-center justify-center font-semibold text-xs md:text-sm`}
                                                    >
                                                        {num}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-base font-semibold text-gray-900">
                                                            {title}
                                                        </h4>
                                                        <p className="text-gray-600 mt-1 text-xs md:text-sm leading-relaxed">
                                                            {desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-5 bg-amber-50/30 border border-amber-200/70 rounded-2xl p-4 md:p-5">
                                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                                Customers looking for refurbished laptops Chennai can enquire with their preferred brands, quantities and budgets. Businesses can also explore refurbished desktops in Chennai for their workplace needs.
                                            </p>
                                        </div>
                                    </div>

                                    {/* RIGHT CONTENT */}
                                    <div className="space-y-6 mt-6 lg:mt-0">
                                        <div className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
                                            <Image
                                                src="/assets/lap.webp"
                                                alt="Refurbished Laptops & Desktops in Chennai"
                                                width={600}
                                                height={600}
                                                className="w-full h-auto object-cover"
                                            />
                                        </div>

                                        <div className="bg-white border border-gray-200/80 rounded-2xl p-6 md:p-8">
                                            <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                                                Trusted for Refurbished IT Solutions
                                            </h4>
                                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                                FTDS Hardware serves students, professionals and enterprises with refurbished IT solutions across Chennai for everyday work, business tasks and varied computing needs.
                                            </p>

                                            <div className="border-t border-gray-100 mt-6 pt-5 grid grid-cols-3 gap-4 text-center">
                                                <div>
                                                    <p className="text-xl md:text-2xl font-bold text-orange-500">10K+</p>
                                                    <p className="text-[11px] md:text-xs text-gray-500 mt-1">Systems Sold</p>
                                                </div>
                                                <div>
                                                    <p className="text-xl md:text-2xl font-bold text-gray-900">12+</p>
                                                    <p className="text-[11px] md:text-xs text-gray-500 mt-1">Years Experience</p>
                                                </div>
                                                <div>
                                                    <p className="text-xl md:text-2xl font-bold text-emerald-600">98%</p>
                                                    <p className="text-[11px] md:text-xs text-gray-500 mt-1">Satisfaction</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 11 & 12: Testing/Warranty + Showroom Banner */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                                {/* Section 11: H3 */}
                                <div className="lg:col-span-7 bg-white border border-gray-200/90 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-center">
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                                            <ShieldCheck className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
                                            Why Testing and Warranty Matter for Refurbished Laptops Chennai
                                        </h3>
                                    </div>
                                    <div className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed">
                                        <p>
                                            Buying refurbished equipment involves more than comparing prices. FTDS Hardware reports that its systems undergo professional testing, certification and multi-point inspection before sale, helping buyers assess product condition and reliability.
                                        </p>
                                        <p>
                                            Applicable products come with a 12-month warranty, subject to individual coverage and service terms. Customers should review the warranty conditions and keep their purchase invoice for future reference.
                                        </p>
                                        <p>
                                            With over 12 years of experience and more than 10,000 systems sold, FTDS Hardware provides buyers with an established business background when exploring refurbished computer solutions. Always review the specifications and condition of the selected unit before purchasing.
                                        </p>
                                    </div>
                                </div>

                                {/* Section 12: H3 + Image */}
                                <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-3xl overflow-hidden shadow-sm flex flex-col">
                                    <div className="relative h-56 sm:h-64 w-full overflow-hidden group">
                                        <Image
                                            src="/assets/about/banner.webp"
                                            alt="FTDS Hardware refurbished laptops shop in Chennai"
                                            width={600}
                                            height={340}
                                            className=" object-cover group-hover:scale-105 transition-transform duration-500"
                                        // className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                                        <div className="flex items-center gap-2.5 mb-3">
                                            <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                                                What to check when visiting a Refurbished laptops Chennai
                                            </h3>
                                        </div>
                                        <div className="space-y-3 text-gray-700 text-base leading-relaxed">
                                            <p>
                                                Before choosing a laptop, ask the Refurbished laptops shop in Chennai about its specifications, battery condition and warranty coverage.
                                            </p>
                                            <p>
                                                FTDS Hardware supplies refurbished IT hardware from established manufacturers, helping buyers explore options for different computing needs. Check the available models, configurations and current prices to make an informed purchase.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 13: H3 + H4 Subsections */}
                            <div className="bg-white border border-gray-200/90 rounded-3xl p-6 md:p-10 shadow-sm">
                                <div className="text-center max-w-3xl mx-auto mb-8">
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                                        Plan team purchases with bulk refurbished computers in Chennai
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-6">
                                    <div className="bg-slate-50/90 border border-gray-200/80 rounded-2xl p-6 hover:border-orange-200 transition-colors">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white font-bold text-sm mb-4">
                                            01
                                        </span>
                                        <h4 className="text-xl font-bold text-gray-900 mb-3">
                                            Compare certified refurbished computers in Chennai for office teams
                                        </h4>
                                        <p className="text-gray-700 text-base leading-relaxed">
                                            FTDS Hardware offers refurbished computers in Chennai for office teams, with options for accounting, reception and administrative work. Businesses can explore suitable systems for their workplace requirements.
                                        </p>
                                    </div>

                                    <div className="bg-slate-50/90 border border-gray-200/80 rounded-2xl p-6 hover:border-orange-200 transition-colors">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white font-bold text-sm mb-4">
                                            02
                                        </span>
                                        <h4 className="text-xl font-bold text-gray-900 mb-3">
                                            Prepare requirements for Refurbished computers &amp; laptops Chennai
                                        </h4>
                                        <p className="text-gray-700 text-base leading-relaxed">
                                            Businesses planning bulk purchases can enquire with FTDS Hardware about matching models, available quantities, upgraded refurbished computers, refurbished workstation computers and desktop computer systems. Explore{" "}
                                            <Link
                                                href="/categories"
                                                className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 underline decoration-orange-300 underline-offset-4 font-semibold"
                                            >
                                                Second Hand computers in Chennai
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>{" "}
                                            to discuss suitable options for larger business requirements.
                                        </p>
                                    </div>

                                    <div className="bg-slate-50/90 border border-gray-200/80 rounded-2xl p-6 hover:border-orange-200 transition-colors">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white font-bold text-sm mb-4">
                                            03
                                        </span>
                                        <h4 className="text-xl font-bold text-gray-900 mb-3">
                                            Consider Certified Refurbished Desktops in Chennai for practical value
                                        </h4>
                                        <p className="text-gray-700 text-base leading-relaxed">
                                            FTDS Hardware offers Certified Refurbished desktops in Chennai for everyday tasks, office work and billing. Buyers can review system condition, software compatibility and warranty details before choosing a suitable computer.
                                        </p>
                                    </div>

                                    <div className="bg-slate-50/90 border border-gray-200/80 rounded-2xl p-6 hover:border-orange-200 transition-colors">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white font-bold text-sm mb-4">
                                            04
                                        </span>
                                        <h4 className="text-xl font-bold text-gray-900 mb-3">
                                            What to consider for Best Second Hand &amp; Refurbished Laptops in Chennai
                                        </h4>
                                        <p className="text-gray-700 text-base leading-relaxed">
                                            Before choosing a laptop, consider your software needs, future upgrade options and after-sales support. FTDS Hardware helps buyers explore available models that balance everyday performance and budget, making it easier to select a suitable system without paying for unnecessary features.
                                        </p>
                                    </div>
                                </div>

                                {/* H4 Contact & Store Visit Banner */}
                                <div className="bg-gradient-to-r from-orange-50 via-amber-50/60 to-white border border-orange-200/80 rounded-2xl p-6 md:p-8 text-left">
                                    {/* <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"> */}
                                    <div className="lg:col-span-8">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center flex-shrink-0">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            <h4 className="text-xl md:text-2xl font-bold text-gray-900">
                                                Visit a Certified Refurbished laptops in Chennai for product enquiries
                                            </h4>
                                        </div>
                                        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-3">
                                            FTDS Hardware is located at New No. 46, Old No. 45, First Floor (North Side), Giri Road, T. Nagar, Chennai – 600017. For current stock, pricing, warranty details or bulk orders, contact the team at{" "}
                                            <a
                                                href="mailto:ftdigitalsolution777@gmail.com"
                                                className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 underline decoration-orange-300 underline-offset-4 font-semibold break-all"
                                            >
                                                <Mail className="w-4 h-4 flex-shrink-0" />
                                                ftdigitalsolution777@gmail.com
                                            </a>{" "}
                                            for refurbished laptops chennai
                                        </p>
                                        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                            Share your preferred brand, software needs and budget to identify suitable systems.
                                        </p>
                                    </div>

                                    {/* <div className="lg:col-span-4">
                                            <div className="rounded-xl overflow-hidden shadow-sm border border-orange-100">
                                                <Image
                                                    src="/assets/banner-2.webp"
                                                    alt="FTDS Hardware Store T. Nagar Chennai"
                                                    width={500}
                                                    height={300}
                                                    className="w-full h-44 object-cover"
                                                />
                                            </div>
                                        </div> */}
                                    {/* </div> */}
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* READ MORE / LESS BUTTON */}
                    <div className="mt-4 text-center">
                        <button
                            onClick={() => setOpen(!open)}
                            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:from-orange-700 hover:to-orange-600 transition-all cursor-pointer"
                        >
                            <span>{open ? "Read Less" : "Read More"}</span>
                            {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                    </div>
                </div >
            </div >
        </>
    );
}
