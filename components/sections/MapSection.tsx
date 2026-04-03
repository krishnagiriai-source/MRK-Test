import RevealWrapper from "@/components/RevealWrapper";

const cities = ["⭐ Mumbai HQ","📍 New Delhi","📍 Kolkata","📍 Jaipur","📍 Hyderabad","📍 Chennai","📍 Bengaluru","📍 Pune"];

export default function MapSection() {
  return (
    <section className="bg-mrk-dark py-20 px-6 text-center">
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Pan-India Presence</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.8vw,2.9rem)] font-black text-white leading-[1.15]">
            8 Offices. One India.<br />Always Near You.
          </h2>
        </RevealWrapper>
        <div className="max-w-[600px] mx-auto mt-10 mb-8">
          <div className="rounded-[20px] overflow-hidden border border-white/[0.08] h-[380px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m2!1u1!2i0!4f13.1!3m3!1m2!1s0x3be7c7b3e7e4d6a7%3A0x4e1e6e7e8b3a3a3a!2sBhandup+West%2C+Mumbai+400078!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%" height="380" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="MRK Foods HQ Mumbai" />
          </div>
        </div>
        <RevealWrapper>
          <div className="flex flex-wrap gap-3 justify-center">
            {cities.map((c, i) => (
              <a key={i} href="/contact/branch-offices"
                className={`px-4 py-2 border rounded-full text-[12.5px] font-medium no-underline transition-all duration-200
                  ${i === 0 ? "bg-mrk-gold text-[#1a1a1a] border-mrk-gold font-bold" : "border-mrk-gold/35 text-white/65 hover:bg-mrk-gold hover:text-[#1a1a1a] hover:border-mrk-gold"}`}>
                {c}
              </a>
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
