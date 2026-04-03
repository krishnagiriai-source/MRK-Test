import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";
import CatalogueClient from "./CatalogueClient";

export const metadata: Metadata = {
  title: "Download Catalogue — MRK Foods Private Limited",
  description:
    "Download MRK Foods product catalogues — Asian, Café and Italian cuisine ranges. Full product PDFs for procurement managers and chefs.",
  alternates: { canonical: `${SITE_CONFIG.url}/catalogue` },
  openGraph: {
    title: "Download MRK Foods Product Catalogues",
    description:
      "Download our Asian, Café and Italian product catalogues in PDF format.",
  },
};

export default function CataloguePage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-mrk-maroon py-20 px-6 text-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-gold mb-3">
            Product Catalogues
          </p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.5rem)] font-black text-white leading-[1.1] mb-4">
            Download Our Catalogues
          </h1>
          <p className="font-crimson text-[1.2rem] text-white/60 max-w-xl mx-auto leading-[1.75]">
            Browse our full product range — Asian, Café and Italian cuisine —
            available as PDF for chefs and procurement managers.
          </p>
        </RevealWrapper>
      </section>

      {/* Catalogue Tabs */}
      <CatalogueClient />

      {/* Need help strip */}
      <section className="py-14 px-6 bg-mrk-cream">
        <div className="max-w-[700px] mx-auto text-center">
          <RevealWrapper>
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon mb-4">
              Need a Custom Product List?
            </h2>
            <p className="text-mrk-gray leading-[1.8] mb-6 font-crimson text-[1.05rem]">
              Our sales team can prepare a curated catalogue based on your
              cuisine segment, volume requirements, or specific brands.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="mailto:info@mrkfoods.in?subject=Custom Catalogue Request"
                className="bg-mrk-green text-white px-8 py-4 rounded-full font-semibold text-[0.95rem] no-underline hover:bg-[#3a6020] transition-colors inline-block"
              >
                📩 Request Custom Catalogue
              </a>
              <a
                href="tel:18008893701"
                className="border-2 border-mrk-maroon text-mrk-maroon px-8 py-4 rounded-full font-semibold text-[0.95rem] no-underline hover:bg-mrk-maroon hover:text-white transition-all inline-block"
              >
                ☎ 1800-889-3701
              </a>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
