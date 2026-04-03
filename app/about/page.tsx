import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";
import MilestonesTimeline from "@/components/sections/MilestonesTimeline";

export const metadata: Metadata = {
  title: "About Us — 27 Years of Culinary Excellence",
  description: "MRK Foods Private Limited was founded in 1997 by Mr. Dhiraj Dama. From a small trading firm to India's #1 food import partner with ₹228 Crore revenue and 8 offices pan-India.",
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
  openGraph: {
    title: "About MRK Foods — India's Most Trusted Food Import Partner Since 1997",
    description: "Founded 1997 by Mr. Dhiraj Dama. ₹228 Crore revenue. 213+ team. 8 offices. Serving 80% of India's 5-star hotels.",
  },
};

const milestones = [
  { year:"1997", event:"MRK Foods founded by Mr. Dhiraj Dama in Mumbai. First office in Bhandup West." },
  { year:"2000", event:"Secured first major partnership with Taj Hotels group. Lee Kum Kee distribution rights acquired." },
  { year:"2005", event:"Expanded to Delhi. Crossed ₹25 Crore annual revenue. Team strength reached 50+." },
  { year:"2010", event:"Added Kolkata and Hyderabad offices. Portfolio expanded to 200+ brands across 15 countries." },
  { year:"2015", event:"Launched School for European Pastry (SEP) — sister company for professional culinary education." },
  { year:"2018", event:"Opened Chennai and Bengaluru offices. Revenue crossed ₹100 Crore milestone." },
  { year:"2022", event:"Pune office opened. Portfolio reached 400+ brands. Pan-India presence with 8 offices." },
  { year:"2024", event:"Revenue reaches ₹228 Crore. 213+ team members. 500+ international brands. India's undisputed #1." },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-mrk-maroon py-24 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">About MRK Foods</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.8rem)] font-black text-white leading-[1.1] mb-5">
            27 Years of Culinary Excellence
          </h1>
          <p className="font-crimson text-[1.2rem] text-white/65 max-w-2xl mx-auto leading-[1.75]">
            From a passionate vision in Mumbai in 1997 to India&apos;s most trusted food import partner —
            the MRK Foods story is one of integrity, quality and unwavering commitment to India&apos;s finest kitchens.
          </p>
        </RevealWrapper>
      </section>

      {/* Founder */}
      <section id="story" className="py-12 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[960px] mx-auto">
          <RevealWrapper>
            <div className="bg-white rounded-[24px] p-8 md:p-12 shadow-[0_8px_50px_rgba(0,0,0,0.08)]">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Photo column */}
                <div className="flex-shrink-0 text-center md:pt-2">
                  <div className="w-[190px] h-[220px] rounded-[18px] border-[3px] border-mrk-green mx-auto mb-3 overflow-hidden shadow-[0_8px_32px_rgba(74,124,47,0.18)]">
                    <img
                      src="/dhiraj-dama.png"
                      alt="Mr. Dhiraj Dama"
                      className="w-full h-full object-cover object-top"
                      style={{ imageRendering: "crisp-edges" }}
                    />
                  </div>
                  <p className="font-playfair font-bold text-mrk-maroon text-[0.95rem] leading-[1.3]">Mr. Dhiraj Dama</p>
                  <p className="text-mrk-green text-[0.75rem] font-semibold tracking-[0.06em] uppercase mt-[3px]">Founder & Managing Director</p>
                </div>
                {/* Text column */}
                <div className="flex-1">
                  <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon mb-3">Our Founder&apos;s Vision</h2>
                  <blockquote className="font-playfair text-[1.15rem] italic text-mrk-green border-l-4 border-mrk-green pl-5 leading-[1.6] mb-4">
                    &ldquo;We don&apos;t just distribute food. We build international brands in India.&rdquo;
                  </blockquote>
                  <p className="text-[#555] leading-[1.75] text-[0.93rem] mb-2.5">
                    MRK Foods was founded on a clear and ambitious belief: India deserves access to the world&apos;s finest ingredients — delivered with uncompromising integrity, reliability, and purpose. What began as a focused import initiative has evolved into a trusted bridge between leading international manufacturers and India&apos;s rapidly advancing hospitality and retail landscape.
                  </p>
                  <p className="text-[#555] leading-[1.75] text-[0.93rem] mb-2.5">
                    From inception, our philosophy has remained resolute — quality is non-negotiable, partnerships are cultivated for the long term, and growth is pursued with discipline and sustainability.
                  </p>
                  <p className="text-[#555] leading-[1.75] text-[0.93rem] mb-2.5">
                    Over the years, we have had the privilege of representing globally renowned brands such as Lee Kum Kee, Splenda, Figaro, Bonomi, and Kewpie, among others — each synonymous with excellence in its category. As India&apos;s culinary ecosystem continues to evolve, driven by progressive chefs and increasingly discerning consumers, our role has expanded beyond distribution.
                  </p>
                  <p className="text-[#555] leading-[1.75] text-[0.93rem]">
                    Through robust supply networks, strategic culinary collaborations, and the establishment of SEP, we are committed to nurturing talent, advancing knowledge, and shaping the future of hospitality in India.
                  </p>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Key Stats */}
      {/* Mission, Vision, Values */}
      <section id="who" className="py-20 px-6 bg-white scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-12">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">What Drives Us</p>
            <h2 className="font-playfair text-[2.5rem] font-black text-mrk-maroon">Mission & Vision</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              { ico:"🎯", title:"Our Mission", text:"To source and deliver the finest international food brands with uncompromised quality and regulatory compliance — empowering HoReCa and retail partners through curated products, culinary expertise, and meaningful collaborations." },
              { ico:"🔭", title:"Our Vision",  text:"To become India's most trusted gateway for global gourmet excellence — bringing world-class flavours, innovation, and quality to every professional kitchen and premium table." },
            ].map((c, i) => (
              <RevealWrapper key={i} delay={i * 100}>
                <div className="bg-mrk-maroon rounded-[20px] p-9 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(61,10,10,0.25)]">
                  <div className="text-[2.5rem] mb-4">{c.ico}</div>
                  <h3 className="font-playfair text-[1.35rem] font-bold mb-3 text-white">{c.title}</h3>
                  <p className="leading-[1.75] text-[0.9rem] text-white/70">{c.text}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership anchor */}
      <span id="leadership" className="block" style={{scrollMarginTop:"80px"}} />

      {/* Timeline */}
      <MilestonesTimeline />

      <CTASection />
    </main>
  );
}
