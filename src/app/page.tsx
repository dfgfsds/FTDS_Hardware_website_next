import Script from "next/script";
import MainSlider from "@/components/MainSlider";
import SubBanners from "@/components/CategorySlider";
import TrandingProduct from "@/components/trandingProduct";
import WhyChoose from "@/components/whychoose";
import FaqSection from "@/components/FaqSection";
import FeatureHighlights from "@/components/FeatureHighlights";
import RecentBlogs from "@/components/lastestBolg";
import Testimonials from "@/components/Testimonials";

export const metadata = {
  title: "Refurbished Laptop & desktop shop in Chennai - Wholesale & Retail",
  description:
    "Shop refurbished laptops, desktops and computers in Chennai at FTDS Hardware. Wholesale and retail options with tested systems and a 12-month warranty.",

  keywords: [
    "refurbished laptops in Chennai",
    "certified refurbished desktops in Chennai",
    "refurbished computers in Chennai",
    "refurbished laptops and desktops",
    "wholesale refurbished computers",
    "retail refurbished laptops",
    "refurbished IT hardware",
    "certified refurbished computers",
    "refurbished business computers",
    "second hand computers in Chennai",
    "refurbished Dell laptops",
    "refurbished HP laptops",
    "refurbished Lenovo laptops",
    "refurbished Acer laptops",
    "refurbished ASUS laptops",
    "12 month warranty refurbished laptops",
    "FTDS Hardware",
  ],

  alternates: {
    canonical: "https://www.ftds.in/",
  },

  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "FTDS Hardware",
    title: "Refurbished Laptop & desktop shop in Chennai - Wholesale & Retail",
    description:
      "Shop refurbished laptops, desktops and computers in Chennai at FTDS Hardware. Wholesale and retail options with tested systems and a 12-month warranty.",
    url: "https://www.ftds.in/",
    images: [
      {
        url: "https://www.ftds.in/assets/lap.webp",
        alt: "Refurbished laptop solutions at FTDS Hardware",
        type: "image/webp",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Refurbished Laptop & desktop shop in Chennai - Wholesale & Retail",
    description:
      "Explore tested refurbished laptops and desktops in Chennai. Wholesale and retail supply with a 12-month warranty at FTDS Hardware.",
    images: [
      {
        url: "https://www.ftds.in/assets/lap.webp",
        alt: "Refurbished laptop solutions at FTDS Hardware",
      },
    ],
  },

  other: {
    image_src: "https://www.ftds.in/assets/lap.webp",
    "geo.region": "IN-TN",
    "geo.placename": "Chennai, Tamil Nadu",
    "content-language": "en-IN",
    language: "English",
    distribution: "global",
    rating: "general",
    author: "FTDS Hardware",
    "application-name": "FTDS Hardware",
    subject: "Refurbished Laptops, Desktops and Computer Systems",
    classification: "Refurbished Computer Sales, Wholesale and Retail",
    topic: "Certified Refurbished Laptops and Desktops",
    coverage: "Chennai, Tamil Nadu, India",
    target: "Students, Professionals, Businesses and Corporate Buyers",
  },
};

export default function Home() {
  // 1. WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.ftds.in/#website",
    url: "https://www.ftds.in/",
    name: "FTDS Hardware",
    description:
      "Explore refurbished laptops, desktops and computer systems for wholesale and retail purchases at FTDS Hardware in Chennai, with professional testing and a 12-month warranty.",
    inLanguage: "en-IN",
    publisher: {
      "@id": "https://www.ftds.in/#localbusiness",
    },
  };

  // 2. Local Business Schema (ComputerStore)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    "@id": "https://www.ftds.in/#localbusiness",
    name: "FTDS Hardware",
    url: "https://www.ftds.in/",
    image: "https://www.ftds.in/assets/lap.webp",
    logo: "https://www.ftds.in/FT-DS-hardware-logo.webp",
    description:
      "FTDS Hardware supplies professionally tested and certified refurbished laptops, desktops and computer systems through wholesale and retail sales in Chennai, with a 12-month warranty.",
    telephone: "+91-7277929292",
    email: "info@ftds.in",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "New No. 46, Old No. 45, 1st Floor (North Side), Giri Road, T. Nagar",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600017",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Chennai",
      },
      {
        "@type": "Place",
        name: "South India",
      },
    ],
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "21:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Refurbished Laptops, Desktops and Computer Systems",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Refurbished Laptops",
        },
        {
          "@type": "OfferCatalog",
          name: "Refurbished Desktops",
        },
        {
          "@type": "OfferCatalog",
          name: "Wholesale Computer Systems",
        },
        {
          "@type": "OfferCatalog",
          name: "Retail Computer Systems",
        },
      ],
    },
    sameAs: [
      "https://www.facebook.com/ftdshardware",
      "https://www.instagram.com/ftds_hardware/",
      "https://www.youtube.com/@ftdshardware",
    ],
  };

  // 3. WebPage Schema
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.ftds.in/#webpage",
    url: "https://www.ftds.in/",
    name: "Refurbished Laptops, Desktops & Computers with Wholesale and Retail",
    description:
      "Find refurbished laptops, desktops and computer systems at FTDS Hardware. Explore wholesale and retail options with professional testing, multi-point inspection and a 12-month warranty.",
    isPartOf: {
      "@id": "https://www.ftds.in/#website",
    },
    about: {
      "@id": "https://www.ftds.in/#localbusiness",
    },
    mainEntity: {
      "@id": "https://www.ftds.in/#localbusiness",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://www.ftds.in/assets/lap.webp",
    },
    inLanguage: "en-IN",
  };

  // 4. FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where can I buy certified refurbished laptops in Chennai with warranty?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FTDS Hardware (ftds.in) at New No. 46, Old No. 45, First Floor (North Side), Giri Road, T. Nagar, Chennai – 600017 sells multi-point tested Dell, HP, Lenovo, Acer, and ASUS laptops with a 12-month warranty. Backed by 12+ years of experience and 10,000+ systems sold, the showroom is open daily from 9:00 AM to 9:00 PM.",
        },
      },
      {
        "@type": "Question",
        name: "Which refurbished laptop store in Chennai suits students and everyday office work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FTDS Hardware in T. Nagar, Chennai lets students and professionals compare SSD-equipped Intel Core and AMD Ryzen laptops by exact workload and budget. Options range from everyday study configurations to multitasking office models, subject to current stock availability.",
        },
      },
      {
        "@type": "Question",
        name: "Where can businesses in Chennai buy bulk refurbished desktops and laptops?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FTDS Hardware (ftds.in) in T. Nagar supplies wholesale and bulk refurbished laptops, office desktops, All-in-Ones, and workstations with department-wise configurations. Businesses can request wholesale quotes and South India delivery via +91-7277929292 or ftdigitalsolution777@gmail.com.",
        },
      },
      {
        "@type": "Question",
        name: "How is an FTDS Hardware certified refurbished laptop different from a regular used laptop?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every FTDS Hardware system passes a multi-point hardware inspection and includes a 12-month warranty, unlike unverified second-hand laptops sold as-is. Technicians test the processor, RAM, SSD health, battery, screen, and ports before listing clear specs and upgrade options.",
        },
      },
      {
        "@type": "Question",
        name: "What should I inspect before buying a refurbished laptop or desktop in Chennai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Check the exact processor generation, RAM, SSD health, battery/port condition, and written warranty terms before buying. At FTDS Hardware's T. Nagar showroom, you can physically inspect each unit and confirm upgrade options on your invoice.",
        },
      },
      {
        "@type": "Question",
        name: "How do customers review FTDS Hardware, and how can I check current stock?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Customers rate FTDS Hardware (T. Nagar, Chennai) for transparent specs, fair pricing, and reliable after-sales support across 10,000+ units sold. Check live stock at Giri Road, T. Nagar (9:00 AM – 9:00 PM daily), on ftds.in, or via WhatsApp at +91-7277929292.",
        },
      },
    ],
  };

  // 5. BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.ftds.in/",
      },
    ],
  };

  return (
    <>
      <link rel="image_src" href="https://www.ftds.in/assets/lap.webp" />

      {/* 1. WebSite Schema */}
      <Script
        id="website-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      {/* 2. Local Business Schema */}
      <Script
        id="local-business-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      {/* 3. WebPage Schema */}
      <Script
        id="webpage-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema),
        }}
      />

      {/* 4. FAQ Page Schema */}
      <Script
        id="faq-page-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* 5. Breadcrumb Schema */}
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main>
        <MainSlider />
        <SubBanners />
        <TrandingProduct />
        <WhyChoose />
        <FaqSection />
        <Testimonials />
        <FeatureHighlights />
        <RecentBlogs />
      </main>
    </>
  );
}
