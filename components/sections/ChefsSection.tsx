import { CHEFS } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

export default function ChefsSection() {
  return (
    <section className="py-20 px-6 bg-mrk-cream">
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper className="text-center mb-10">
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Chef Endorsements</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.8vw,2.9rem)] font-black text-mrk-maroon leading-[1.15]">The Chefs Have Spoken</h2>
          <p className="font-crimson text-[1.05rem] text-mrk-gray mt-3 leading-[1.75]">From Michelin-trained professionals to India&apos;s most celebrated culinary artists</p>
        </RevealWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHEFS.map((c, i) => (
            <RevealWrapper key={i} delay={i * 80}>
              <div className="bg-white rounded-[18px] p-7 shadow-[0_4px_22px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-transform duration-300 h-full">
                <div className="w-[56px] h-[56px] rounded-full bg-mrk-green-light border-[2.5px] border-mrk-green flex items-center justify-center text-[1.3rem] mb-4">{c.emoji}</div>
                <div className="font-bold text-mrk-maroon text-[0.9rem]">{c.name}</div>
                <div className="text-[0.75rem] text-mrk-gray mb-2.5 leading-[1.4]">{c.title}</div>
                <span className="bg-mrk-green-light text-mrk-green text-[10.5px] font-semibold px-2.5 py-[3px] rounded-full inline-block mb-2.5">{c.tag}</span>
                <div className="text-mrk-gold text-[0.78rem] mb-2.5">★★★★★</div>
                <p className="font-crimson text-[0.83rem] italic text-[#555] leading-[1.7]">&ldquo;{c.quote}&rdquo;</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
