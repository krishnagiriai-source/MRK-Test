"use client";
import { useState } from "react";
import RevealWrapper from "@/components/RevealWrapper";

const CATALOGUES = [
  {
    id: "asian",
    label: "Asian Catalogue",
    icon: "🥢",
    color: "text-mrk-green bg-mrk-green-light border-mrk-green",
    description:
      "Our complete Asian cuisine range — Lee Kum Kee, Sriraja Panich, Triple Elephant, Kewpie and more. Essential sauces, condiments and ingredients for professional Asian kitchens.",
    filename: "MRK_Asian catalogue.pdf",
    brands: ["Lee Kum Kee", "Triple Elephant", "Yokoso", "Sriraja Panich", "Kewpie"],
    highlights: ["Oyster & hoisin sauces", "Thai chilli sauces", "Japanese condiments", "Asian cooking essentials"],
  },
  {
    id: "cafe",
    label: "Cafe Catalogue",
    icon: "☕",
    color: "text-amber-700 bg-amber-50 border-amber-400",
    description:
      "Everything your café needs — Davidoff, Twinings, Nestlé Nescafé, Molino Pagani, Forno Bonomi and more. Premium beverages, flours and baked goods for hospitality environments.",
    filename: "MRK_Cafe Catalogue.pdf",
    brands: ["Davidoff", "Twinings", "Nestlé", "Molino Pagani", "Forno Bonomi"],
    highlights: ["Premium coffee range", "Specialty teas", "Baking flours", "Italian confectionery"],
  },
  {
    id: "italian",
    label: "Italian Catalogue",
    icon: "🍝",
    color: "text-red-700 bg-red-50 border-red-400",
    description:
      "Authentic Italian products from source to kitchen — Cirio, La Valle, Urbani Truffles, Gallo, Figaro, Frantoia and more. The most comprehensive Italian food catalogue available in India.",
    filename: "MRK_Italian catalogue.pdf",
    brands: ["Cirio", "La Valle", "Urbani Truffles", "Gallo", "Figaro", "Frantoia"],
    highlights: ["San Marzano tomatoes", "Truffle products", "Pasta & rice", "Premium olive oils"],
  },
];

export default function CatalogueClient() {
  const [active, setActive] = useState(0);
  const cat = CATALOGUES[active];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-[900px] mx-auto">
        <RevealWrapper>
          {/* Tab buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {CATALOGUES.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 text-[14px] font-semibold cursor-pointer transition-all duration-200
                  ${active === i
                    ? `${c.color} shadow-[0_4px_16px_rgba(0,0,0,0.1)]`
                    : "border-[#ddd] text-[#666] bg-transparent hover:border-mrk-green hover:text-mrk-green"
                  }`}
              >
                <span className="text-[1.1rem]">{c.icon}</span>
                {c.label}
              </button>
            ))}
          </div>

          {/* Catalogue card */}
          <div className="bg-mrk-cream rounded-[24px] p-8 md:p-12 shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-[#e8e8e8]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              {/* Left: info */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[3rem] leading-none">{cat.icon}</span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mrk-green mb-1">
                      MRK Foods
                    </p>
                    <h2 className="font-playfair text-[1.8rem] font-black text-mrk-maroon leading-[1.15]">
                      {cat.label}
                    </h2>
                  </div>
                </div>
                <p className="text-[#555] leading-[1.8] text-[0.92rem] mb-6">
                  {cat.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-8">
                  {cat.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-[0.87rem] text-[#444]">
                      <span className="w-5 h-5 bg-mrk-green rounded-full flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 24 24" fill="white" width="10" height="10">
                          <polyline points="20 6 9 17 4 12" stroke="white" strokeWidth="2.5" fill="none" />
                        </svg>
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Key brands */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-mrk-gray mb-2">
                    Key Brands Included
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.brands.map((b) => (
                      <span
                        key={b}
                        className="bg-white border border-[#e0e0e0] text-[#555] text-[12px] px-3 py-1 rounded-full font-medium"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: download card */}
              <div className="bg-mrk-dark rounded-[20px] p-8 flex flex-col items-center text-center gap-6">
                <div className="w-24 h-28 bg-white/10 rounded-[14px] flex flex-col items-center justify-center border-2 border-white/20 gap-2">
                  <span className="text-[2.5rem]">📄</span>
                  <span className="text-white/50 text-[10px] font-bold uppercase tracking-wider">PDF</span>
                </div>
                <div>
                  <p className="text-mrk-gold font-bold text-[1rem] mb-1">{cat.label}</p>
                  <p className="text-white/40 text-[12px]">{cat.filename}</p>
                </div>
                <a
                  href={`/${cat.filename}`}
                  download={cat.filename}
                  className="w-full bg-mrk-gold text-mrk-dark py-4 rounded-full font-bold text-[15px] no-underline hover:bg-[#d4b05a] transition-colors duration-200 inline-block"
                >
                  ⬇ Download PDF
                </a>
                <a
                  href={`/${cat.filename}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border-2 border-white/25 text-white/80 py-3.5 rounded-full font-medium text-[14px] no-underline hover:bg-white/10 hover:border-white/40 transition-all duration-200 inline-block"
                >
                  🔍 Preview in Browser
                </a>
                <p className="text-white/30 text-[11px] leading-[1.6]">
                  PDF format · Free download<br />
                  No registration required
                </p>
              </div>
            </div>
          </div>

          {/* All 3 quick links */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CATALOGUES.map((c, i) => (
              <a
                key={c.id}
                href={`/${c.filename}`}
                download={c.filename}
                className="flex items-center gap-3 bg-mrk-cream rounded-[14px] px-5 py-4 no-underline hover:bg-mrk-green-light hover:-translate-y-0.5 transition-all duration-200 border border-[#e8e8e8] group"
              >
                <span className="text-[1.4rem] flex-shrink-0">{c.icon}</span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-mrk-maroon group-hover:text-mrk-green transition-colors truncate">
                    {c.label}
                  </p>
                  <p className="text-[11px] text-mrk-gray truncate">{c.filename}</p>
                </div>
                <span className="ml-auto text-mrk-green flex-shrink-0">⬇</span>
              </a>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
