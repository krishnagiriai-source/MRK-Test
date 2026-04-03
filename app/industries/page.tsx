import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Industries We Serve — Hotels, Restaurants, Cafes & More",
  description: "MRK Foods serves 5-star hotels, restaurants, cafes, caterers, distributors and modern trade across India. Premium imported food supply for every segment of India's food industry.",
  alternates: { canonical: `${SITE_CONFIG.url}/industries` },
};

const CLIENTS = [
  { name:"Taj Hotels",      type:"Luxury Hotel",       desc:"Serving all Taj properties across India with Lee Kum Kee, Urbani Truffles, La Valle and more." },
  { name:"The Oberoi",      type:"Luxury Hotel",       desc:"Trusted partner for The Oberoi Group's premium kitchen requirements nationwide." },
  { name:"Marriott India",  type:"International Hotel", desc:"Pan-India supply across all Marriott-branded properties with consistent quality." },
  { name:"ITC Hotels",      type:"Luxury Hotel",       desc:"Preferred supplier for ITC's culinary portfolio — from Asian to Italian kitchens." },
  { name:"Grand Hyatt",     type:"Luxury Hotel",       desc:"Key supplier for Grand Hyatt's food & beverage operations across India." },
  { name:"JW Marriott",     type:"Luxury Hotel",       desc:"Supplying authentic imported brands to JW Marriott kitchens across multiple cities." },
  { name:"Radisson Hotels", type:"International Hotel", desc:"Premium food supply for Radisson's India operations." },
  { name:"ISTA Hotels",     type:"Business Hotel",     desc:"Reliable supply partner ensuring consistent quality across ISTA properties." },
];

export default function IndustriesPage() {
  return (
    <main>
      <section className="bg-mrk-maroon py-24 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Who We Serve</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.8rem)] font-black text-white leading-[1.1] mb-5">
            Trusted By India&apos;s Most<br />Prestigious Institutions
          </h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-2xl mx-auto leading-[1.75]">
            From 5-star hotels to modern trade, from caterers to distributors — MRK Foods is the preferred supply partner across every segment of India&apos;s food industry.
          </p>
        </RevealWrapper>
      </section>
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Our Clients</p>
            <h2 className="font-playfair text-[2.4rem] font-black text-mrk-maroon">Brands That Trust MRK Foods</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLIENTS.map((c, i) => (
              <RevealWrapper key={i} delay={i * 60}>
                <div className="bg-mrk-cream rounded-[18px] p-6 h-full">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-mrk-green bg-mrk-green-light px-3 py-1 rounded-full inline-block mb-3">{c.type}</span>
                  <h3 className="font-playfair font-bold text-mrk-maroon text-[1.1rem] mb-2">{c.name}</h3>
                  <p className="text-[#555] text-[0.82rem] leading-[1.65]">{c.desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-mrk-cream">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-10">
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon">Why Industry Leaders Choose MRK Foods</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { ico:"🌍", title:"500+ International Brands", desc:"Single-source procurement from one trusted partner covering all your kitchen's needs." },
              { ico:"🚚", title:"Pan-India Logistics",        desc:"8 offices, cold-chain capability, and reliable delivery timelines across India." },
              { ico:"👤", title:"Dedicated Account Manager",  desc:"One point of contact for orders, queries, and relationship management." },
              { ico:"✅", title:"Quality Assurance",          desc:"Every product is authentic, import-certified, and quality-checked before dispatch." },
              { ico:"📊", title:"Volume Pricing",             desc:"Competitive pricing tiers based on order frequency and volume for regular partners." },
              { ico:"🤝", title:"27 Years of Reliability",   desc:"Since 1997 — a track record of on-time delivery and consistent service." },
            ].map((f, i) => (
              <RevealWrapper key={i} delay={i * 60}>
                <div className="bg-white rounded-[16px] p-6 shadow-[0_3px_16px_rgba(0,0,0,0.07)]">
                  <div className="text-[2rem] mb-3">{f.ico}</div>
                  <h3 className="font-bold text-mrk-maroon mb-2">{f.title}</h3>
                  <p className="text-[#555] text-[0.85rem] leading-[1.7]">{f.desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
