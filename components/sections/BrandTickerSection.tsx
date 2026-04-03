"use client";
import Image from "next/image";
import RevealWrapper from "@/components/RevealWrapper";

// ROW 1 — left to right
const ROW1: { name: string; logo: string }[] = [
  { name: "Lee Kum Kee",    logo: "/brands/lee-kum-kee.png" },
  { name: "Figaro",          logo: "/brands/figaro.png" },
  { name: "La Valle",        logo: "/brands/la-valle.png" },
  { name: "Cirio",           logo: "/brands/cirio.png" },
  { name: "Molino Pagani",   logo: "/brands/molino-pagani.png" },
  { name: "Forno Bonomi",    logo: "/brands/forno-bonomi.png" },
  { name: "Urbani Truffles", logo: "/brands/urbani-truffles.png" },
  { name: "Freshos",         logo: "/brands/freshos.png" },
  { name: "Oatside",         logo: "/brands/oatside.png" },
  { name: "Nestlé",          logo: "" },
  { name: "Twinings",        logo: "" },
  { name: "Davidoff",        logo: "" },
];

// ROW 2 — right to left
const ROW2: { name: string; logo: string }[] = [
  { name: "Gallo",             logo: "/brands/gallo.png" },
  { name: "Triple Elephant",   logo: "/brands/triple-elephant.png" },
  { name: "Yokoso",            logo: "/brands/yokoso.png" },
  { name: "Ewald Gelatine",    logo: "/brands/ewald-gelatine.png" },
  { name: "Olymp",             logo: "/brands/olymp.png" },
  { name: "Sriraja Panich",    logo: "/brands/sriraja-panich.png" },
  { name: "Barbera Oleifici",  logo: "/brands/barbera.png" },
  { name: "Kewpie",            logo: "/brands/kewpie.png" },
  { name: "Splenda",           logo: "" },
  { name: "Frantoia Fattoria", logo: "" },
  { name: "Primagoccia",       logo: "" },
];

function TickerItem({ name, logo }: { name: string; logo: string }) {
  const hasLogo = !!logo;
  return (
    <div className="flex-shrink-0 flex items-center" style={{ margin: "0 20px" }}>
      {hasLogo ? (
        <div
          className="transition-all duration-300 cursor-default"
          style={{ width: "130px", height: "70px", position: "relative", flexShrink: 0 }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1.08)";
            (e.currentTarget as HTMLElement).style.filter = "brightness(1.05) drop-shadow(0 4px 12px rgba(0,0,0,0.12))";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLElement).style.filter = "none";
          }}
        >
          <Image
            src={logo}
            alt={name}
            fill
            className="object-contain"
            draggable={false}
          />
        </div>
      ) : (
        <span
          className="transition-all duration-200 cursor-default"
          style={{
            fontFamily: "'Lora', Georgia, serif",
            fontWeight: 700,
            fontSize: "1.05rem",
            color: "#3D0A0A",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
            opacity: 0.75,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.color = "#4A7C2F"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "0.75"; (e.currentTarget as HTMLElement).style.color = "#3D0A0A"; }}
        >
          {name}
        </span>
      )}
      {/* Gold dot separator */}
      <span style={{ color: "#C9A84C", fontSize: "0.38rem", opacity: 0.5, marginLeft: "20px", flexShrink: 0 }}>◆</span>
    </div>
  );
}

function TickerRow({
  brands,
  dir,
  speed,
}: {
  brands: { name: string; logo: string }[];
  dir: "left" | "right";
  speed: number;
}) {
  const items = [...brands, ...brands, ...brands];
  return (
    <div
      className="relative overflow-hidden"
      style={{
        WebkitMask: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        mask: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
      }}
    >
      <div
        className="flex items-center ticker-inner"
        style={{
          animation: `${dir === "left" ? "tick-l" : "tick-r"} ${speed}s linear infinite`,
          willChange: "transform",
          paddingTop: "10px",
          paddingBottom: "10px",
        }}
      >
        {items.map((b, i) => (
          <TickerItem key={`${b.name}-${i}`} name={b.name} logo={b.logo} />
        ))}
      </div>
    </div>
  );
}

export default function BrandTickerSection() {
  return (
    <section className="py-20 overflow-hidden ticker-pause bg-white">
      {/* Header */}
      <div className="max-w-[1180px] mx-auto px-6 mb-14">
        <RevealWrapper className="text-center">
          {/* Decorative rule */}
          <div className="flex items-center justify-center gap-4 mb-5">
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <span style={{ fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#4A7C2F" }}>
              Our Portfolio
            </span>
            <div style={{ height: "1px", width: "50px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>

          <h2
            className="font-playfair leading-[1.12]"
            style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: "#3D0A0A" }}
          >
            500+ International Brands,
            <br />
            <span style={{ color: "#4A7C2F" }}>One Trusted Partner</span>
          </h2>
          <p
            className="mt-4 max-w-lg mx-auto leading-[1.75]"
            style={{ color: "#6B6B6B", fontSize: "0.97rem" }}
          >
            All products are authentic imports from their country of origin.
          </p>
        </RevealWrapper>
      </div>

      {/* Subtle band behind tickers */}
      <div className="relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(180deg, transparent 0%, rgba(234,243,224,0.35) 50%, transparent 100%)" }}
        />
        <div className="space-y-6 py-2">
          <TickerRow brands={ROW1} dir="left"  speed={42} />
          <TickerRow brands={ROW2} dir="right" speed={50} />
        </div>
      </div>

      {/* Bottom CTA */}
      <RevealWrapper className="text-center mt-14 px-6">
        <a
          href="/products/brands"
          className="inline-flex items-center gap-2.5 no-underline transition-all duration-200"
          style={{
            color: "#4A7C2F",
            fontSize: "0.83rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            borderBottom: "1.5px solid rgba(74,124,47,0.3)",
            paddingBottom: "3px",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderBottomColor = "#4A7C2F"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderBottomColor = "rgba(74,124,47,0.3)"; }}
        >
          Explore All 22 Brand Partners
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="13" height="13">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </RevealWrapper>
    </section>
  );
}
