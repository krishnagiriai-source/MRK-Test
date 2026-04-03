import RevealWrapper from "@/components/RevealWrapper";

export default function CTASection() {
  return (
    <section className="bg-mrk-maroon py-[4.5rem] px-6 text-center">
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper>
          <h2 className="font-playfair text-[clamp(1.8rem,4vw,2.8rem)] font-black text-white mb-3">Ready to Partner With Us?</h2>
          <p className="font-crimson text-[1.1rem] text-white/55">Call us free from anywhere in India — our sales team is ready</p>
          <a href="tel:18008893701" className="block font-playfair text-[clamp(2.2rem,5.5vw,4rem)] font-black text-mrk-gold my-4 no-underline hover:underline tracking-[-0.02em]">
            ☎ 1800-889-3701
          </a>
          <div className="flex gap-4 justify-center flex-wrap mt-4">
            <a href="/contact#complaint-form" className="bg-mrk-green text-white px-8 py-4 rounded-full text-[0.95rem] font-semibold no-underline hover:bg-[#3a6020] transition-colors duration-200">Sales Enquiry</a>
            <a href="/contact#distributor-form" className="border-2 border-mrk-gold text-mrk-gold px-8 py-4 rounded-full text-[0.95rem] font-semibold no-underline hover:bg-mrk-gold hover:text-[#1a1a1a] transition-all duration-200">Become a Distributor</a>
          </div>
          <p className="text-white/30 text-[0.78rem] mt-7">Mon–Sat 9:00 AM – 6:30 PM IST &nbsp;|&nbsp; info@mrkfoods.in &nbsp;|&nbsp; customer.care@mrkfoods.in</p>
        </RevealWrapper>
      </div>
    </section>
  );
}
