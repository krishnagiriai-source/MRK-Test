"use client";
import { useState } from "react";
import { OFFICES } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

type Office = typeof OFFICES[0];

export default function BranchOfficesClient() {
  const [selected, setSelected] = useState<Office | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeState, setActiveState] = useState("all");

  const states = ["all", ...Array.from(new Set(OFFICES.map(o => o.state)))];
  const filtered = activeState === "all" ? OFFICES : OFFICES.filter(o => o.state === activeState);

  const copyAddress = async (addr: string) => {
    try {
      await navigator.clipboard.writeText(addr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback for older browsers
    }
  };

  return (
    <main>
      {/* SEO-rich page hero */}
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Pan-India Presence</p>
          <h1 className="font-playfair text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">
            Our Offices Across India
          </h1>
          <p className="font-crimson text-[1.15rem] text-white/60 max-w-2xl mx-auto leading-[1.75]">
            8 strategically located offices — from Mumbai to Delhi, Kolkata to Chennai.
            Click any branch card to see full address, contact details and directions.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            {OFFICES.map(o => (
              <span key={o.id} className={`px-3 py-1 rounded-full text-[12px] font-medium border ${
                o.isHQ ? "bg-mrk-gold/20 border-mrk-gold/40 text-mrk-gold" : "border-white/20 text-white/50"
              }`}>
                {o.isHQ ? "⭐" : "📍"} {o.city}
              </span>
            ))}
          </div>
        </RevealWrapper>
      </section>

      {/* Full Google Map */}
      <section className="w-full relative" style={{ height: "440px" }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m2!1u1!2i0!4f13.1!3m3!1m2!1s0x3be7c7b3e7e4d6a7%3A0x4e1e6e7e8b3a3a3a!2sBhandup%20West%2C%20Mumbai%20400078!5e0!3m2!1sen!2sin!4v1700000000000"
          width="100%" height="440" style={{ border: 0 }} allowFullScreen
          loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          title="MRK Foods India Office Locations Map"
          className="w-full h-full"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-[14px] px-4 py-3 shadow-lg max-w-[220px]">
          <p className="font-bold text-mrk-maroon text-[13px]">🏢 8 Offices Across India</p>
          <p className="text-mrk-gray text-[11.5px] mt-0.5 leading-[1.4]">Click any card below for full contact details & directions</p>
        </div>
      </section>

      {/* State Filter */}
      <section className="py-8 px-6 bg-white border-b border-[#f0f0f0] sticky top-[68px] z-40">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex gap-2 flex-wrap items-center">
            <span className="text-[12px] font-bold text-mrk-gray uppercase tracking-wider mr-1">Filter:</span>
            {states.map(s => (
              <button key={s} onClick={() => setActiveState(s)}
                className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium cursor-pointer transition-all duration-200 border
                  ${activeState === s ? "bg-mrk-green text-white border-mrk-green" : "border-[#ddd] text-[#666] bg-white hover:border-mrk-green hover:text-mrk-green"}`}>
                {s === "all" ? `🇮🇳 All Offices (${OFFICES.length})` : s}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Office Cards Grid */}
      <section className="py-14 px-6 bg-mrk-cream">
        <div className="max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((office) => (
              <button
                key={office.id}
                onClick={() => setSelected(office)}
                aria-label={`View details for ${office.city} office`}
                className={`text-left bg-white rounded-[18px] p-6 border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(74,124,47,0.12)] cursor-pointer w-full
                  ${office.isHQ
                    ? "border-mrk-gold shadow-[0_0_0_1px_rgba(201,168,76,0.15)]"
                    : "border-transparent hover:border-mrk-green"}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full
                    ${office.isHQ ? "bg-mrk-gold/15 text-mrk-gold" : "bg-mrk-green-light text-mrk-green"}`}>
                    {office.badge}
                  </span>
                  {office.isHQ && <span className="text-mrk-gold text-[1.1rem]">🌟</span>}
                </div>

                <h2 className="text-[1.1rem] font-black text-mrk-maroon mb-1 font-playfair">
                  📍 {office.city}
                </h2>
                <p className="text-[11.5px] font-medium text-mrk-gray mb-3">{office.state}</p>

                {/* Full Address — always visible, never truncated */}
                <p className="text-[12.5px] text-[#555] leading-[1.65] mb-4 bg-mrk-cream/80 rounded-[10px] p-3">
                  {office.address}
                </p>

                {/* Phone */}
                <div className="space-y-1.5 mb-3">
                  {office.phone.map((ph, i) => (
                    <a
                      key={i}
                      href={`tel:${ph.replace(/[\s\-\(\)]/g, "")}`}
                      onClick={e => e.stopPropagation()}
                      aria-label={`Call ${office.city} office: ${ph}`}
                      className="flex items-center gap-1.5 text-[12.5px] text-mrk-green font-medium hover:underline no-underline"
                    >
                      <span aria-hidden="true">📞</span> {ph}
                    </a>
                  ))}
                </div>

                {/* Email */}
                <div className="space-y-1 mb-4">
                  {office.email.map((em, i) => (
                    <a
                      key={i}
                      href={`mailto:${em}`}
                      onClick={e => e.stopPropagation()}
                      aria-label={`Email ${office.city} office: ${em}`}
                      className="flex items-center gap-1.5 text-[12px] text-mrk-green hover:underline no-underline truncate"
                    >
                      <span aria-hidden="true">📩</span> {em}
                    </a>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 text-[11.5px] text-mrk-gray/70 border-t border-[#f0f0f0] pt-3 mt-2">
                  <span className="text-mrk-green text-[0.9rem]">→</span>
                  Click for full details & directions
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-mrk-gray">
              <div className="text-[3rem] mb-4">🔍</div>
              <p>No offices found for this filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Head Office NAP (SEO structured data helper) */}
      <section className="py-10 px-6 bg-white">
        <div className="max-w-[1180px] mx-auto">
          <div className="bg-mrk-dark rounded-[20px] p-8 md:p-10 text-center">
            <h2 className="font-playfair text-[1.8rem] font-black text-white mb-2">Head Office — Mumbai</h2>
            <p className="text-white/50 font-crimson text-[1rem] mb-6">Our main base of operations since 1997</p>
            <p className="text-white/65 text-[0.88rem] leading-[1.75] mb-6 max-w-lg mx-auto">
              Vijay House, Ground Floor, Devidayal Compound,<br />
              Near Samriddhi Garden, Bhandup West,<br />
              Mumbai, Maharashtra – 400078
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:18008893701" className="bg-mrk-green text-white px-6 py-3 rounded-full text-[14px] font-semibold no-underline hover:bg-[#3a6020] transition-colors">☎ 1800-889-3701 (Toll Free)</a>
              <a href="tel:+912225943580" className="border border-white/25 text-white/70 px-6 py-3 rounded-full text-[14px] font-semibold no-underline hover:border-white hover:text-white transition-colors">+91 22 2594 3580</a>
              <a href="mailto:info@mrkfoods.in" className="border border-white/25 text-white/70 px-6 py-3 rounded-full text-[14px] font-semibold no-underline hover:border-white hover:text-white transition-colors">📩 info@mrkfoods.in</a>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-[9999] bg-black/65 flex items-center justify-center p-4"
          onClick={e => e.target === e.currentTarget && setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.city} Office Details`}
        >
          <div className="bg-white rounded-[22px] w-full max-w-[580px] max-h-[92vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between p-6 border-b border-[#f0f0f0] sticky top-0 bg-white z-10 rounded-t-[22px]">
              <div>
                <span className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full mb-2
                  ${selected.isHQ ? "bg-mrk-gold/15 text-mrk-gold" : "bg-mrk-green-light text-mrk-green"}`}>
                  {selected.badge}
                </span>
                <h2 className="font-playfair text-[1.55rem] font-black text-mrk-maroon leading-[1.2]">
                  MRK Foods — {selected.city} Office
                </h2>
                <p className="text-mrk-gray text-[13px] mt-1">{selected.state}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="text-mrk-gray hover:text-mrk-maroon text-[1.2rem] bg-transparent border border-[#e5e5e5] rounded-[8px] px-3 py-1.5 cursor-pointer transition-colors duration-200 ml-4 flex-shrink-0 hover:border-mrk-maroon"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Mini Map */}
              <div className="w-full h-44 rounded-[14px] overflow-hidden border border-[#e8e8e8]">
                <iframe
                  src={selected.mapSrc}
                  width="100%" height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title={`${selected.city} office location map`}
                />
              </div>

              {/* Full Address — complete, not truncated */}
              <div className="bg-mrk-cream rounded-[14px] p-4">
                <p className="text-[10.5px] font-bold text-mrk-gray uppercase tracking-wider mb-2">📍 Complete Address</p>
                <p className="text-mrk-maroon font-medium leading-[1.7] text-[0.9rem] select-all">{selected.address}</p>
              </div>

              {/* Phone Numbers */}
              <div>
                <p className="text-[10.5px] font-bold text-mrk-gray uppercase tracking-wider mb-2.5">📞 Phone Numbers</p>
                <div className="space-y-2">
                  {selected.phone.map((ph, i) => (
                    <a
                      key={i}
                      href={`tel:${ph.replace(/[\s\-\(\)]/g, "")}`}
                      className="flex items-center gap-2 text-mrk-green font-semibold hover:underline no-underline text-[0.9rem]"
                    >
                      {ph}
                      {i === 0 && selected.isHQ && (
                        <span className="text-[10px] bg-mrk-gold/15 text-mrk-gold px-2 py-0.5 rounded font-medium ml-1">Toll Free</span>
                      )}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email Addresses */}
              <div>
                <p className="text-[10.5px] font-bold text-mrk-gray uppercase tracking-wider mb-2.5">📩 Email Addresses</p>
                <div className="space-y-1.5">
                  {selected.email.map((em, i) => (
                    <a key={i} href={`mailto:${em}`}
                      className="flex items-center gap-2 text-mrk-green hover:underline no-underline text-[0.9rem]">
                      {em}
                    </a>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div className="bg-mrk-green-light rounded-[12px] p-3.5 flex items-center gap-3">
                <span className="text-[1.3rem]">🕐</span>
                <div>
                  <p className="text-[10.5px] font-bold text-mrk-gray uppercase tracking-wider mb-0.5">Working Hours</p>
                  <p className="text-mrk-green font-semibold text-[0.88rem]">{selected.hours}</p>
                </div>
              </div>

              {/* Person */}
              <div className="bg-mrk-cream/60 rounded-[12px] p-3.5 flex items-center gap-3">
                <span className="text-[1.3rem]">👤</span>
                <div>
                  <p className="text-[10.5px] font-bold text-mrk-gray uppercase tracking-wider mb-0.5">Contact Person</p>
                  <p className="text-mrk-maroon font-semibold text-[0.88rem]">{selected.person}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-3 pt-2">
                <a
                  href={selected.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-mrk-green text-white py-3.5 rounded-full font-semibold text-[14px] no-underline hover:bg-[#3a6020] transition-colors duration-200"
                >
                  🗺️ Get Directions on Google Maps
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${selected.phone[0].replace(/[\s\-\(\)]/g, "")}`}
                    className="flex items-center justify-center gap-1.5 border-2 border-mrk-green text-mrk-green py-3 rounded-full font-semibold text-[13px] no-underline hover:bg-mrk-green hover:text-white transition-all duration-200"
                  >
                    📞 Call Now
                  </a>
                  <a
                    href={`mailto:${selected.email[0]}`}
                    className="flex items-center justify-center gap-1.5 border-2 border-mrk-green text-mrk-green py-3 rounded-full font-semibold text-[13px] no-underline hover:bg-mrk-green hover:text-white transition-all duration-200"
                  >
                    📩 Email Us
                  </a>
                </div>
                <button
                  onClick={() => copyAddress(selected.address)}
                  className="flex items-center justify-center gap-2 border border-[#ddd] text-mrk-gray py-3.5 rounded-full font-semibold text-[14px] cursor-pointer bg-transparent hover:border-mrk-gray transition-all duration-200"
                >
                  {copied ? "✅ Address Copied to Clipboard!" : "📋 Copy Full Address"}
                </button>
                <a
                  href={`https://wa.me/912225943580?text=Hello%20MRK%20Foods!%20I%27m%20enquiring%20about%20your%20${selected.city}%20office.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-white py-3.5 rounded-full font-semibold text-[14px] no-underline transition-colors duration-200"
                  style={{ background: "#25D366" }}
                >
                  💬 WhatsApp This Office
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
