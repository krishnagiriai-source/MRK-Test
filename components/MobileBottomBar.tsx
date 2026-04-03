export default function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-[54px] z-[995] flex">
      <a href="https://wa.me/912225943580"
        className="flex-1 flex items-center justify-center gap-2 text-white text-[13px] font-semibold no-underline"
        style={{ background: "#25D366" }}>
        💬 WhatsApp
      </a>
      <a href="tel:18008893701"
        className="flex-1 flex items-center justify-center gap-2 text-white text-[13px] font-semibold no-underline bg-mrk-green">
        ☎ 1800-889-3701
      </a>
    </div>
  );
}
