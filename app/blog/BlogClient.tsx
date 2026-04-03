"use client";
import { useState } from "react";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";

const ARTICLES = [
  // ── PRODUCT INSIGHT ─────────────────────────────────────────────────────
  {
    cat: "Product Insight", tag: "🌿",
    title: "Why Lee Kum Kee Oyster Sauce is Non-Negotiable in Every 5-Star Asian Kitchen",
    excerpt: "For over 8 years, India's top hotel chefs have relied on Lee Kum Kee's authentic oyster sauce. We explore what makes it the gold standard in Asian cuisine.",
    date: "March 2025", read: "5 min read",
    img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=85",
  },
  {
    cat: "Product Insight", tag: "🫒",
    title: "Figaro vs Frantoia: Which Olive Oil is Right for Your Kitchen?",
    excerpt: "Both brands are stocked by MRK Foods, but they serve different purposes. We break down the key differences for procurement managers and chefs.",
    date: "January 2025", read: "6 min read",
    img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=85",
  },
  {
    cat: "Product Insight", tag: "🍄",
    title: "Urbani Truffles — Understanding the Truffle Hierarchy for Professional Kitchens",
    excerpt: "From summer black truffles to the prized Périgord white, we decode the Urbani portfolio and guide kitchens on selecting the right grade for each application.",
    date: "December 2024", read: "7 min read",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=85",
  },
  {
    cat: "Product Insight", tag: "🌾",
    title: "Molino Pagani '00' Flour — Why Professional Bakers Refuse to Substitute",
    excerpt: "The Italian stone-milling process gives Molino Pagani its incomparable texture. Here's what makes it the flour of choice for pastry kitchens across India.",
    date: "November 2024", read: "5 min read",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=85",
  },
  // ── CHEF RECIPE ──────────────────────────────────────────────────────────
  {
    cat: "Chef Recipe", tag: "🍝",
    title: "Authentic Carbonara with Molino Pagani '00' Flour — Chef Marco Fernandes",
    excerpt: "JW Marriott's Head Chef shares his signature carbonara recipe using Molino Pagani's finest Italian pasta flour. A masterclass in Italian cuisine.",
    date: "February 2025", read: "7 min read",
    img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800&q=85",
  },
  {
    cat: "Chef Recipe", tag: "🍚",
    title: "Black Truffle Risotto Using Urbani Truffles — Chef Rajesh Kumar",
    excerpt: "Taj Lands End's Executive Chef shares his prized truffle risotto recipe — the dish that made MRK Foods his most trusted ingredient supplier.",
    date: "December 2024", read: "8 min read",
    img: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800&q=85",
  },
  {
    cat: "Chef Recipe", tag: "🌶️",
    title: "Thai Basil Stir-Fry with Sriraja Panich — Chef Arun Sundaram, ITC Hotels",
    excerpt: "Corporate Chef at ITC Hotels demonstrates how Sriraja Panich's balance of heat and vinegar lifts a simple stir-fry into something the dining room talks about.",
    date: "October 2024", read: "6 min read",
    img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=85",
  },
  {
    cat: "Chef Recipe", tag: "🫒",
    title: "Burrata with Figaro Extra Virgin & Heirloom Tomatoes — Chef Priya Nair",
    excerpt: "Grand Hyatt Mumbai's Executive Chef reveals the elegant starter that has become her restaurant's signature, built entirely around the quality of Figaro's cold-pressed oil.",
    date: "September 2024", read: "5 min read",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=85",
  },
  // ── INDUSTRY NEWS ────────────────────────────────────────────────────────
  {
    cat: "Industry News", tag: "📰",
    title: "MRK Foods at Aahar 2025 — Launching 8 New International Brands in India",
    excerpt: "MRK Foods unveiled 8 new international brand partnerships at Aahar 2025, including Sriraja Panich from Thailand and Olymp from Greece.",
    date: "March 2025", read: "4 min read",
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=85",
  },
  {
    cat: "Industry News", tag: "🏨",
    title: "How India's 5-Star Hotels Are Elevating Their Menus with Imported Ingredients",
    excerpt: "A deep dive into how premium food imports are transforming the F&B offering at Taj, Oberoi, Marriott and ITC properties across India.",
    date: "November 2024", read: "9 min read",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=85",
  },
  {
    cat: "Industry News", tag: "📈",
    title: "India's Gourmet Food Import Sector Set to Cross ₹5,000 Crore by 2027",
    excerpt: "Industry data points to accelerating demand for authentic international ingredients across hospitality, modern trade, and direct-to-consumer channels in India.",
    date: "October 2024", read: "6 min read",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85",
  },
  {
    cat: "Industry News", tag: "🏭",
    title: "MRK Foods Expands Cold-Chain Capability with New Pune Distribution Centre",
    excerpt: "The state-of-the-art facility strengthens MRK Foods' pan-India logistics network, ensuring freshness standards are maintained from warehouse to professional kitchen.",
    date: "August 2024", read: "4 min read",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=85",
  },
];

const CATS = ["All Articles", "Product Insight", "Chef Recipe", "Industry News"];

export default function BlogClient() {
  const [active, setActive] = useState("All Articles");

  const filtered = active === "All Articles"
    ? ARTICLES
    : ARTICLES.filter(a => a.cat === active);

  return (
    <main>
      {/* Hero */}
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-mrk-gold mb-3">Knowledge Hub</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">
            MRK Foods Blog
          </h1>
          <p className="text-[1.05rem] text-white/55 max-w-xl mx-auto leading-[1.8]">
            Recipes, product insights, chef stories and news from India&apos;s premium food import industry.
          </p>
        </RevealWrapper>
      </section>

      {/* Articles */}
      <section id="latest" className="py-16 px-6 bg-[#FAF7F2] scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">

          {/* ── Premium filter bar ── */}
          <div className="flex justify-center mb-14">
            <div
              className="inline-flex items-center gap-1 p-1.5 rounded-full"
              style={{
                background: "#fff",
                border: "1px solid rgba(61,10,10,0.10)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
              }}
            >
              {CATS.map(cat => {
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className="relative px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-250 border-none cursor-pointer outline-none whitespace-nowrap"
                    style={{
                      background: isActive
                        ? "linear-gradient(135deg, #3D0A0A 0%, #6B1515 100%)"
                        : "transparent",
                      color: isActive ? "#C9A84C" : "#555",
                      fontWeight: isActive ? 600 : 400,
                      letterSpacing: isActive ? "-0.01em" : "0",
                      boxShadow: isActive ? "0 2px 12px rgba(61,10,10,0.22)" : "none",
                    }}
                  >
                    {cat}
                    {isActive && (
                      <span
                        className="absolute bottom-1.5 left-1/2"
                        style={{
                          width: "18px",
                          height: "1.5px",
                          background: "#C9A84C",
                          transform: "translateX(-50%)",
                          borderRadius: "2px",
                          display: "block",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Cards grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((a, i) => (
              <RevealWrapper key={`${active}-${i}`} delay={i * 60}>
                <article
                  className="bg-white rounded-[18px] overflow-hidden h-full flex flex-col group"
                  style={{
                    boxShadow: "0 2px 18px rgba(0,0,0,0.07)",
                    transition: "box-shadow 0.3s ease, transform 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 36px rgba(61,10,10,0.12)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 18px rgba(0,0,0,0.07)";
                  }}
                >
                  {/* Image — fixed 56.25% aspect ratio (16:9) */}
                  <div className="relative w-full overflow-hidden flex-shrink-0" style={{ paddingTop: "56.25%" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={a.img}
                      alt={a.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-600"
                      style={{ objectPosition: "center center" }}
                    />
                    {/* Category badge */}
                    <div className="absolute top-3.5 left-3.5">
                      <span
                        className="text-[11px] font-semibold px-3 py-1.5 rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.95)",
                          color: "#3D0A0A",
                          letterSpacing: "0.02em",
                          backdropFilter: "blur(4px)",
                          boxShadow: "0 1px 6px rgba(0,0,0,0.12)",
                        }}
                      >
                        {a.tag} {a.cat}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Meta row */}
                    <div
                      className="flex items-center gap-2.5 mb-4"
                      style={{ fontSize: "11.5px", color: "#999", letterSpacing: "0.01em" }}
                    >
                      <span>{a.date}</span>
                      <span style={{ color: "#C9A84C", fontSize: "8px" }}>◆</span>
                      <span>{a.read}</span>
                    </div>

                    {/* Title */}
                    <h2
                      className="font-playfair font-bold text-mrk-maroon mb-3 flex-1"
                      style={{ fontSize: "1.02rem", lineHeight: "1.5", letterSpacing: "-0.015em" }}
                    >
                      {a.title}
                    </h2>

                    {/* Excerpt */}
                    <p
                      className="mb-5"
                      style={{ fontSize: "0.82rem", lineHeight: "1.75", color: "#666" }}
                    >
                      {a.excerpt}
                    </p>

                    {/* CTA */}
                    <div
                      className="flex items-center gap-1.5 font-semibold"
                      style={{ fontSize: "12.5px", color: "#4A7C2F", letterSpacing: "0.01em" }}
                    >
                      Read Article
                      <span style={{ transition: "transform 0.2s ease" }}>→</span>
                    </div>
                  </div>
                </article>
              </RevealWrapper>
            ))}
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-10" style={{ borderTop: "1px solid rgba(61,10,10,0.08)" }}>
            <p style={{ color: "#999", fontSize: "0.95rem", marginBottom: "20px" }}>
              More articles coming soon. Subscribe to our newsletter for updates.
            </p>
            <a
              href="mailto:info@mrkfoods.in?subject=Blog Newsletter Subscription"
              className="no-underline inline-block"
              style={{
                background: "linear-gradient(135deg, #3D0A0A 0%, #6B1515 100%)",
                color: "#C9A84C",
                padding: "14px 32px",
                borderRadius: "999px",
                fontWeight: 600,
                fontSize: "13.5px",
                letterSpacing: "0.01em",
              }}
            >
              📩 Subscribe for Updates
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
