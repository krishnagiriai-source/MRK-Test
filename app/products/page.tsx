import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, BRANDS, SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "All Products — 500+ Premium International Brands",
  description: "Browse MRK Foods' complete product range — Asian sauces, Italian cuisine, olive oils, coffee & tea, gourmet & truffle, flour & baking. 500+ brands from 15+ countries.",
  alternates: { canonical: `${SITE_CONFIG.url}/products` },
  openGraph: {
    title: "MRK Foods Products — 500+ Premium International Brands",
    description: "Asian Cuisine, Italian Foods, Olive Oils, Coffee & Tea, Gourmet & Truffle, Flour & Baking — all from 500+ international brands.",
  },
};

const BRAND_HIGHLIGHTS = BRANDS.slice(0, 12);

export default function ProductsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Our Range</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">
            All Products
          </h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-xl mx-auto leading-[1.75]">
            500+ premium international brands across 6 core categories — curated for India&apos;s finest professional kitchens.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            <Link href="/products/brands" className="bg-mrk-gold text-mrk-dark px-6 py-3 rounded-full font-bold text-[14px] no-underline hover:bg-[#d4b05a] transition-colors">Browse All 22 Brands</Link>
            <a href="/catalogue" className="border border-white/40 text-white px-6 py-3 rounded-full font-medium text-[14px] no-underline hover:bg-white/10 transition-colors">📄 Download Catalogue</a>
          </div>
        </RevealWrapper>
      </section>

      {/* Categories */}
      <section id="categories" className="py-20 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Browse By Category</p>
            <h2 className="font-playfair text-[2.4rem] font-black text-mrk-maroon">6 Core Categories</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, i) => (
              <RevealWrapper key={i} delay={i * 80}>
                <div className="group relative rounded-[20px] overflow-hidden h-[280px] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.07]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 to-transparent group-hover:from-mrk-maroon/90 group-hover:to-mrk-maroon/25 transition-all duration-300" />
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-mrk-leaf rounded-[20px] transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-[1.8rem] mb-1.5">{cat.emoji}</div>
                    <h2 className="font-playfair text-white text-[1.2rem] font-bold mb-1">{cat.name}</h2>
                    <p className="text-white/72 text-[0.8rem] mt-1.5 leading-[1.5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">{cat.desc}</p>
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">Key Brands</p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.brands.slice(0,3).map(b => (
                          <span key={b} className="bg-white/20 text-white text-[10.5px] px-2 py-0.5 rounded-full">{b}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brand Highlights */}
      <section id="featured" className="py-20 px-6 bg-white scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Brand Spotlight</p>
            <h2 className="font-playfair text-[2.4rem] font-black text-mrk-maroon">Featured Brand Partners</h2>
            <p className="font-crimson text-[1.05rem] text-mrk-gray mt-2">A selection from our portfolio of 22+ international brand partners</p>
          </RevealWrapper>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {BRAND_HIGHLIGHTS.map((b, i) => (
              <RevealWrapper key={i} delay={i * 40}>
                <Link href="/products/brands"
                  className="bg-mrk-cream rounded-[14px] p-5 flex flex-col items-center text-center hover:bg-mrk-green-light hover:-translate-y-1 transition-all duration-300 no-underline group h-full">
                  <div className="text-[1.5rem] mb-2">{b.flag}</div>
                  <p className="font-playfair font-black text-mrk-maroon text-[0.8rem] leading-[1.3] group-hover:text-mrk-green transition-colors">{b.name}</p>
                  <p className="text-mrk-gray text-[10px] mt-1">{b.countryName}</p>
                </Link>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper className="text-center mt-10">
            <Link href="/products/brands"
              className="bg-mrk-green text-white px-8 py-4 rounded-full font-semibold text-[0.95rem] no-underline hover:bg-[#3a6020] transition-colors inline-flex items-center gap-2">
              View All 22 Brands →
            </Link>
          </RevealWrapper>
        </div>
      </section>

      {/* Catalogue CTA */}
      <section className="py-16 px-6 bg-mrk-cream">
        <div className="max-w-[900px] mx-auto">
          <RevealWrapper>
            <div className="bg-mrk-dark rounded-[22px] p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Product Catalogue</p>
                <h2 className="font-playfair text-[2rem] font-black text-white mb-3">Download Our Full Catalogue</h2>
                <p className="text-white/55 leading-[1.75] text-[0.92rem]">Browse all 500+ products with descriptions, pack sizes, and pricing guidance. Available in PDF format for procurement managers and chefs.</p>
              </div>
              <div className="flex-shrink-0 flex flex-col gap-3">
                <a href="/catalogue"
                  className="bg-mrk-gold text-mrk-dark px-7 py-3.5 rounded-full font-bold text-[14px] no-underline hover:bg-[#d4b05a] transition-colors whitespace-nowrap text-center">
                  📄 Download Catalogue
                </a>
                <a href="tel:18008893701"
                  className="border border-white/30 text-white px-7 py-3.5 rounded-full font-medium text-[14px] no-underline hover:bg-white/10 transition-colors whitespace-nowrap text-center">
                  ☎ 1800-889-3701
                </a>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
