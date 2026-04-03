import RevealWrapper from "@/components/RevealWrapper";

const gifts = [
  { ico:"🎁", title:"Corporate Gifting",  desc:"Impress clients, partners and employees with premium imported food hampers. Custom branding, bulk pricing and pan-India delivery available." },
  { ico:"🪔", title:"Festive Hampers",    desc:"Diwali, Eid, Christmas, Holi — celebrate every occasion with beautifully curated hampers of the world's finest food brands." },
  { ico:"✨", title:"Custom Gift Boxes",  desc:"Bespoke gift boxes designed to your exact specifications. Choose your brands, packaging, and personalisation for that truly special touch." },
];

export default function GiftingSection() {
  return (
    <section className="py-20 px-6 bg-mrk-dark">
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper className="text-center mb-2">
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">Gift Solutions</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.8vw,2.9rem)] font-black text-white leading-[1.15]">
            Make Every Occasion<br />Extraordinary
          </h2>
          <p className="font-crimson text-[1.05rem] text-white/45 mt-3">Premium gifting curated for corporate India and festive celebrations</p>
        </RevealWrapper>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {gifts.map((g, i) => (
            <RevealWrapper key={i} delay={i * 100}>
              <div className="bg-[#1a1a1a] border border-mrk-gold/[0.18] rounded-[18px] p-9 hover:border-mrk-gold hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                <div className="text-[2.2rem] mb-4">{g.ico}</div>
                <h3 className="font-playfair text-[1.3rem] text-white mb-3">{g.title}</h3>
                <p className="text-[0.84rem] text-white/45 leading-[1.7] mb-5">{g.desc}</p>
                <a href="/gifting" className="bg-mrk-gold text-[#1a1a1a] px-5 py-2.5 rounded-full text-[0.88rem] font-bold no-underline hover:bg-[#d4b05a] transition-colors duration-200 inline-block">Explore →</a>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
