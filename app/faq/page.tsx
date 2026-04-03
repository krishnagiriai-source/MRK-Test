"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";

const FAQ_SECTIONS = [
  {
    id:"general", icon:"🏢", title:"General Questions",
    faqs:[
      { q:"What is MRK Foods Private Limited?", a:"MRK Foods Private Limited is India's most trusted partner for premium international food brands, founded in 1997 by Mr. Dhiraj Dama. We import and distribute 500+ brands from 15+ countries to 5-star hotels, restaurants, cafes, caterers, and modern trade channels across India." },
      { q:"Where is MRK Foods headquartered?", a:"Our registered head office is at Vijay House, Ground Floor, Devidayal Compound, Near Samriddhi Garden, Bhandup West, Mumbai, Maharashtra – 400078. We also have 7 branch offices in Delhi, Kolkata, Jaipur, Hyderabad, Chennai, Bengaluru, and Pune." },
      { q:"When was MRK Foods founded?", a:"MRK Foods Private Limited was founded in 1997 by Mr. Dhiraj Dama. We have over 27 years of experience in premium food import and distribution across India." },
      { q:"What is MRK Foods' revenue?", a:"MRK Foods reported a revenue of ₹228 Crore for FY2024, reflecting consistent year-on-year growth since our founding in 1997." },
      { q:"How many employees does MRK Foods have?", a:"MRK Foods has 213+ team members across our 8 pan-India offices, including sales, logistics, customer care and administration teams." },
      { q:"What is School for European Pastry (SEP)?", a:"School for European Pastry (SEP) is our sister company offering professional baking, pastry and culinary diploma courses in Mumbai and Gurugram. Visit sep.in.net for more information." },
    ],
  },
  {
    id:"orders", icon:"📦", title:"Orders & Supply",
    faqs:[
      { q:"What is the minimum order quantity (MOQ)?", a:"MOQ varies by product and brand. For most products, we accommodate orders from small restaurants to large hotel chains. Please call our toll-free number 1800-889-3701 or email info@mrkfoods.in to discuss your specific requirements." },
      { q:"Do you deliver pan-India?", a:"Yes. With 8 offices across Mumbai, Delhi, Kolkata, Jaipur, Hyderabad, Chennai, Bengaluru, and Pune, we offer pan-India delivery. Our logistics team handles cold-chain and standard delivery as required." },
      { q:"What is your typical delivery lead time?", a:"Lead times vary by location and product. Within Mumbai: 1–2 business days. Metro cities: 2–4 business days. Other locations: 4–7 business days. For urgent orders, please contact your account manager directly." },
      { q:"Can I place orders online?", a:"Currently, orders are placed through our sales team. Call us on 1800-889-3701 (toll free), email info@mrkfoods.in, or WhatsApp us at +91 22 2594 3580 to place an order or get a quotation." },
      { q:"Do you provide GST-compliant invoices?", a:"Yes. All MRK Foods invoices are fully GST-compliant with GSTIN, HSN codes, and all required fields. We can also set up regular credit terms for established institutional buyers." },
      { q:"Can I return or exchange products?", a:"We accept returns for damaged, expired, or incorrectly delivered products within 48 hours of delivery. Please contact customer.care@mrkfoods.in or call 1800-889-3701 with your invoice number to initiate a return." },
    ],
  },
  {
    id:"gifting", icon:"🎁", title:"Gifting FAQ",
    faqs:[
      { q:"What is the minimum order for corporate gifting?", a:"Our corporate gifting programme starts at a minimum of 25 gift boxes per order. For festive hampers, the minimum is 10 boxes. For bulk orders (100+ boxes), we offer our best pricing slabs." },
      { q:"Can you add our company logo to the gift box?", a:"Yes. We offer custom branding including logo printing on box lids, personalised message cards, custom ribbon colours, and branded tissue paper. Please share your brand guidelines when enquiring." },
      { q:"How long does gifting order preparation take?", a:"Standard gifting orders require 5–7 business days from confirmation of artwork and payment. For bulk orders (100+ units), please allow 10–14 business days. Festive season orders should be placed at least 3 weeks in advance." },
      { q:"Which brands are available in gifting hampers?", a:"Popular brands in our hampers include Lee Kum Kee, Figaro, Urbani Truffles, Twinings, Davidoff, Forno Bonomi, La Valle, and Cirio. We can customise to include any brands from our 500+ portfolio." },
      { q:"Do you deliver gifts across India?", a:"Yes, we deliver gift hampers pan-India. Delivery charges vary by location and order size. For bulk orders, we can arrange bulk shipping to a single warehouse or individual delivery to multiple addresses." },
    ],
  },
  {
    id:"support", icon:"🛠️", title:"Support & Complaints",
    faqs:[
      { q:"How do I raise a complaint?", a:"You can raise a complaint through our online form on the Contact page (select 'Complaint' tab), email customer.care@mrkfoods.in, or call 1800-889-3701. All complaints receive a unique ticket ID and are resolved within 4 business hours." },
      { q:"What is your complaint resolution time?", a:"We aim to acknowledge all complaints within 2 hours and resolve them within 4 business hours. Complex supply or quality issues may take up to 2–3 business days to fully resolve." },
      { q:"Who is my account manager?", a:"Every institutional buyer (hotel, restaurant chain, distributor) is assigned a dedicated account manager. If you don't know your account manager, call 1800-889-3701 or email info@mrkfoods.in with your company name." },
      { q:"How can I track my order?", a:"Contact your account manager or email customer.care@mrkfoods.in with your invoice number. We will provide a real-time delivery update from our logistics team." },
      { q:"Can I become a distributor for MRK Foods?", a:"Yes. We are always looking for authorised regional distributors across India. Please visit our Contact page and fill the 'Become a Distributor' form, or email info@mrkfoods.in with your company profile and target territory." },
    ],
  },
];

function FAQAccordion({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-[14px] overflow-hidden transition-all duration-200 ${open ? "border-mrk-green shadow-[0_4px_16px_rgba(74,124,47,0.1)]" : "border-[#e8e8e8] hover:border-mrk-green/40"}`}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-transparent border-none cursor-pointer"
      >
        <span className={`font-semibold text-[0.92rem] leading-[1.5] pr-4 ${open ? "text-mrk-green" : "text-mrk-maroon"}`}>{faq.q}</span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[1rem] transition-all duration-200 ${open ? "bg-mrk-green text-white rotate-45" : "bg-mrk-cream text-mrk-gray"}`}>+</span>
      </button>
      {open && (
        <div className="px-6 pb-5 pt-1 border-t border-[#f0f0f0] bg-mrk-cream/40">
          <p className="text-[#555] text-[0.88rem] leading-[1.8]">{faq.a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  const [activeSection, setActiveSection] = useState("general");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const valid = FAQ_SECTIONS.map(s => s.id);
    if (hash && valid.includes(hash)) setActiveSection(hash);
  }, []);

  const section = FAQ_SECTIONS.find(s => s.id === activeSection)!;
  return (
    <main>
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Help Centre</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">Frequently Asked Questions</h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-xl mx-auto leading-[1.75]">Everything you need to know about MRK Foods — orders, gifting, support and more.</p>
        </RevealWrapper>
      </section>

      <section id="faq-sections" className="py-16 px-6 bg-mrk-cream scroll-mt-20">
        <div className="max-w-[1000px] mx-auto">
          {/* Hidden anchors for hash navigation */}
          <span id="general" className="block" style={{scrollMarginTop:"80px"}} />
          <span id="orders" className="block" style={{scrollMarginTop:"80px"}} />
          <span id="gifting" className="block" style={{scrollMarginTop:"80px"}} />
          <span id="support" className="block" style={{scrollMarginTop:"80px"}} />
          <div className="flex gap-3 flex-wrap justify-center mb-10">
            {FAQ_SECTIONS.map(s => (
              <button key={s.id} onClick={() => setActiveSection(s.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border-2 font-medium text-[13px] cursor-pointer transition-all duration-200
                  ${activeSection === s.id ? "bg-mrk-green text-white border-mrk-green" : "bg-white border-[#ddd] text-[#555] hover:border-mrk-green hover:text-mrk-green"}`}>
                <span>{s.icon}</span>{s.title}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-[22px] p-8 shadow-[0_4px_28px_rgba(0,0,0,0.07)]">
            <div className="flex items-center gap-3 mb-7 pb-5 border-b border-[#f0f0f0]">
              <span className="text-[2rem]">{section.icon}</span>
              <div>
                <h2 className="font-playfair text-[1.6rem] font-black text-mrk-maroon">{section.title}</h2>
                <p className="text-mrk-gray text-[13px]">{section.faqs.length} questions</p>
              </div>
            </div>
            <div className="space-y-3">
              {section.faqs.map((faq, i) => <FAQAccordion key={i} faq={faq} />)}
            </div>
          </div>

          <RevealWrapper className="mt-10 text-center">
            <div className="bg-mrk-dark rounded-[18px] p-8">
              <p className="text-white font-playfair text-[1.3rem] font-bold mb-2">Still have questions?</p>
              <p className="text-white/50 text-[0.88rem] mb-6">Our team is available Monday–Saturday, 9:00 AM – 6:30 PM IST</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href="tel:18008893701" className="bg-mrk-green text-white px-6 py-3 rounded-full font-semibold text-[14px] no-underline hover:bg-[#3a6020] transition-colors">☎ 1800-889-3701</a>
                <a href="https://wa.me/912225943580" target="_blank" rel="noopener noreferrer" className="text-white px-6 py-3 rounded-full font-semibold text-[14px] no-underline" style={{background:"#25D366"}}>💬 WhatsApp</a>
                <Link href="/contact" className="border border-white/30 text-white/70 px-6 py-3 rounded-full font-medium text-[14px] no-underline hover:border-white hover:text-white transition-colors">📝 Send a Message</Link>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
