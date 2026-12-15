"use client";
{/* ===================== READ MORE SECTION ===================== */ }
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Laptop,
    Monitor,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Layers,
    Cpu,
    Sparkles,
    SlidersHorizontal,
    ShieldCheck,
    Building2,
    ClipboardCheck,
    HardDrive,
    Database,
    Zap,
    AlertCircle,
    Search,
    Award,
    FileText,
    BatteryCharging,
    Store,
    Users,
} from "lucide-react";

export default function HomeSeoSection() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Collapsible Info Section */}
            <div className="py-8 px-4 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* HIDDEN CONTENT */}
                    <div
                        className={`transition-all duration-500 overflow-hidden ${open ? "max-h-[10000px] mt-6 opacity-100" : "max-h-0 opacity-0"
                            }`}
                    >
                        <section className="bg-white py-6 md:py-10">
                            {/* ROW 1 CARDS: Laptops & Desktops Work Requirements */}
                            <div className="mb-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Card 1: Certified Refurbished Laptops */}
                                <div className="relative bg-gradient-to-br from-white via-orange-50/20 to-orange-50/40 rounded-3xl p-6 sm:p-8 md:p-10 border border-orange-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                                    <div>

                                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                                            Choose certified Refurbished laptops in Chennai for work requirements
                                        </h2>

                                        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
                                            For routine work, standard business configurations may be sufficient, while specialist applications can require higher processing capabilities. Explore the available models at{" "}
                                            <Link
                                                href="https://www.ftds.in/shop"
                                                className="text-orange-600 font-semibold underline decoration-orange-400 underline-offset-4 hover:text-orange-700 transition"
                                            >
                                                Used laptops in Chennai
                                            </Link>{" "}
                                            and compare Refurbished laptops in Chennai according to your intended usage and budget.
                                        </p>

                                        {/* Highlight Pills */}
                                        <div className="flex flex-wrap gap-2.5 mb-6">
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                Standard Business Configs
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                High Processing Capability
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                Usage &amp; Budget Matching
                                            </span>
                                        </div>
                                    </div>


                                </div>

                                {/* Card 2: Refurbished Desktops */}
                                <div className="relative bg-gradient-to-br from-white via-blue-50/20 to-blue-50/40 rounded-3xl p-6 sm:p-8 md:p-10 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                                    <div>

                                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                                            Choosing Refurbished desktops in Chennai for business requirements
                                        </h2>

                                        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
                                            Businesses can consider refurbished desktops for accounting, administration and everyday office operations. Selecting configurations according to employee responsibilities helps control equipment costs. Enquire about available models and bulk quantities.
                                        </p>

                                        {/* Highlight Pills */}
                                        <div className="flex flex-wrap gap-2.5 mb-6">
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                                Accounting &amp; Admin Ops
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                                Control Equipment Costs
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                                Bulk Orders Available
                                            </span>
                                        </div>
                                    </div>


                                </div>
                            </div>

                            {/* CREATIVE SHOWCASE: Set up a productive workspace with desktop systems (WHITE THEME) */}
                            <div className="mb-14 relative overflow-hidden bg-gradient-to-br from-white via-indigo-50/20 to-blue-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-indigo-100/80 shadow-sm">
                                {/* Subtle decorative background accents */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-3xl mx-auto mb-10">
                                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 mb-4 shadow-2xs">
                                            <Sparkles className="w-4 h-4 text-indigo-600" />
                                            Workplace Productivity &amp; Systems
                                        </span>
                                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                                            Set up a productive workspace with desktop systems in FTDS Hardware
                                        </h2>
                                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            Desktops suit fixed workspaces requiring flexible configurations. Options may include refurbished office desktops, All-in-One computers and workstation computers, depending on stock.
                                        </p>
                                    </div>

                                    {/* 3 Interactive System Cards (White Theme) */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                        {/* 1. Office Desktops */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Monitor className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md inline-block">
                                                    Daily Productivity
                                                </span>
                                                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Refurbished Office Desktops
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    Reliable systems tailored for spreadsheets, accounting software, documentation, and continuous office administration.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 2. All-in-One Computers */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Layers className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md inline-block">
                                                    Space-Saving
                                                </span>
                                                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    All-in-One (AIO) Computers
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    Clean, clutter-free designs that integrate the CPU into the monitor. Perfect for front desks, reception, and compact spaces.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 3. Workstation Computers */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Cpu className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md inline-block">
                                                    Heavy Computing
                                                </span>
                                                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Workstation Computers
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    High-capacity architecture built for design, CAD, video rendering, compilation, and compute-heavy professional software.
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Bottom CTA / Enquiry strip (White Theme) */}
                                    <div className="bg-white/90 border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left">
                                            Need customized RAM, storage, or multiple display support? Our technicians configure systems for your specific workflow.
                                        </p>

                                    </div>
                                </div>
                            </div>

                            {/* ROW 3: Compare Certified Refurbished laptops & desktops in Chennai for office (CREATIVE WHITE THEME) */}
                            <div className="mb-14 relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-emerald-100/80 shadow-sm">
                                {/* Subtle decorative background accents */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-5xl mx-auto mb-10">

                                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                                            Compare Certified Refurbished laptops &amp; desktops in Chennai for office
                                        </h2>
                                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            When comparing Certified Refurbished desktops in Chennai, consider software compatibility, connectivity and available workspace. General office applications and specialist professional software may require different configurations. Confirm the suitability of each system before ordering.
                                        </p>
                                    </div>

                                    {/* 3 Comparison Dimension Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                        {/* 1. Software Compatibility */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>

                                                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Software Compatibility
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    General office tasks (email, spreadsheets, accounting) need efficient quad-core setups, whereas specialist CAD, design, or rendering suites demand high-core CPUs and dedicated graphics.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 2. Connectivity & Expansion */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>

                                                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Connectivity &amp; Ports
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    Check for required display ports (HDMI, DisplayPort) for multi-monitor arrangements, high-speed Gigabit LAN for corporate intranet, and sufficient USB ports for peripherals.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 3. Available Workspace & Mobility */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>

                                                <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Available Workspace
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    Choose compact desktop towers or AIOs for permanent workstations with maximum thermal stability, or certified laptops for hybrid teams requiring mobility and meeting flexibility.
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Bottom Pre-Order Verification Strip */}
                                    <div className="bg-white/90 border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <div className="flex items-center gap-3 text-center sm:text-left">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                                                <ShieldCheck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-900">
                                                    Confirm Suitability Before Ordering
                                                </h4>
                                                <p className="text-xs text-gray-600">
                                                    Share your daily software list and employee workflow with our experts to verify compatibility and optimize costs.
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* ROW 4: H3 SECTIONS - B2B Purchases & Pre-Order Desktop Review (WHITE THEME) */}
                            <div className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Card 1: Purchases with Certified Refurbished & Second Hand Laptops */}
                                <div className="relative bg-gradient-to-br from-white via-amber-50/20 to-orange-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-amber-100/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                                    <div>


                                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-4">
                                            Purchases with Certified Refurbished &amp; Second Hand Laptops in Chennai
                                        </h3>

                                        <p className="text-gray-700 text-base leading-relaxed mb-6">
                                            Businesses looking to equip their teams can explore Certified Refurbished laptops in Chennai based on employee roles, software requirements and budget. FTDS Hardware offers wholesale enquiries for available models and quantities, helping organisations plan suitable laptop purchases for different departments.
                                        </p>

                                        {/* Feature Pills */}
                                        <div className="flex flex-wrap gap-2.5 mb-6">
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                                                Role-Based Provisioning
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                                                Departmental Planning
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white/90 px-3 py-1.5 rounded-lg border border-gray-200/80 text-gray-700 shadow-2xs">
                                                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                                                Wholesale Enquiries
                                            </span>
                                        </div>
                                    </div>


                                </div>

                                {/* Card 2: Review Certified Refurbished desktops before ordering */}
                                <div className="relative bg-gradient-to-br from-white via-sky-50/20 to-blue-50/30 rounded-3xl p-6 sm:p-8 md:p-10 border border-sky-100/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                                    <div>


                                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-4">
                                            Review Certified Refurbished desktops in Chennai before ordering
                                        </h3>

                                        <p className="text-gray-700 text-base leading-relaxed mb-6">
                                            Check the unit&apos;s condition and compatibility with existing office equipment before placing an order.
                                        </p>

                                        {/* Checklist details to make it creative */}
                                        <div className="space-y-3 mb-6 bg-white/80 p-4 rounded-2xl border border-gray-200/70">
                                            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                                                <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                                                <span><strong>Unit Condition:</strong> Multi-point inspection of physical chassis, ports, and internal hardware health.</span>
                                            </div>
                                            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                                                <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                                                <span><strong>Peripheral Compatibility:</strong> Verified connectivity with existing monitors, cables, and office printers.</span>
                                            </div>
                                            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                                                <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                                                <span><strong>Software &amp; Network:</strong> Checking compatibility with current office software and network setup.</span>
                                            </div>
                                        </div>
                                    </div>


                                </div>
                            </div>

                            {/* ROW 5: What to inspect before choosing Bulk Refurbished Computers Chennai (WHITE THEME) */}
                            <div className="mb-14 relative overflow-hidden bg-gradient-to-br from-white via-slate-50/60 to-indigo-50/20 rounded-3xl p-6 sm:p-8 md:p-12 border border-slate-200/90 shadow-sm">
                                {/* Subtle decorative background glow */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-3xl mx-auto mb-10">

                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-3">
                                            What to inspect before choosing Bulk Refurbished Computers Chennai
                                        </h3>
                                        <p className="text-gray-600 text-base md:text-lg">
                                            Evaluate these factors beyond the purchase price:
                                        </p>
                                    </div>

                                    {/* 6 Inspection Factor Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                                        {/* 1. Processor */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Cpu className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md inline-block">
                                                    CPU &amp; Architecture
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Processor
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Check the exact model and generation, not just the Intel Core or AMD Ryzen family.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 2. Memory */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Database className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md inline-block">
                                                    Multitasking Speed
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Memory
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Match RAM capacity to your applications and multitasking needs.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 3. Storage */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <HardDrive className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md inline-block">
                                                    Drive Health
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Storage
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Confirm SSD or hard-drive type, capacity and condition.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 4. Laptop Condition */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Laptop className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md inline-block">
                                                    Physical &amp; Battery
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Laptop condition
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Check the screen, keyboard, touchpad, hinges, ports and battery condition.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 5. Desktop Compatibility */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Monitor className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md inline-block">
                                                    Peripherals &amp; Ports
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Desktop compatibility
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Confirm monitor outputs, USB ports, networking and available expansion options.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 6. Upgrade Potential */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Zap className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md inline-block">
                                                    Future-Proofing
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Upgrade potential
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Ask which memory or storage upgrades the particular model supports.
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Bottom Callout / Advisory Banner */}
                                    <div className="bg-gradient-to-r from-orange-50/80 via-amber-50/60 to-white border border-orange-200/80 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <div className="flex items-start gap-3.5 text-center sm:text-left">
                                            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0 shadow-inner">
                                                <AlertCircle className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-900 mb-0.5">
                                                    Important Buyer Advice for Used Computers in Chennai
                                                </h4>
                                                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                                    When comparing Used computers in Chennai, ask about previous repairs, inspection results and the condition of the individual system before purchasing.
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* BOTTOM CONTENT: Wholesale & retail for Refurbished laptops & desktops in Chennai (WHITE THEME) */}
                            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start pt-8 border-t border-gray-100">
                                {/* LEFT CONTENT */}
                                <div>

                                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                                        Wholesale &amp; retail for Refurbished laptops &amp; desktops in Chennai
                                    </h3>

                                    <p className="mt-4 md:mt-5 text-gray-600 text-base md:text-lg leading-relaxed">
                                        FTDS Hardware serves individual buyers, businesses and resellers through retail sales and wholesale supply, subject to stock availability.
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

                                    {/* 4 Buyer Segments */}
                                    <div className="mt-8 space-y-4">
                                        {[
                                            {
                                                title: "Individual buyers",
                                                desc: "Laptops and desktops for study, home use and professional tasks.",
                                                num: "01",
                                                badgeColor: "bg-blue-500",
                                            },
                                            {
                                                title: "Small businesses",
                                                desc: "Systems for accounts, administration, sales and daily operations.",
                                                num: "02",
                                                badgeColor: "bg-purple-500",
                                            },
                                            {
                                                title: "Corporate and institutional buyers",
                                                desc: "Bulk quantities and configurations planned around user roles.",
                                                num: "03",
                                                badgeColor: "bg-emerald-500",
                                            },
                                            {
                                                title: "Trade buyers",
                                                desc: "Wholesale enquiries based on available models and stock.",
                                                num: "04",
                                                badgeColor: "bg-orange-500",
                                            },
                                        ].map((item) => (
                                            <div
                                                key={item.num}
                                                className="flex gap-4 md:gap-5 items-start bg-gray-50/80 hover:bg-gray-50 p-4 sm:p-5 rounded-2xl border border-gray-200/80 transition-all duration-200"
                                            >
                                                <div
                                                    className={`flex-shrink-0 w-10 h-10 rounded-xl ${item.badgeColor} text-white flex items-center justify-center font-bold text-sm shadow-sm`}
                                                >
                                                    {item.num}
                                                </div>
                                                <div>
                                                    <h4 className="text-base sm:text-lg font-bold text-gray-900">
                                                        {item.title}
                                                    </h4>
                                                    <p className="text-gray-600 mt-1 text-sm sm:text-base leading-relaxed">
                                                        {item.desc}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Outro Paragraph */}
                                    <div className="mt-6 p-5 bg-gradient-to-r from-orange-50/70 via-amber-50/40 to-white rounded-2xl border border-orange-200/80 text-gray-700 text-sm sm:text-base leading-relaxed shadow-2xs">
                                        Buyers interested in refurbished laptops in Chennai can share their preferred brands, quantities and budgets. Businesses can also compare refurbished desktops in Chennai based on their operational requirements.
                                    </div>
                                </div>
                            </div>

                                {/* RIGHT CONTENT (Sticky on large screens) */}
                                <div className="relative mt-10 lg:mt-0 lg:sticky lg:top-24">
                                    <Image
                                        src="/assets/lap.webp"
                                        alt="Laptop"
                                        width={500}
                                        height={300}
                                        className="w-full h-auto rounded-2xl shadow-sm border border-gray-200/80"
                                    />

                                    <div className="relative bg-white border border-gray-200/90 rounded-3xl p-6 md:p-8 text-gray-800 shadow-sm mt-6">
                                        <h4 className="text-xl md:text-2xl font-bold mb-3 text-gray-900">
                                            Trusted for Refurbished IT Solutions
                                        </h4>
                                        <p className="text-gray-600 mb-6 text-sm md:text-base leading-relaxed">
                                            FTDS Hardware serves students, professionals and enterprises with refurbished IT solutions across Chennai for everyday work, business tasks and varied computing needs.
                                        </p>
                                        <p>
                                            With over 12 years of experience and more than 10,000 systems sold, FTDS Hardware provides buyers with an established business background when exploring refurbished computer solutions. Always review the specifications and condition of the selected unit before purchasing.
                                        </p>
                                    </div>
                                </div>

                                        <div className="grid grid-cols-3 gap-4 text-center py-4 border-y border-gray-100">
                                            <div>
                                                <p className="text-xl md:text-3xl font-extrabold text-orange-600">10K+</p>
                                                <p className="text-xs md:text-sm text-gray-600 mt-0.5">Systems Sold</p>
                                            </div>
                                            <div>
                                                <p className="text-xl md:text-3xl font-extrabold text-gray-900">12+</p>
                                                <p className="text-xs md:text-sm text-gray-600 mt-0.5">Years Experience</p>
                                            </div>
                                            <div>
                                                <p className="text-xl md:text-3xl font-extrabold text-emerald-600">98%</p>
                                                <p className="text-xs md:text-sm text-gray-600 mt-0.5">Satisfaction</p>
                                            </div>
                                        </div>


                                    </div>
                                </div>
                            </div>

                            {/* ROW 6: Why testing and warranty information matter in FTDS Hardware (WHITE THEME) */}
                            <div className="mt-16 relative overflow-hidden bg-gradient-to-br from-white via-blue-50/20 to-indigo-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-blue-100/80 shadow-sm">
                                {/* Subtle decorative background glow */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-3xl mx-auto mb-10">
                                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-200/80 mb-4 shadow-2xs">
                                            <ShieldCheck className="w-4 h-4 text-blue-600" />
                                            Certified Quality &amp; Warranty Assurance
                                        </span>
                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                                            Why testing and warranty information matter in FTDS Hardware
                                        </h3>
                                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            Refurbished equipment should be judged by condition, configuration and support terms. FTDS Hardware says systems undergo professional testing, certification and multi-point inspection before sale.
                                        </p>
                                    </div>

                                    {/* 3 Pillar Cards (White Theme) */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                        {/* Card 1: Multi-Point Inspection */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <CheckCircle2 className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md inline-block">
                                                    Quality Standard
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Professional Testing &amp; Inspection
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    Refurbished equipment should be judged by condition, configuration and support terms. Systems undergo professional testing, certification and multi-point inspection before sale.
                                                </p>
                                            </div>

                                        </div>

                                        {/* Card 2: 12-Month Warranty & Invoice */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <FileText className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md inline-block">
                                                    12-Month Coverage
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    Warranty Terms &amp; Invoice
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    Each applicable 12-month warranty is subject to its stated coverage and service conditions. Buyers should review the terms and retain their invoice for future reference.
                                                </p>
                                            </div>

                                        </div>

                                        {/* Card 3: Experience & Scale */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                                    <Award className="w-6 h-6" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md inline-block">
                                                    12+ Years Trust
                                                </span>
                                                <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                                                    10,000+ Systems Sold
                                                </h4>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                    FTDS Hardware has more than 12 years of experience and reports over 10,000 systems sold. Review each unit&apos;s specifications and condition before purchase.
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Bottom Banner */}
                                    <div className="bg-white/90 border border-gray-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <div className="flex items-center gap-3 text-center sm:text-left">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                                                <ShieldCheck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-bold text-gray-900">
                                                    Transparent Specs &amp; Warranty Support
                                                </h5>
                                                <p className="text-xs text-gray-600">
                                                    Have questions about warranty coverage or multi-point inspection? Our team is here to assist.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Link
                                                href="/contact"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition shadow-sm"
                                            >
                                                <span>Contact Support</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                            <Link
                                                href="/shop"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs sm:text-sm font-semibold transition border border-gray-200"
                                            >
                                                <span>Explore Products</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ROW 7: What to check when visiting a Refurbished laptops shop in Chennai (WHITE THEME) */}
                            <div className="mt-16 relative overflow-hidden bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-orange-100/80 shadow-sm">
                                {/* Subtle decorative background glow */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-3xl mx-auto mb-10">

                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                                            What to check when visiting a Refurbished laptops shop in Chennai
                                        </h3>
                                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            At a Refurbished laptops shop in Chennai, ask about processor generation, RAM, SSD capacity, battery condition and warranty coverage. Clear specifications help you understand the device before purchase.
                                        </p>
                                    </div>

                                    {/* 5 Key Check Factor Cards */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                                        {/* 1. Processor */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-center">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                                                    <Cpu className="w-6 h-6" />
                                                </div>
                                                <h4 className="text-base font-bold text-gray-900 mb-1.5">
                                                    Processor Gen
                                                </h4>
                                                <p className="text-gray-600 text-xs leading-relaxed">
                                                    Ask about exact generation and model (Intel/AMD) for application compatibility.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 2. RAM */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-center">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                                                    <Database className="w-6 h-6" />
                                                </div>
                                                <h4 className="text-base font-bold text-gray-900 mb-1.5">
                                                    RAM Capacity
                                                </h4>
                                                <p className="text-gray-600 text-xs leading-relaxed">
                                                    Confirm 8GB, 16GB or 32GB sizing to match your multitasking requirements.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 3. SSD */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-center">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                                                    <HardDrive className="w-6 h-6" />
                                                </div>
                                                <h4 className="text-base font-bold text-gray-900 mb-1.5">
                                                    SSD Capacity
                                                </h4>
                                                <p className="text-gray-600 text-xs leading-relaxed">
                                                    Verify fast NVMe/SATA SSD storage capacity and health condition.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 4. Battery */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-center">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                                                    <BatteryCharging className="w-6 h-6" />
                                                </div>
                                                <h4 className="text-base font-bold text-gray-900 mb-1.5">
                                                    Battery Condition
                                                </h4>
                                                <p className="text-gray-600 text-xs leading-relaxed">
                                                    Check battery backup duration, cycle health and original charger compatibility.
                                                </p>
                                            </div>

                                        </div>

                                        {/* 5. Warranty */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-center sm:col-span-2 lg:col-span-1">
                                            <div>
                                                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                                                    <ShieldCheck className="w-6 h-6" />
                                                </div>
                                                <h4 className="text-base font-bold text-gray-900 mb-1.5">
                                                    Warranty Coverage
                                                </h4>
                                                <p className="text-gray-600 text-xs leading-relaxed">
                                                    Ask about 12-month coverage terms, service support and invoice documentation.
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Established Manufacturers & Stock Confirmation Strip */}
                                    <div className="bg-white/90 border border-gray-200/90 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <div className="flex items-center gap-3 text-center sm:text-left">
                                            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                                <strong>FTDS Hardware</strong> offers refurbished IT hardware from established manufacturers. Confirm current stock, prices and configurations before ordering.
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* ROW 8: Plan team purchases with bulk refurbished computers in Chennai (WHITE THEME) */}
                            <div className="mt-16 relative overflow-hidden bg-gradient-to-br from-white via-indigo-50/20 to-purple-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-indigo-100/80 shadow-sm">
                                {/* Subtle decorative background glow */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-3xl mx-auto mb-10">

                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-3">
                                            Plan team purchases with bulk refurbished computers in Chennai
                                        </h3>
                                    </div>

                                    {/* Two H4 Complementary Cards */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                        {/* Card 1: Compare certified refurbished computers for office teams */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>


                                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                                    Compare certified refurbished computers in Chennai for office teams
                                                </h4>

                                                <p className="text-gray-600 text-base leading-relaxed mb-6">
                                                    Organisations can consider refurbished computers in Chennai when expanding teams or replacing outdated office systems. Suitable configurations can support accounting, reception and general administrative activities.
                                                </p>

                                                {/* Highlights */}
                                                <div className="flex flex-wrap gap-2.5 mb-6">
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                                                        Accounting Systems
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                                                        Reception Desktops
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                                                        General Administration
                                                    </span>
                                                </div>
                                            </div>


                                        </div>

                                        {/* Card 2: Prepare requirements for used computers & laptops */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>


                                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                                    Prepare requirements for used computers &amp; laptops in Chennai
                                                </h4>

                                                <p className="text-gray-600 text-base leading-relaxed mb-6">
                                                    Businesses planning bulk orders can enquire about matching models, available quantities, upgraded refurbished computers, refurbished workstation computers and desktop computer systems. A{" "}
                                                    <Link
                                                        href="https://www.ftds.in/categories"
                                                        className="text-orange-600 font-semibold underline decoration-orange-400 underline-offset-4 hover:text-orange-700 transition"
                                                    >
                                                        Second Hand computer in Chennai
                                                    </Link>{" "}
                                                    can help discuss suitable options for larger requirements.
                                                </p>

                                                {/* Highlights */}
                                                <div className="flex flex-wrap gap-2.5 mb-6">
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-purple-500" />
                                                        Matching Identical Models
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-purple-500" />
                                                        Upgraded Workstations
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-purple-500" />
                                                        Desktop Computer Systems
                                                    </span>
                                                </div>
                                            </div>


                                        </div>
                                    </div>

                                    {/* Bottom Consultation Strip */}
                                    <div className="bg-white/90 border border-gray-200/90 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <div className="flex items-center gap-3 text-center sm:text-left">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                                                <Users className="w-5 h-5" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                                Planning multi-department hardware deployments? FTDS Hardware supplies uniform specifications with dedicated B2B warranty support across Chennai.
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* ROW 9: Practical Value Desktops & Smart Laptop Selection (WHITE THEME) */}
                            <div className="mt-16 relative overflow-hidden bg-gradient-to-br from-white via-teal-50/20 to-emerald-50/30 rounded-3xl p-6 sm:p-8 md:p-12 border border-teal-100/80 shadow-sm">
                                {/* Subtle decorative background glow */}
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="text-center max-w-3xl mx-auto mb-10">

                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-3">
                                            Practical Computing Value &amp; Smart System Selection
                                        </h3>
                                        <p className="text-gray-600 text-base md:text-lg">
                                            Make informed decisions based on real-world workloads, condition and support without overpaying for unused specifications.
                                        </p>
                                    </div>

                                    {/* Two H4 Complementary Cards */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                        {/* Card 1: Consider Certified Refurbished Desktops for practical value */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>


                                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                                    Consider Certified Refurbished Desktops in Chennai for practical value
                                                </h4>

                                                <p className="text-gray-600 text-base leading-relaxed mb-4">
                                                    Earlier-generation computers can be suitable for browsing, documentation, online learning and billing. When comparing pre-owned systems in Chennai, review their condition and software compatibility before purchasing.
                                                </p>

                                                <div className="p-4 bg-teal-50/60 rounded-xl border border-teal-100 text-xs sm:text-sm text-teal-900 font-medium leading-relaxed mb-5">
                                                    Ask about completed tests, repairs and warranty terms. Compare condition and specifications, not price alone.
                                                </div>

                                                {/* Highlights */}
                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                                                        Browsing &amp; Documentation
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                                                        Billing &amp; Learning
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                                                        Tested &amp; Repaired Check
                                                    </span>
                                                </div>
                                            </div>


                                        </div>

                                        {/* Card 2: What to consider for Best Second Hand & Refurbished Laptops */}
                                        <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                                            <div>


                                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
                                                    What to consider for Best Second Hand &amp; Refurbished Laptops in Chennai
                                                </h4>

                                                <p className="text-gray-600 text-base leading-relaxed mb-6">
                                                    Consider the applications you need to run, the available upgrade options and the support provided after purchase. A suitable configuration can offer practical value without requiring you to pay for unnecessary specifications.
                                                </p>

                                                {/* Highlights */}
                                                <div className="flex flex-wrap gap-2.5 mb-6">
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                        Application-Specific Sizing
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                        Upgrade Options Path
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                        After-Purchase Support
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 shadow-2xs">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                        Cost-Effective Specs
                                                    </span>
                                                </div>
                                            </div>


                                        </div>
                                    </div>

                                    {/* Bottom Advisory Strip */}
                                    <div className="bg-white/90 border border-gray-200/90 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                                        <div className="flex items-center gap-3 text-center sm:text-left">
                                            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                                                <ShieldCheck className="w-5 h-5" />
                                            </div>
                                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                                                Need advice on whether an earlier-gen or upgraded system fits your software workload? Our certified technicians evaluate your requirements to find the right configuration.
                                            </p>
                                        </div>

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
                            className="inline-flex items-center gap-2 px-7 py-3 bg-orange-600 text-white font-semibold rounded-xl shadow-md hover:bg-orange-700 active:scale-95 transition-all duration-200"
                        >
                            <span>{open ? "Read Less" : "Read More"}</span>
                            {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                    </div>
                </div >
            </div >
        </>
    );
}
