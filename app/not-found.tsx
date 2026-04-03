import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page Not Found — MRK Foods" };
export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="text-center max-w-lg">
        <div className="font-playfair text-[6rem] font-black text-mrk-green-light leading-none mb-4">404</div>
        <h1 className="font-playfair text-[2.2rem] font-black text-mrk-maroon mb-3">Page Not Found</h1>
        <p className="text-mrk-gray leading-[1.8] mb-8 font-crimson text-[1.05rem]">
          The page you&apos;re looking for doesn&apos;t exist. It may have been moved or removed.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/" className="bg-mrk-green text-white px-7 py-3.5 rounded-full font-semibold no-underline hover:bg-[#3a6020] transition-colors">← Go Home</Link>
          <a href="tel:18008893701" className="border border-mrk-green text-mrk-green px-7 py-3.5 rounded-full font-semibold no-underline hover:bg-mrk-green hover:text-white transition-all">☎ Call Us</a>
        </div>
      </div>
    </main>
  );
}
