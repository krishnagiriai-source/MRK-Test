"use client";

interface MRKLogoProps {
  size?: "sm" | "md" | "lg";
  invert?: boolean;
}

export default function MRKLogo({ size = "md", invert = false }: MRKLogoProps) {
  const sizes = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };
  return (
    <div className="flex flex-col leading-none">
      <div className={`${sizes[size]} font-black tracking-tight`}>
        <span style={{ color: invert ? "#fff" : "#4A7C2F" }}>MRK</span>
        <span style={{ color: invert ? "rgba(255,255,255,0.8)" : "#3D0A0A" }}>foods</span>
      </div>
      <span className="text-[9px] tracking-[0.32em] font-medium uppercase mt-[2px]"
            style={{ color: invert ? "rgba(255,255,255,0.35)" : "#6B6B6B" }}>
        Private Limited
      </span>
    </div>
  );
}
