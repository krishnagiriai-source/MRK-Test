import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import ContactFormClient from "./ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us — MRK Foods Private Limited",
  description: "Contact MRK Foods Private Limited. Call Toll Free 1800-889-3701, email info@mrkfoods.in, WhatsApp, or submit a sales enquiry, complaint or support request online.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
  openGraph: {
    title: "Contact MRK Foods — Sales, Support & Complaints",
    description: "Reach us by phone, email, WhatsApp or fill our online form. Toll Free: 1800-889-3701 | Mon–Sat 9AM–6:30PM IST",
  },
};

const CONTACTS = [
  { ico:"☎",  title:"Toll Free",        val:"1800-889-3701",              href:"tel:18008893701",                  tag:"Mon–Sat 9:00 AM – 6:30 PM IST", highlight: true },
  { ico:"📞", title:"Direct Line",      val:"+91 22 2594 3580",           href:"tel:+912225943580",                tag:"Mumbai Head Office" },
  { ico:"📞", title:"Landline",         val:"+91 22 2266 479999",         href:"tel:+912222664799",                tag:"Mumbai Head Office" },
  { ico:"📩", title:"Customer Care",    val:"customer.care@mrkfoods.in",  href:"mailto:customer.care@mrkfoods.in", tag:"Response within 24 hrs" },
  { ico:"📩", title:"General Enquiry",  val:"info@mrkfoods.in",           href:"mailto:info@mrkfoods.in",          tag:"Partnerships & trade" },
  { ico:"💬", title:"WhatsApp",         val:"+91 22 2594 3580",           href:"https://wa.me/912225943580?text=Hello%20MRK%20Foods!", tag:"Quick responses" },
];

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Get In Touch</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">
            Contact Us
          </h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-2xl mx-auto leading-[1.75]">
            We&apos;re always here to help — whether you&apos;re a 5-star hotel, a restaurant, a
            distributor, or a customer with a question or complaint.
          </p>
          {/* Quick action pills */}
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <a href="tel:18008893701" className="bg-mrk-gold text-mrk-dark px-5 py-2.5 rounded-full text-[13px] font-bold no-underline hover:bg-[#d4b05a] transition-colors">☎ Call Toll Free</a>
            <a href="https://wa.me/912225943580" target="_blank" rel="noopener noreferrer" className="text-white px-5 py-2.5 rounded-full text-[13px] font-bold no-underline hover:opacity-90 transition-opacity" style={{background:"#25D366"}}>💬 WhatsApp</a>
            <a href="#complaint-form" className="border border-white/40 text-white/80 px-5 py-2.5 rounded-full text-[13px] font-medium no-underline hover:border-white hover:text-white transition-colors">📝 Submit a Form</a>
            <Link href="/contact/branch-offices" className="border border-white/40 text-white/80 px-5 py-2.5 rounded-full text-[13px] font-medium no-underline hover:border-white hover:text-white transition-colors">📍 Find Our Offices</Link>
          </div>
        </RevealWrapper>
      </section>

      {/* Contact Cards */}
      <section className="py-16 px-6 bg-mrk-cream">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper className="text-center mb-10">
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-2">Direct Contact</p>
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon">Reach Us Directly</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONTACTS.map((c, i) => (
              <RevealWrapper key={i} delay={i * 60}>
                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`flex items-start gap-4 bg-white rounded-[18px] p-6 shadow-[0_3px_18px_rgba(0,0,0,0.07)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(74,124,47,0.12)] transition-all duration-300 no-underline group border-2 ${
                    c.highlight ? "border-mrk-gold" : "border-transparent hover:border-mrk-green/20"}`}>
                  <div className={`w-12 h-12 rounded-[12px] flex items-center justify-center text-[1.5rem] flex-shrink-0 ${c.highlight ? "bg-mrk-gold/15" : "bg-mrk-cream"}`}>
                    {c.ico}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-mrk-gray uppercase tracking-wider mb-1">{c.title}</p>
                    <p className={`font-semibold text-[0.92rem] mb-1 group-hover:text-mrk-green transition-colors duration-200 break-all ${c.highlight ? "text-mrk-gold text-[1.05rem] font-playfair" : "text-mrk-maroon"}`}>
                      {c.val}
                    </p>
                    <p className="text-[0.75rem] text-mrk-gray">{c.tag}</p>
                  </div>
                </a>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper className="text-center mt-8">
            <Link href="/contact/branch-offices"
              className="inline-flex items-center gap-2 bg-mrk-green text-white px-7 py-3.5 rounded-full font-semibold no-underline hover:bg-[#3a6020] transition-colors text-[0.95rem]">
              📍 View All 8 Branch Offices →
            </Link>
          </RevealWrapper>
        </div>
      </section>

      {/* Contact Form (client component) */}
      <span id="sales" className="block" style={{scrollMarginTop:"80px"}} />
      <span id="sep" className="block" style={{scrollMarginTop:"80px"}} />
      <span id="distributor" className="block" style={{scrollMarginTop:"80px"}} />
      <span id="support" className="block" style={{scrollMarginTop:"80px"}} />
      <span id="team" className="block" style={{scrollMarginTop:"80px"}} />
      <ContactFormClient />

      {/* Head Office */}
      <section id="head" className="py-14 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[1180px] mx-auto">
          <RevealWrapper>
            <div className="bg-mrk-dark rounded-[22px] p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Registered Head Office</p>
                  <h2 className="font-playfair text-[2rem] font-black text-white mb-4">Mumbai, Maharashtra</h2>
                  <address className="not-italic text-white/60 leading-[1.9] text-[0.92rem] mb-6">
                    MRK Foods Private Limited<br />
                    Vijay House, Ground Floor<br />
                    Devidayal Compound, Near Samriddhi Garden<br />
                    Bhandup West, Mumbai<br />
                    Maharashtra – 400078, India
                  </address>
                  <p className="text-white/40 text-[0.82rem] flex items-center gap-2">
                    <span>🕐</span> Monday – Saturday: 9:00 AM – 6:30 PM IST
                  </p>
                </div>
                <div className="space-y-3">
                  <a href="tel:18008893701" className="flex items-center gap-3 bg-white/[0.06] hover:bg-white/[0.1] rounded-[14px] px-5 py-4 no-underline transition-colors duration-200 group">
                    <span className="text-[1.4rem]">☎</span>
                    <div>
                      <p className="text-[10.5px] font-bold text-white/35 uppercase tracking-wider">Toll Free</p>
                      <p className="text-mrk-gold font-playfair font-bold text-[1.1rem] group-hover:underline">1800-889-3701</p>
                    </div>
                  </a>
                  <a href="tel:+912225943580" className="flex items-center gap-3 bg-white/[0.06] hover:bg-white/[0.1] rounded-[14px] px-5 py-4 no-underline transition-colors duration-200 group">
                    <span className="text-[1.4rem]">📞</span>
                    <div>
                      <p className="text-[10.5px] font-bold text-white/35 uppercase tracking-wider">Direct</p>
                      <p className="text-white font-semibold text-[0.9rem] group-hover:text-mrk-gold transition-colors">+91 22 2594 3580</p>
                    </div>
                  </a>
                  <a href="mailto:info@mrkfoods.in" className="flex items-center gap-3 bg-white/[0.06] hover:bg-white/[0.1] rounded-[14px] px-5 py-4 no-underline transition-colors duration-200 group">
                    <span className="text-[1.4rem]">📩</span>
                    <div>
                      <p className="text-[10.5px] font-bold text-white/35 uppercase tracking-wider">Email</p>
                      <p className="text-white font-semibold text-[0.9rem] group-hover:text-mrk-gold transition-colors">info@mrkfoods.in</p>
                    </div>
                  </a>
                  <a href="https://wa.me/912225943580" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-[14px] px-5 py-4 no-underline transition-colors duration-200"
                    style={{background:"rgba(37,211,102,0.12)"}}>
                    <span className="text-[1.4rem]">💬</span>
                    <div>
                      <p className="text-[10.5px] font-bold text-white/35 uppercase tracking-wider">WhatsApp</p>
                      <p className="text-[#25D366] font-semibold text-[0.9rem]">Chat With Us</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </main>
  );
}
