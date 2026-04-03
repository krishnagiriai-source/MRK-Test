import RevealWrapper from "@/components/RevealWrapper";

export default function WhoWeAreSection() {
  const stats = [
    { ico: "🏆", title: "India's #1 Import Partner", desc: "Preferred supplier for Taj, Oberoi, Marriott, ITC & Hyatt." },
    { ico: "🌍", title: "500+ International Brands",  desc: "World's finest culinary heritage, delivered to your kitchen." },
    { ico: "📦", title: "Pan-India Supply Chain",     desc: "8 strategic offices across India's major cities." },
    { ico: "🤝", title: "27 Years of Trust",          desc: "Quality, on-time delivery and personalised service." },
  ];

  return (
    <section className="py-16 px-6 bg-mrk-cream">
      <div className="max-w-[1100px] mx-auto">

        {/* Top label */}
        <RevealWrapper className="text-center mb-10">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-mrk-green mb-3">Our Story</p>
          <h2 className="font-playfair text-[clamp(1.8rem,3.5vw,2.6rem)] font-black text-mrk-maroon leading-[1.15] mb-5">
            From Mumbai to Every Corner of India
          </h2>
          <blockquote
            className="font-playfair text-[1.1rem] italic text-mrk-green border-l-4 border-mrk-green pl-4 text-left leading-[1.65]"
            style={{ maxWidth: "520px", margin: "0 auto" }}
          >
            &ldquo;We don&apos;t just distribute food. We build international brands in India.&rdquo;
          </blockquote>
        </RevealWrapper>

        {/* Stats grid */}
        <RevealWrapper delay={100}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((c, i) => (
              <div
                key={i}
                className="bg-white rounded-[16px] p-5 flex flex-col gap-3 shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-[40px] h-[40px] rounded-[10px] bg-mrk-green-light flex items-center justify-center text-[1.2rem] flex-shrink-0">
                  {c.ico}
                </div>
                <div>
                  <h4 className="font-bold text-mrk-maroon text-[0.85rem] mb-[4px] leading-[1.3]">{c.title}</h4>
                  <p className="text-[0.78rem] text-mrk-gray leading-[1.5]">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealWrapper>

      </div>
    </section>
  );
}
