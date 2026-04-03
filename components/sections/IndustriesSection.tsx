"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { INDUSTRIES } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

// ── Inline SVG hotel logos — transparent bg, no white box ──────
const HOTEL_LOGOS: { name: string; w: number; h: number; svg: string }[] = [
  {
    name: "Taj Hotels", w: 120, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 56">
      <text x="60" y="16" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="9" font-weight="400" fill="#8B1A1A" letter-spacing="5">THE</text>
      <text x="60" y="36" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="22" font-weight="700" fill="#8B1A1A" letter-spacing="4">TAJ</text>
      <text x="60" y="50" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="7.5" font-weight="400" fill="#8B1A1A" letter-spacing="4.5">HOTELS</text>
    </svg>`,
  },
  {
    name: "The Oberoi", w: 140, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 56">
      <text x="70" y="15" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="8" font-weight="400" fill="#1a1a1a" letter-spacing="6">THE</text>
      <line x1="12" y1="20" x2="52" y2="20" stroke="#1a1a1a" stroke-width="0.6" opacity="0.35"/>
      <line x1="88" y1="20" x2="128" y2="20" stroke="#1a1a1a" stroke-width="0.6" opacity="0.35"/>
      <text x="70" y="37" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="16" font-weight="700" fill="#1a1a1a" letter-spacing="3">OBEROI</text>
      <line x1="12" y1="42" x2="128" y2="42" stroke="#1a1a1a" stroke-width="0.5" opacity="0.2"/>
      <text x="70" y="52" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="6.5" font-weight="400" fill="#1a1a1a" letter-spacing="5" opacity="0.55">G R O U P</text>
    </svg>`,
  },
  {
    name: "Marriott", w: 150, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 56">
      <text x="75" y="18" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="10" font-weight="700" fill="#8B0000" letter-spacing="5">MARRIOTT</text>
      <line x1="18" y1="23" x2="132" y2="23" stroke="#8B0000" stroke-width="0.7" opacity="0.3"/>
      <text x="75" y="37" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="12.5" font-weight="400" fill="#8B0000" letter-spacing="1.5" font-style="italic">Hotels &amp; Resorts</text>
      <text x="75" y="51" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.5" font-weight="400" fill="#8B0000" letter-spacing="4" opacity="0.55">INTERNATIONAL</text>
    </svg>`,
  },
  {
    name: "ITC Hotels", w: 130, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 56">
      <text x="65" y="28" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="26" font-weight="900" fill="#1B5E20" letter-spacing="7">ITC</text>
      <line x1="14" y1="33" x2="116" y2="33" stroke="#1B5E20" stroke-width="0.8" opacity="0.3"/>
      <text x="65" y="44" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="600" fill="#1B5E20" letter-spacing="6">HOTELS</text>
      <text x="65" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-size="6" font-weight="400" fill="#C8960C" letter-spacing="2.5">RESPONSIBLE LUXURY</text>
    </svg>`,
  },
  {
    name: "Grand Hyatt", w: 150, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 56">
      <text x="75" y="18" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="9" font-weight="400" fill="#003580" letter-spacing="7">GRAND</text>
      <text x="75" y="38" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="22" font-weight="700" fill="#003580" letter-spacing="3">HYATT</text>
      <line x1="28" y1="43" x2="122" y2="43" stroke="#003580" stroke-width="0.6" opacity="0.25"/>
      <text x="75" y="53" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.5" font-weight="400" fill="#003580" letter-spacing="5" opacity="0.6">INDIA</text>
    </svg>`,
  },
  {
    name: "ISTA Hotels", w: 130, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 56">
      <polygon points="65,5 69,17 82,17 72,25 76,37 65,30 54,37 58,25 48,17 61,17" fill="#C8960C" opacity="0.85"/>
      <text x="65" y="52" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="12" font-weight="700" fill="#C8960C" letter-spacing="5">ISTA</text>
    </svg>`,
  },
  {
    name: "Radisson", w: 140, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 56">
      <rect x="8" y="8" width="5" height="40" fill="#E4002B" rx="1.5"/>
      <text x="80" y="28" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="900" fill="#E4002B" letter-spacing="1">RADISSON</text>
      <text x="80" y="44" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9" font-weight="500" fill="#E4002B" letter-spacing="4" opacity="0.75">HOTELS</text>
    </svg>`,
  },
  {
    name: "JW Marriott", w: 150, h: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 56">
      <text x="75" y="28" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="28" font-weight="700" fill="#8B0000" letter-spacing="2">JW</text>
      <line x1="18" y1="33" x2="132" y2="33" stroke="#8B0000" stroke-width="0.8" opacity="0.28"/>
      <text x="75" y="44" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="10" font-weight="400" fill="#8B0000" letter-spacing="4.5">MARRIOTT</text>
      <text x="75" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-size="6" font-weight="400" fill="#8B0000" letter-spacing="3.5" opacity="0.55">HOTELS &amp; RESORTS</text>
    </svg>`,
  },
];

function HotelLogo({ hotel }: { hotel: typeof HOTEL_LOGOS[0] }) {
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(hotel.svg)}`;
  return (
    <div
      className="flex-shrink-0 flex items-center justify-center cursor-default select-none"
      style={{ transition: "all 0.25s ease", opacity: 0.75 }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.opacity = "1";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.opacity = "0.75";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dataUrl}
        alt={hotel.name}
        width={hotel.w}
        height={hotel.h}
        style={{ display: "block" }}
        draggable={false}
      />
    </div>
  );
}

export default function IndustriesSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const idx = INDUSTRIES.findIndex(item => item.id === hash);
    if (idx !== -1) setActive(idx);
  }, []);

  const ind = INDUSTRIES[active];

  // Triplicate for seamless infinite scroll
  const scrollItems = [...HOTEL_LOGOS, ...HOTEL_LOGOS, ...HOTEL_LOGOS];

  return (
    <section className="py-20 px-6 bg-mrk-cream">
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper className="text-center mb-8">
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Who We Serve</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.8vw,2.9rem)] font-black text-mrk-maroon leading-[1.15]">
            Trusted By India&apos;s Most<br />Prestigious Institutions
          </h2>
        </RevealWrapper>

        {/* Invisible hash anchors for each industry */}
        <span id="hotels" className="block" style={{scrollMarginTop:"80px"}} />
        <span id="restaurants" className="block" style={{scrollMarginTop:"80px"}} />
        <span id="cafes" className="block" style={{scrollMarginTop:"80px"}} />
        <span id="caterers" className="block" style={{scrollMarginTop:"80px"}} />
        <span id="distributors" className="block" style={{scrollMarginTop:"80px"}} />
        <span id="trade" className="block" style={{scrollMarginTop:"80px"}} />

        {/* Tab buttons */}
        <div className="flex gap-2 flex-wrap mb-8">
          {INDUSTRIES.map((item, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full border-[1.5px] text-[13px] font-medium cursor-pointer transition-all duration-200
                ${active === i
                  ? "bg-mrk-green text-white border-mrk-green"
                  : "border-[#ddd] text-[#555] bg-transparent hover:bg-mrk-green hover:text-white hover:border-mrk-green"}`}>
              {item.label}
            </button>
          ))}
        </div>

        {/* Industry content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-[18px] overflow-hidden h-[300px] relative">
            <Image src={ind.img} alt={ind.title} fill className="object-cover" />
          </div>
          <div>
            <h3 className="font-playfair text-[1.75rem] font-bold text-mrk-maroon mb-5">{ind.title}</h3>
            <ul className="list-none mb-7 space-y-3">
              {ind.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[0.9rem] text-[#444] leading-[1.6]">
                  <span className="w-[20px] h-[20px] bg-mrk-green rounded-full flex items-center justify-center flex-shrink-0 mt-[2px]">
                    <svg viewBox="0 0 24 24" fill="white" width="10" height="10">
                      <polyline points="20 6 9 17 4 12" stroke="white" strokeWidth="2.5" fill="none"/>
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <a href={ind.id === "distributors" ? "/contact#distributor" : "tel:18008893701"}
              className="bg-mrk-green text-white px-7 py-3.5 rounded-full text-[0.95rem] font-semibold no-underline hover:bg-[#3a6020] transition-colors duration-200 inline-block">
              {ind.cta}
            </a>
          </div>
        </div>

        {/* ── Hotel Logo Strip — SINGLE ROW, no white boxes ── */}
        <div className="mt-14">
          <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.22em] mb-7"
             style={{ color: "rgba(107,107,107,0.5)" }}>
            Trusted by India&apos;s finest hospitality groups
          </p>

          {/* Single scrolling row with fade edges */}
          <div
            className="relative overflow-hidden py-2"
            style={{
              mask: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMask: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <div
              className="flex items-center w-max"
              style={{
                gap: "48px",
                animation: "marquee 40s linear infinite",
              }}
            >
              {scrollItems.map((hotel, i) => (
                <HotelLogo key={i} hotel={hotel} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
