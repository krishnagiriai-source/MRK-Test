import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Careers — Join the MRK Foods Team",
  description: "We're always looking for passionate, talented individuals to join our growing team across our 8 offices in India.",
  alternates: { canonical: `${SITE_CONFIG.url}/careers` },
};

export default function CareersPage() {
  return (
    <main>
      <section className="py-16 px-6 bg-white">
        <div className="max-w-[1180px] mx-auto text-center">
          <RevealWrapper>
            <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Join Our Team</p>
            <h1 className="font-playfair text-[2.2rem] font-black text-mrk-maroon mb-4">Build a Career at MRK Foods</h1>
            <p className="font-crimson text-[1.1rem] text-mrk-gray max-w-xl mx-auto leading-[1.75] mb-7">
              We&apos;re always looking for passionate, talented individuals to join our growing team across our 8 offices in India.
            </p>
            <a
              href="mailto:careers@mrkfoods.in?subject=Career%20Enquiry"
              className="bg-mrk-green text-white px-8 py-4 rounded-full font-semibold text-[0.95rem] no-underline hover:bg-[#3a6020] transition-colors inline-block"
            >
              📩 Send Your Resume
            </a>
          </RevealWrapper>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
