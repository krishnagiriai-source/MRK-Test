import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";
export const metadata: Metadata = {
  title: "Events & Trade Shows — MRK Foods",
  description: "MRK Foods participates in major food & beverage trade events, expos and exhibitions across India. Stay updated on upcoming events and view our event gallery.",
  alternates: { canonical: `${SITE_CONFIG.url}/events` },
};
const UPCOMING = [
  { name:"Aahar — The International Food & Hospitality Fair", date:"March 2026", location:"Pragati Maidan, New Delhi", desc:"Asia's largest food & hospitality exhibition. Meet our team at our dedicated stall showcasing 50+ brands.", badge:"Annual" },
  { name:"HoReCa Summit India", date:"April 2026", location:"Mumbai", desc:"India's premier hotel, restaurant and catering industry summit. MRK Foods will present new brand launches.", badge:"Industry" },
  { name:"India Food Forum", date:"February 2026", location:"Mumbai", desc:"The largest food retail and FMCG conclave in India. MRK Foods participating as Platinum Sponsor.", badge:"Sponsor" },
];
const PAST = [
  { name:"Aahar 2025",              location:"New Delhi",   year:"2025", highlight:"Launched 8 new brands including Sriraja Panich and Olymp." },
  { name:"HoReCa Summit 2025",      location:"Mumbai",      year:"2025", highlight:"Presented to 500+ chefs and procurement heads from leading hotels." },
  { name:"India Food Forum 2025",   location:"Mumbai",      year:"2025", highlight:"Platinum Sponsor. 1,200+ trade visitors engaged with MRK Foods stall." },
  { name:"Gulfood India 2024",       location:"Mumbai",      year:"2024", highlight:"International food expo — showcased Italian and Asian brand portfolio." },
  { name:"Fine Food India 2024",    location:"New Delhi",   year:"2024", highlight:"Premium gourmet food showcase — Urbani Truffles and Frantoia highlighted." },
  { name:"Foodex India 2024",        location:"Bengaluru",   year:"2024", highlight:"South India's largest food exhibition. Lee Kum Kee live cooking demos." },
];
export default function EventsPage() {
  return (
    <main>
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Events</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">Events & Trade Shows</h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-xl mx-auto leading-[1.75]">Meet the MRK Foods team at India's biggest food and hospitality trade events.</p>
        </RevealWrapper>
      </section>

      <section id="upcoming" className="py-20 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="mb-10">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">📅 Upcoming Events</p>
            <h2 className="font-playfair text-[2.2rem] font-black text-mrk-maroon">Meet Us at These Events</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UPCOMING.map((e, i) => (
              <RevealWrapper key={i} delay={i*80}>
                <div className="bg-white rounded-[20px] p-7 shadow-[0_4px_22px_rgba(0,0,0,0.08)] h-full flex flex-col border-t-4 border-mrk-green">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-mrk-green text-white text-[11px] font-bold px-3 py-1 rounded-full">{e.badge}</span>
                    <span className="text-mrk-gold font-bold text-[13px]">{e.date}</span>
                  </div>
                  <h3 className="font-playfair font-bold text-mrk-maroon text-[1.05rem] mb-2 leading-[1.4]">{e.name}</h3>
                  <p className="text-mrk-green font-medium text-[13px] mb-3">📍 {e.location}</p>
                  <p className="text-[#555] text-[0.83rem] leading-[1.7] flex-1 mb-5">{e.desc}</p>
                  <a href="mailto:info@mrkfoods.in?subject=Event Meeting Request" className="block text-center border border-mrk-green text-mrk-green py-2.5 rounded-full text-[13px] font-semibold no-underline hover:bg-mrk-green hover:text-white transition-all">
                    Request a Meeting →
                  </a>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      <section id="past" className="py-20 px-6 bg-white scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="mb-10">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">🏆 Past Events</p>
            <h2 className="font-playfair text-[2.2rem] font-black text-mrk-maroon">Our Event History</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PAST.map((e, i) => (
              <RevealWrapper key={i} delay={i*60}>
                <div className="bg-mrk-cream rounded-[16px] p-6 h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-mrk-gray font-bold text-[12px]">{e.year}</span>
                    <span className="text-mrk-green text-[12px]">📍 {e.location}</span>
                  </div>
                  <h3 className="font-bold text-mrk-maroon text-[0.92rem] mb-2">{e.name}</h3>
                  <p className="text-[#555] text-[0.82rem] leading-[1.65] italic">&ldquo;{e.highlight}&rdquo;</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-14 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[700px] mx-auto text-center">
          <RevealWrapper>
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon mb-4">Want to Collaborate at an Event?</h2>
            <p className="text-mrk-gray leading-[1.8] mb-6 font-crimson text-[1.05rem]">If you are an event organiser looking for a premium food brand partner, or a buyer who wants to meet our team at an upcoming event, reach out to us.</p>
            <a href="mailto:info@mrkfoods.in?subject=Event Collaboration" className="bg-mrk-green text-white px-8 py-4 rounded-full font-semibold text-[0.95rem] no-underline hover:bg-[#3a6020] transition-colors inline-block">📩 Discuss Event Collaboration</a>
          </RevealWrapper>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
