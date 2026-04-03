import Link from "next/link";
import MRKLogo from "./MRKLogo";

const QUICK_LINKS = [
  { label:"Home",                  href:"/" },
  { label:"About Us",              href:"/about" },
  { label:"All Products",          href:"/products" },
  { label:"Our Brands",            href:"/products/brands" },
  { label:"Corporate Gifting",     href:"/gifting" },
  { label:"Industries We Serve",   href:"/industries" },
  { label:"Events & Trade Shows",  href:"/events" },
  { label:"Blog & Recipes",        href:"/blog" },
  { label:"FAQ",                   href:"/faq" },
  { label:"Contact Us",            href:"/contact" },
];

const OFFICES = [
  { label:"Mumbai (Head Office)",  href:"/contact/branch-offices" },
  { label:"New Delhi",             href:"/contact/branch-offices" },
  { label:"Kolkata",               href:"/contact/branch-offices" },
  { label:"Jaipur",                href:"/contact/branch-offices" },
  { label:"Hyderabad",             href:"/contact/branch-offices" },
  { label:"Chennai",               href:"/contact/branch-offices" },
  { label:"Bengaluru",             href:"/contact/branch-offices" },
  { label:"Pune",                  href:"/contact/branch-offices" },
];

const SOCIAL = [
  { title:"Facebook",  href:"https://facebook.com/mrkfoodspvtltd",  cls:"hover:bg-[#1877F2]",
    icon:<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
  { title:"YouTube",   href:"https://youtube.com/mrkfoodspvtltd",   cls:"hover:bg-[#FF0000]",
    icon:<path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/> },
  { title:"LinkedIn",  href:"https://linkedin.com/company/mrkfoodspvtltd", cls:"hover:bg-[#0A66C2]",
    icon:<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/> },
];

export default function Footer() {
  return (
    <footer className="bg-mrk-dark text-white/55 pt-16 pb-6 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-5"><MRKLogo size="md" invert /></div>
            <p className="text-[13px] leading-[1.75] text-white/40 mb-5">
              India&apos;s most trusted partner for premium international food brands since 1997. 
              500+ brands. 8 offices. ₹228 Crore revenue.
            </p>
            <div className="flex gap-2 mb-5">
              {SOCIAL.map((s) => (
                <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title} aria-label={s.title}
                  className={`w-[36px] h-[36px] rounded-full border border-white/[0.13] flex items-center justify-center text-white/40 hover:text-white hover:border-transparent transition-all duration-200 ${s.cls}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">{s.icon}</svg>
                </a>
              ))}
              <a href="https://linktr.ee/mrkfoods" target="_blank" rel="noopener noreferrer" title="Linktree" aria-label="Linktree"
                className="w-[36px] h-[36px] rounded-full border border-white/[0.13] flex items-center justify-center text-white/40 hover:text-white hover:bg-[#43E660] hover:border-transparent transition-all duration-200">
                <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">
                  <path d="M13.51 5.11l3.54-3.55 1.42 1.41-3.54 3.55 3.54 3.54-1.42 1.42-3.54-3.55v3.54h-2V7.93l-3.54 3.55-1.41-1.42L9.9 6.52 6.37 2.97l1.41-1.41 3.73 3.73V1.08h2v4.03zm-2 7.09h2v10h-2z"/>
                </svg>
              </a>
            </div>
            <p className="text-[11.5px] text-white/25 leading-[1.65]">
              Website: <a href="https://mrkfoods.in" className="hover:text-white/60 transition-colors">mrkfoods.in</a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/28 mb-4">Quick Links</h3>
            <ul className="space-y-2.5 list-none">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[13px] text-white/45 hover:text-white transition-colors duration-200 no-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/28 mb-4">Our 8 Offices</h3>
            <ul className="space-y-2.5 list-none">
              {OFFICES.map((o) => (
                <li key={o.label}>
                  <Link href={o.href} className="text-[13px] text-white/45 hover:text-white transition-colors duration-200 no-underline">
                    {o.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/28 mb-4">Contact Us</h3>
            <a href="tel:18008893701" className="block text-mrk-gold font-playfair text-[1.35rem] font-bold mb-3 no-underline hover:underline">☎ 1800-889-3701</a>
            {[
              { ico:"📞", text:"+91 22 2594 3580",            href:"tel:+912225943580" },
              { ico:"📞", text:"+91 22 2266 479999",          href:"tel:+912222664799" },
              { ico:"📩", text:"customer.care@mrkfoods.in",   href:"mailto:customer.care@mrkfoods.in" },
              { ico:"📩", text:"info@mrkfoods.in",            href:"mailto:info@mrkfoods.in" },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-2 mb-2.5 text-[12.5px]">
                <span className="opacity-40 flex-shrink-0 mt-[1px]">{c.ico}</span>
                <a href={c.href} className="text-white/50 hover:text-white no-underline transition-colors duration-200 leading-[1.5]">{c.text}</a>
              </div>
            ))}
            <div className="flex items-center gap-2 text-[12px] text-white/35 mt-1 mb-6">
              <span>🕐</span><span>Mon–Sat · 9:00 AM – 6:30 PM IST</span>
            </div>

            <h3 className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/28 mb-3">Newsletter</h3>
            <p className="text-[12px] text-white/30 mb-3 leading-[1.6]">Product launches, recipes and industry news.</p>
            <div className="flex flex-col gap-2">
              <input type="email" placeholder="Your email address"
                className="bg-white/[0.05] border border-white/10 rounded-[9px] px-3 py-[10px] text-white text-[12.5px] outline-none focus:border-mrk-green/50 placeholder:text-white/25 transition-colors duration-200" />
              <button className="bg-mrk-green text-white rounded-[9px] py-[10px] text-[12.5px] font-semibold hover:bg-[#3a6020] transition-colors duration-200 cursor-pointer border-none">
                Subscribe →
              </button>
            </div>
            <p className="text-[11px] text-white/18 mt-2">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        <hr className="border-none border-t border-white/[0.07] mb-5" />

        <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-white/22">
          <span>© {new Date().getFullYear()} MRK Foods Private Limited. All Rights Reserved.</span>
          <div className="flex gap-5 flex-wrap">
            {["Privacy Policy","Terms of Service","Cookie Settings","Sitemap"].map(l => (
              <Link key={l} href="#" className="text-white/22 hover:text-white/60 no-underline transition-colors duration-200">{l}</Link>
            ))}
          </div>
        </div>

        {/* NAP for SEO */}
        <address className="not-italic text-center text-[11px] text-white/15 mt-4 leading-[1.7]">
          MRK Foods Private Limited | Vijay House, Ground Floor, Devidayal Compound, Near Samriddhi Garden, Bhandup West, Mumbai, Maharashtra 400078, India
          | CIN: U15400MH1997PTC | GSTIN: 27AAACM0000X1ZX
        </address>
      </div>
    </footer>
  );
}
