"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Laptop,
    Monitor,
    Briefcase,
    GitCompare,
    ShoppingBag,
    ClipboardCheck,
    Cpu,
    MemoryStick,
    HardDrive,
    ArrowUpRight,
    ShieldCheck,
    CheckCircle2,
    MapPin,
    ChevronDown,
    ChevronUp,
    Building2,
} from "lucide-react";

export default function HomeSeoSection() {
    const [open, setOpen] = useState(false);

    const inspectionPoints = [
        {
            label: "Processor",
            desc: "Verify the exact model and generation, not only the Intel Core or AMD Ryzen family.",
            icon: Cpu,
            iconColor: "text-blue-600",
        },
        {
            label: "Memory",
            desc: "Select RAM capacity that suits your software and multitasking needs.",
            icon: MemoryStick,
            iconColor: "text-purple-600",
        },
        {
            label: "Storage",
            desc: "Check SSD or hard-drive type, capacity and working condition.",
            icon: HardDrive,
            iconColor: "text-emerald-600",
        },
        {
            label: "Laptop condition",
            desc: "Examine the display, keyboard, touchpad, hinges, ports and battery.",
            icon: Laptop,
            iconColor: "text-orange-600",
        },
        {
            label: "Desktop compatibility",
            desc: "Check monitor outputs, USB ports, network connections and expansion options.",
            icon: Monitor,
            iconColor: "text-indigo-600",
        },
        {
            label: "Upgrade potential",
            desc: "Confirm which memory or storage upgrades the specific model supports.",
            icon: ArrowUpRight,
            iconColor: "text-amber-600",
        },
    ];

    const buyerSegments = [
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
    ];

    return (
        <>
            {/* Collapsible Info Section */}
            <div className="pt-10 pb-4">
                <div className="max-w-7xl mx-auto">
                    {/* HIDDEN CONTENT */}
                    <div
                        className={`transition-all duration-500 overflow-hidden ${open ? "max-h-[16000px] mt-6 opacity-100" : "max-h-0 opacity-0"
                            }`}
                    >
                        <section className="py-4 md:py-8 space-y-10">
                            {/* H2 Row 1: Work & Business Requirements */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-gradient-to-br from-white via-orange-50/20 to-orange-50/40 rounded-3xl p-6 sm:p-8 md:p-10 border border-orange-100 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mb-5">
                                        <Laptop className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                                        Choose certified Refurbished laptops in Chennai for work requirements
                                    </h2>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware helps buyers find suitable Refurbished laptops in Chennai based on their work needs and budget. Explore available models of{" "}
                                        <Link
                                            href="https://www.ftds.in/shop"
                                            className="text-orange-600 font-semibold underline decoration-orange-400 underline-offset-4 hover:text-orange-700 transition"
                                        >
                                            used laptops in Chennai
                                        </Link>{" "}
                                        for personal and professional use.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-white via-blue-50/20 to-blue-50/40 rounded-3xl p-6 sm:p-8 md:p-10 border border-blue-100 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5">
                                        <Monitor className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                                        Choosing Refurbished desktops in Chennai for business requirements
                                    </h2>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware offers refurbished desktops for business workstations, accounting and administrative operations. Businesses can enquire about available models and bulk quantities to suit their workplace needs and budget.
                                    </p>
                                </div>
                            </div>

                            {/* H2 Row 2: Productive Workspace & Office Comparison */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-gradient-to-br from-white via-indigo-50/20 to-blue-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-indigo-100/80 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                                        Choose Refurbished Laptops in Chennai for a Productive Workspace
                                    </h2>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware offers refurbished office desktops, All-in-One computers and workstation computers for business and professional workspace needs, subject to availability.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-emerald-100/80 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                                        <GitCompare className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                                        Compare Certified Refurbished laptops &amp; desktops in Chennai for office
                                    </h2>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware helps businesses compare Certified Refurbished desktops in Chennai based on office applications, connectivity and workplace needs. Explore suitable laptop and desktop options for your team&apos;s daily operations.
                                    </p>
                                </div>
                            </div>

                            {/* H3 Row 3: Bulk Laptop Purchases & Desktop Review */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-gradient-to-br from-white via-amber-50/20 to-orange-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-amber-100/80 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center mb-5">
                                        <ShoppingBag className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-4">
                                        Purchases with Certified Refurbished &amp; Second Hand Laptops in Chennai
                                    </h3>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware supports business bulk purchases with Certified Refurbished laptops in Chennai and wholesale options for Second Hand Laptops in Chennai. Enquire about available models and quantities to match your organisational needs and budget.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-white via-sky-50/20 to-blue-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-sky-100/80 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center mb-5">
                                        <ClipboardCheck className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-4">
                                        Review Certified Refurbished desktops in Chennai before ordering
                                    </h3>
                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware helps buyers assess Certified Refurbished desktops in Chennai by checking physical condition, office equipment compatibility and intended usage before purchase.
                                    </p>
                                </div>
                            </div>

                            {/* H3: Inspection Checklist */}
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
                                            {inspectionPoints.map((item) => {
                                                const Icon = item.icon;
                                                return (
                                                    <li
                                                        key={item.label}
                                                        className="flex items-start gap-3 bg-slate-50 border border-gray-200/70 rounded-2xl p-4"
                                                    >
                                                        <Icon className={`w-5 h-5 ${item.iconColor} flex-shrink-0 mt-1`} />
                                                        <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                            <span className="font-semibold text-gray-900">{item.label}:</span> {item.desc}
                                                        </span>
                                                    </li>
                                                );
                                            })}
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
                                                alt="Bulk refurbished computers inspection in Chennai"
                                                width={500}
                                                height={560}
                                                className="w-full h-72 sm:h-80 lg:h-[440px] object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* H3: Wholesale & Retail */}
                            <div className="py-4 md:py-6">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                    <div>
                                        <h3 className="text-2xl sm:text-3xl md:text-[2rem] font-bold text-gray-900 leading-tight">
                                            Wholesale &amp; retail for Refurbished desktops &amp; laptops in Chennai
                                        </h3>

                                        <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed max-w-xl">
                                            FTDS Hardware caters to different customer requirements through retail sales and wholesale supply, depending on stock availability.
                                        </p>

                                        <ul className="mt-6 md:mt-8 space-y-3.5">
                                            {buyerSegments.map(({ num, title, desc, badgeBg }) => (
                                                <li
                                                    key={num}
                                                    className="flex gap-4 items-center bg-slate-50/60 border border-gray-200/70 rounded-2xl p-4 md:p-5"
                                                >
                                                    <div
                                                        className={`flex-shrink-0 w-9 h-9 rounded-lg ${badgeBg} text-white flex items-center justify-center font-semibold text-xs md:text-sm`}
                                                    >
                                                        {num}
                                                    </div>
                                                    <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                        <span className="font-semibold text-gray-900">{title}:</span> {desc}
                                                    </p>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-5 bg-amber-50/30 border border-amber-200/70 rounded-2xl p-4 md:p-5">
                                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                                                Customers looking for refurbished laptops Chennai can enquire with their preferred brands, quantities and budgets. Businesses can also explore refurbished desktops in Chennai for their workplace needs.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-sm">
                                        <Image
                                            src="/assets/lap.webp"
                                            alt="Wholesale and retail refurbished desktops and laptops in Chennai"
                                            width={600}
                                            height={600}
                                            className="w-full h-auto object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* H3: Testing & Warranty + Visiting Shop */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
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

                                <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-3xl overflow-hidden shadow-sm flex flex-col">
                                    <div className="relative h-56 sm:h-64 w-full overflow-hidden group">
                                        <Image
                                            src="/assets/about/banner.webp"
                                            alt="FTDS Hardware refurbished laptops shop in Chennai"
                                            width={600}
                                            height={340}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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

                            {/* H3: Plan Team Purchases + H4 Subsections */}
                            <div className="bg-gradient-to-br from-white via-indigo-50/20 to-purple-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-indigo-100/80 shadow-sm">
                                <div className="text-center max-w-3xl mx-auto mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-4">
                                        <Building2 className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
                                        Plan team purchases with bulk refurbished computers in Chennai
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="bg-white/95 border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
                                        <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                            Compare certified refurbished computers in Chennai for office teams
                                        </h4>
                                        <p className="text-gray-600 text-base leading-relaxed">
                                            FTDS Hardware offers refurbished computers in Chennai for office teams, with options for accounting, reception and administrative work. Businesses can explore suitable systems for their workplace requirements.
                                        </p>
                                    </div>

                                    <div className="bg-white/95 border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
                                        <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                            Prepare requirements for Refurbished computers &amp; laptops Chennai
                                        </h4>
                                        <p className="text-gray-600 text-base leading-relaxed">
                                            Businesses planning bulk purchases can enquire with FTDS Hardware about matching models, available quantities, upgraded refurbished computers, refurbished workstation computers and desktop computer systems. Explore{" "}
                                            <Link
                                                href="https://www.ftds.in/categories"
                                                className="text-orange-600 font-semibold underline decoration-orange-400 underline-offset-4 hover:text-orange-700 transition"
                                            >
                                                Second Hand computers in Chennai
                                            </Link>{" "}
                                            to discuss suitable options for larger business requirements.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* H4 Row: Practical Value & What to Consider */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-gradient-to-br from-white via-teal-50/20 to-emerald-50/30 border border-teal-100/80 rounded-3xl p-6 sm:p-8 shadow-sm">
                                    <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                        Consider Certified Refurbished Desktops in Chennai for practical value
                                    </h4>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        FTDS Hardware offers Certified Refurbished desktops in Chennai for everyday tasks, office work and billing. Buyers can review system condition, software compatibility and warranty details before choosing a suitable computer.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30 border border-emerald-100/80 rounded-3xl p-6 sm:p-8 shadow-sm">
                                    <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                        What to consider for Best Second Hand &amp; Refurbished Laptops in Chennai
                                    </h4>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        Before choosing a laptop, consider your software needs, future upgrade options and after-sales support. FTDS Hardware helps buyers explore available models that balance everyday performance and budget, making it easier to select a suitable system without paying for unnecessary features.
                                    </p>
                                </div>
                            </div>

                            {/* H4: Visit & Enquiries */}
                            <div className="bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-orange-100/80 shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-1">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                            Visit a Certified Refurbished laptops in Chennai for product enquiries
                                        </h4>
                                        <p className="text-gray-700 text-base leading-relaxed mb-2">
                                            FTDS Hardware is located at New No. 46, Old No. 45, First Floor (North Side), Giri Road, T. Nagar, Chennai – 600017. For current stock, pricing, warranty details or bulk orders, contact the team at{" "}
                                            <Link
                                                href="mailto:ftdigitalsolution777@gmail.com"
                                                className="text-orange-600 font-semibold underline decoration-orange-400 underline-offset-4 hover:text-orange-700 transition"
                                            >
                                                ftdigitalsolution777@gmail.com
                                            </Link>{" "}
                                            for refurbished laptops chennai
                                        </p>
                                        <p className="text-gray-600 text-base leading-relaxed">
                                            Share your preferred brand, software needs and budget to identify suitable systems.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* READ MORE / LESS BUTTON */}
                    <div className="mt-4 text-center">
                        <button
                            onClick={() => setOpen(!open)}
                            className="inline-flex items-center gap-2 px-7 py-3 bg-orange-600 text-white font-semibold rounded-xl shadow-md hover:bg-orange-700 active:scale-95 transition-all duration-200"
                        >
                            <span>{open ? "Read Less" : "Read More"}</span>
                            {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
