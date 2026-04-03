export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex flex-col items-center gap-3">
          <div className="font-playfair text-[1.6rem] font-black">
            <span className="text-mrk-green">MRK</span><span className="text-mrk-maroon">foods</span>
          </div>
          <div className="flex gap-1.5">
            {[0,1,2].map(i => (
              <span key={i} className="w-2 h-2 bg-mrk-green rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
