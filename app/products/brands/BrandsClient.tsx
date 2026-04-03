"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { BRANDS, SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

const COUNTRIES = [
  { id:"all",         label:"🌍 All Brands",       count: BRANDS.length },
  { id:"italy",       label:"🇮🇹 Italy",            count: BRANDS.filter(b=>b.country==="italy").length },
  { id:"spain",       label:"🇪🇸 Spain",            count: BRANDS.filter(b=>b.country==="spain").length },
  { id:"hongkong",    label:"🇭🇰 Hong Kong",        count: BRANDS.filter(b=>b.country==="hongkong").length },
  { id:"thailand",    label:"🇹🇭 Thailand",         count: BRANDS.filter(b=>b.country==="thailand").length },
  { id:"switzerland", label:"🇨🇭 Switzerland",     count: BRANDS.filter(b=>b.country==="switzerland").length },
  { id:"uk",          label:"🇬🇧 United Kingdom",  count: BRANDS.filter(b=>b.country==="uk").length },
  { id:"germany",     label:"🇩🇪 Germany",          count: BRANDS.filter(b=>b.country==="germany").length },
  { id:"greece",      label:"🇬🇷 Greece",           count: BRANDS.filter(b=>b.country==="greece").length },
  { id:"japan",       label:"🇯🇵 Japan",            count: BRANDS.filter(b=>b.country==="japan").length },
  { id:"india",       label:"🇮🇳 India",            count: BRANDS.filter(b=>b.country==="india").length },
  { id:"usa",         label:"🇺🇸 USA",              count: BRANDS.filter(b=>b.country==="usa").length },
];

const CATEGORIES_FILTER = ["All Categories","Sauces & Condiments","Olive Oil","Italian Foods","Flour & Baking","Gourmet & Luxury","Confectionery","Beverages & Coffee","Premium Coffee","Premium Tea","Sweeteners","Condiments","Pasta & Rice","Asian Sauces","Asian Foods","Baking Ingredients","Greek Foods","Fresh Produce","Ultra Premium Olive Oil","Premium Olive Oil"];

export default function BrandsClient() {
  const [activeCountry, setActiveCountry] = useState("all");
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof BRANDS[0] | null>(null);

  const filtered = useMemo(() => BRANDS.filter(b => {
    const matchCountry  = activeCountry === "all" || b.country === activeCountry;
    const matchCategory = activeCategory === "All Categories" || b.cat === activeCategory;
    const matchSearch   = search === "" || b.name.toLowerCase().includes(search.toLowerCase()) || b.cat.toLowerCase().includes(search.toLowerCase()) || b.countryName.toLowerCase().includes(search.toLowerCase());
    return matchCountry && matchCategory && matchSearch;
  }), [activeCountry, activeCategory, search]);

  return (
    <main>
      {/* Hero */}
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Our Portfolio</p>
          <h1 className="font-playfair text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">
            Our Global Brand Partners
          </h1>
          <p className="font-crimson text-[1.15rem] text-white/60 max-w-2xl mx-auto leading-[1.75]">
            500+ premium international brands curated for India&apos;s finest kitchens —
            from Italy, Spain, Hong Kong, Thailand and beyond.
          </p>
          {/* Brand count badges */}
          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {["🇮🇹 Italy · 7","🇪🇸 Spain · 2","🇭🇰 Hong Kong · 1","🇹🇭 Thailand · 2","🇨🇭 Switzerland · 2","🇬🇧 UK · 1"].map(b => (
              <span key={b} className="px-3 py-1 rounded-full bg-white/10 text-white/60 text-[12px] font-medium border border-white/15">{b}</span>
            ))}
          </div>
        </RevealWrapper>
      </section>

      {/* Filters Sticky Bar */}
      <section className="bg-white border-b border-[#f0f0f0] sticky top-[68px] z-40 py-4 px-6">
        <div className="max-w-[1380px] mx-auto space-y-3">
          {/* Country filter */}
          <div className="flex gap-2 flex-wrap">
            {COUNTRIES.map(c => (
              <button key={c.id} onClick={() => setActiveCountry(c.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium cursor-pointer transition-all duration-200 border whitespace-nowrap
                  ${activeCountry === c.id
                    ? "bg-mrk-green text-white border-mrk-green"
                    : "border-[#ddd] text-[#555] bg-white hover:border-mrk-green hover:text-mrk-green"}`}>
                {c.label} <span className="opacity-60 ml-0.5">({c.count})</span>
              </button>
            ))}
          </div>
          {/* Search + Category row */}
          <div className="flex gap-3 flex-wrap items-center">
            <div className="relative flex-1 min-w-[220px] max-w-[360px]">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-mrk-gray text-[0.9rem]" aria-hidden="true">🔍</span>
              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search brands, categories, countries…"
                aria-label="Search brands"
                className="w-full border border-[#ddd] rounded-full pl-10 pr-4 py-2.5 text-[13px] outline-none focus:border-mrk-green transition-colors duration-200"
              />
            </div>
            <select
              value={activeCategory}
              onChange={e => setActiveCategory(e.target.value)}
              aria-label="Filter by category"
              className="border border-[#ddd] rounded-full px-4 py-2.5 text-[13px] outline-none focus:border-mrk-green transition-colors duration-200 bg-white cursor-pointer"
            >
              {CATEGORIES_FILTER.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {(activeCountry !== "all" || activeCategory !== "All Categories" || search) && (
              <button
                onClick={() => { setActiveCountry("all"); setActiveCategory("All Categories"); setSearch(""); }}
                className="text-[12.5px] text-mrk-gray hover:text-mrk-maroon underline cursor-pointer bg-transparent border-none"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Brand Grid */}
      <section className="py-12 px-6 bg-mrk-cream">
        <div className="max-w-[1380px] mx-auto">
          <p className="text-[13px] text-mrk-gray mb-6 font-medium">
            Showing <strong className="text-mrk-maroon">{filtered.length}</strong> of <strong className="text-mrk-maroon">{BRANDS.length}</strong> brands
            {activeCountry !== "all" && ` · ${COUNTRIES.find(c=>c.id===activeCountry)?.label}`}
            {activeCategory !== "All Categories" && ` · ${activeCategory}`}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-[3.5rem] mb-4">🔍</div>
              <h3 className="font-playfair text-[1.5rem] font-bold text-mrk-maroon mb-2">No brands found</h3>
              <p className="text-mrk-gray mb-4">Try adjusting your search or filters.</p>
              <button onClick={() => { setActiveCountry("all"); setActiveCategory("All Categories"); setSearch(""); }}
                className="bg-mrk-green text-white px-6 py-3 rounded-full font-semibold cursor-pointer border-none text-[14px] hover:bg-[#3a6020] transition-colors">
                Show All Brands
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((brand, i) => (
                <div
                  key={i}
                  onClick={() => setSelected(brand)}
                  className="bg-white rounded-[18px] p-6 border border-[#efefef] hover:border-mrk-green hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(74,124,47,0.11)] transition-all duration-300 cursor-pointer flex flex-col"
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${brand.name}`}
                  onKeyDown={e => e.key === "Enter" && setSelected(brand)}
                >
                  {/* Brand name card (logo placeholder) */}
                  <div className="h-[80px] flex items-center justify-center bg-mrk-cream rounded-[12px] mb-4 px-3 border border-[#f0f0f0]">
                    <span className="font-playfair font-black text-mrk-maroon text-center leading-[1.2] text-[1rem] group-hover:text-mrk-green transition-colors">
                      {brand.name}
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[1rem]" aria-hidden="true">{brand.flag}</span>
                    <span className="text-[11.5px] text-mrk-gray">
                      {brand.countryName}{brand.founded ? ` · Est. ${brand.founded}` : ""}
                    </span>
                  </div>

                  <h3 className="font-bold text-mrk-maroon text-[0.92rem] mb-2">{brand.name}</h3>

                  <span className="bg-mrk-green-light text-mrk-green text-[11px] font-semibold px-2.5 py-[3px] rounded-full inline-block mb-3 self-start">
                    {brand.cat}
                  </span>

                  <p className="text-[0.82rem] text-[#666] leading-[1.65] flex-1 mb-4 line-clamp-3">{brand.desc}</p>

                  <button
                    className="w-full border-[1.5px] border-mrk-green text-mrk-green py-2.5 rounded-full text-[13px] font-semibold hover:bg-mrk-green hover:text-white transition-all duration-200 cursor-pointer bg-transparent"
                    aria-label={`View details for ${brand.name}`}
                  >
                    View Brand Details →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brand Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4"
          onClick={e => e.target === e.currentTarget && setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} brand details`}
        >
          <div className="bg-white rounded-[22px] w-full max-w-[520px] max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-[#f0f0f0] flex items-start justify-between sticky top-0 bg-white rounded-t-[22px] z-10">
              <div>
                <span className="bg-mrk-green-light text-mrk-green text-[11px] font-semibold px-2.5 py-[3px] rounded-full inline-block mb-2">{selected.cat}</span>
                <h2 className="font-playfair text-[1.6rem] font-black text-mrk-maroon">{selected.name}</h2>
                <p className="text-mrk-gray text-[13px] mt-1">{selected.flag} {selected.countryName}{selected.founded ? ` · Established ${selected.founded}` : ""}</p>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Close"
                className="border border-[#e5e5e5] rounded-[8px] px-3 py-1.5 text-mrk-gray cursor-pointer bg-transparent hover:border-mrk-maroon hover:text-mrk-maroon transition-colors ml-4 text-sm flex-shrink-0">
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="h-[100px] flex items-center justify-center bg-mrk-cream rounded-[14px] mb-5 border border-[#f0f0f0]">
                <span className="font-playfair font-black text-mrk-maroon text-[1.4rem] text-center px-4">{selected.name}</span>
              </div>
              <p className="text-[0.92rem] text-[#555] leading-[1.8] mb-6">{selected.desc}</p>
              <div className="grid grid-cols-2 gap-3 mb-6 text-[13px]">
                <div className="bg-mrk-cream rounded-[10px] p-3"><span className="text-mrk-gray text-[11px] uppercase font-bold tracking-wider block mb-1">Country</span><span className="font-semibold text-mrk-maroon">{selected.flag} {selected.countryName}</span></div>
                <div className="bg-mrk-cream rounded-[10px] p-3"><span className="text-mrk-gray text-[11px] uppercase font-bold tracking-wider block mb-1">Founded</span><span className="font-semibold text-mrk-maroon">{selected.founded ? selected.founded : "N/A"}</span></div>
                <div className="bg-mrk-cream rounded-[10px] p-3 col-span-2"><span className="text-mrk-gray text-[11px] uppercase font-bold tracking-wider block mb-1">Category</span><span className="font-semibold text-mrk-maroon">{selected.cat}</span></div>
              </div>
              <a href="tel:18008893701"
                className="block text-center bg-mrk-green text-white py-3.5 rounded-full font-semibold text-[14px] no-underline hover:bg-[#3a6020] transition-colors mb-3">
                Enquire About {selected.name} →
              </a>
              <a href={`mailto:info@mrkfoods.in?subject=Enquiry: ${selected.name}&body=Hello MRK Foods, I would like to enquire about ${selected.name} (${selected.cat}).`}
                className="block text-center border border-mrk-green text-mrk-green py-3.5 rounded-full font-semibold text-[14px] no-underline hover:bg-mrk-green hover:text-white transition-all">
                📩 Email Enquiry
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="bg-mrk-maroon py-14 px-6 text-center">
        <RevealWrapper>
          <h2 className="font-playfair text-[2rem] font-black text-white mb-3">Can&apos;t Find Your Brand?</h2>
          <p className="font-crimson text-[1.1rem] text-white/55 mb-6">We carry 500+ brands. Call us and we&apos;ll source it for you.</p>
          <a href="tel:18008893701" className="bg-mrk-green text-white px-8 py-4 rounded-full font-semibold text-[0.95rem] no-underline hover:bg-[#3a6020] transition-colors inline-block">
            ☎ 1800-889-3701 (Toll Free)
          </a>
        </RevealWrapper>
      </section>
    </main>
  );
}
