import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";
export const metadata: Metadata = {
  title: "Corporate Gifting & Festive Hampers — MRK Foods",
  description: "Premium corporate gifting and festive hampers from MRK Foods. Curated with 500+ international brands. Custom gift boxes, bulk orders, Diwali hampers, pan-India delivery.",
  alternates: { canonical: `${SITE_CONFIG.url}/gifting` },
};
const GIFT_TYPES = [
  { ico:"🎁", title:"Corporate Gifting", tag:"Business Gifts", price:"From ₹999/box",
    features:["Custom branding & logo printing","Minimum 25 boxes per order","Pan-India delivery","Dedicated account manager","Invoice & GST bill provided"],
    desc:"Impress clients, partners and employees with premium imported food hampers. From a selection of 500+ international brands, we curate hampers that reflect the prestige of your organisation.",
    img:"https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=80" },
  { ico:"🪔", title:"Festive Hampers", tag:"Season Special", price:"From ₹799/box",
    features:["Diwali, Eid, Christmas, Holi","Ready-to-ship curated boxes","Custom message card included","Premium gift wrapping","Available Oct–Jan especially"],
    desc:"Celebrate every festive season with beautifully curated hampers of the world's finest food brands. Our festive collections are crafted to delight recipients and reflect the warmth of every occasion.",
    img:"https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80" },
  { ico:"✨", title:"Custom Gift Boxes", tag:"Bespoke Curation", price:"From ₹1,499/box",
    features:["Choose your own brands","Custom packaging design","White-label options","Photo-ready presentation","Minimum 10 boxes"],
    desc:"Bespoke gift boxes designed to your exact specifications. Choose your brands, packaging, personalisation cards and presentation style for a truly memorable gifting experience.",
    img:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80" },
  { ico:"📦", title:"Bulk Orders", tag:"Volume Pricing", price:"Best rates 100+ units",
    features:["100+ units for max discount","Multiple delivery locations","Scheduled dispatch","Dedicated logistics team","Volume-based pricing slabs"],
    desc:"For large-scale corporate or institutional gifting, our bulk order programme offers the best pricing, flexible delivery scheduling and dedicated end-to-end support from our team.",
    img:"https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=85" },
];
const POPULAR_BRANDS = ["Lee Kum Kee","Figaro","Urbani Truffles","Twinings","Davidoff","Forno Bonomi","La Valle","Cirio"];
const PROCESS = [
  { step:"01", title:"Choose Your Type", desc:"Pick from corporate, festive, custom or bulk — we guide you through options." },
  { step:"02", title:"Select Your Brands", desc:"Pick from our 500+ premium international brand portfolio." },
  { step:"03", title:"Customise Packaging", desc:"Add your logo, message card, and choose premium gift wrapping." },
  { step:"04", title:"We Handle the Rest", desc:"We pack, brand, and deliver pan-India on your schedule." },
];
export default function GiftingPage() {
  return (
    <main>
      <section className="bg-mrk-dark py-24 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Premium Gifting</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.8rem)] font-black text-white leading-[1.1] mb-5">
            Make Every Occasion<br /><span className="text-mrk-gold">Extraordinary</span>
          </h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-2xl mx-auto leading-[1.75] mb-8">
            Premium gifting solutions curated from 500+ international brands — for corporates, festivals, celebrations and bulk orders across India.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="tel:18008893701" className="bg-mrk-gold text-mrk-dark px-6 py-3 rounded-full font-bold text-[14px] no-underline hover:bg-[#d4b05a] transition-colors">☎ Discuss Your Requirements</a>
            <a href="mailto:info@mrkfoods.in?subject=Gifting Enquiry" className="border border-white/40 text-white px-6 py-3 rounded-full font-medium text-[14px] no-underline hover:bg-white/10 transition-colors">📩 Email Gifting Team</a>
          </div>
        </RevealWrapper>
      </section>

      <section id="corporate" className="py-20 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          {/* Hash anchors for sub-nav items */}
          <span id="festive" className="block" style={{scrollMarginTop:"80px"}} />
          <span id="custom" className="block" style={{scrollMarginTop:"80px"}} />
          <span id="bulk" className="block" style={{scrollMarginTop:"80px"}} />
          <RevealWrapper className="text-center mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Our Gift Solutions</p>
            <h2 className="font-playfair text-[2.4rem] font-black text-mrk-maroon">Choose Your Gifting Type</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GIFT_TYPES.map((g, i) => (
              <RevealWrapper key={i} delay={i * 80}>
                <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_4px_28px_rgba(0,0,0,0.09)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(61,10,10,0.14)] transition-all duration-300 h-full flex flex-col">
                  {/* Image — shorter */}
                  <div className="relative h-[155px] overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.img} alt={g.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]" />
                    <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(61,10,10,0.75) 0%,transparent 60%)"}} />
                    <div className="absolute bottom-3 left-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full" style={{background:"rgba(201,168,76,0.92)",color:"#1a0a00"}}>{g.tag}</span>
                    </div>
                    <div className="absolute top-3 right-3 text-[1.6rem]">{g.ico}</div>
                  </div>
                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-playfair text-[1.2rem] font-bold text-mrk-maroon">{g.title}</h3>
                      <span className="text-mrk-green font-semibold text-[11.5px] flex-shrink-0 ml-2 bg-mrk-green-light px-2.5 py-0.5 rounded-full">{g.price}</span>
                    </div>
                    <p className="text-[#666] text-[0.82rem] leading-[1.7] mb-4 flex-1">{g.desc}</p>
                    <ul className="space-y-1.5 mb-5">
                      {g.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-[12px] text-[#444]">
                          <span className="w-[14px] h-[14px] rounded-full bg-mrk-maroon flex items-center justify-center flex-shrink-0">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="3" width="7" height="7"><polyline points="20 6 9 17 4 12"/></svg>
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a href={`mailto:info@mrkfoods.in?subject=${g.title} Enquiry`}
                      className="block text-center py-3 rounded-full font-semibold text-[13px] no-underline transition-all duration-200 text-white"
                      style={{background:"linear-gradient(135deg,#3D0A0A 0%,#6B1515 100%)"}}
                    >
                      Enquire About {g.title} →
                    </a>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-10">
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon">Popular Brands in Our Hampers</h2>
            <p className="text-mrk-gray mt-2 font-crimson text-[1.05rem]">Every hamper is curated with authentic internationally sourced products</p>
          </RevealWrapper>
          <div className="flex flex-wrap gap-3 justify-center">
            {POPULAR_BRANDS.map((b, i) => (
              <RevealWrapper key={i} delay={i * 50}>
                <span className="bg-mrk-cream border border-[#e5e5e5] text-mrk-maroon font-playfair font-bold px-5 py-2.5 rounded-full text-[14px] hover:border-mrk-green hover:text-mrk-green transition-colors cursor-default">{b}</span>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-mrk-cream">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Simple Process</p>
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon">How It Works</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <RevealWrapper key={i} delay={i * 80}>
                <div className="bg-white rounded-[18px] p-7 text-center shadow-[0_3px_18px_rgba(0,0,0,0.07)] h-full">
                  <div className="font-playfair text-[2.8rem] font-black text-mrk-green-light leading-none mb-3">{p.step}</div>
                  <h3 className="font-bold text-mrk-maroon mb-2 text-[0.95rem]">{p.title}</h3>
                  <p className="text-mrk-gray text-[0.83rem] leading-[1.7]">{p.desc}</p>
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
