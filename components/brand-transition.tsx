import Image from "next/image";
import rajrLogoWhite from "../public/2025-11-29-tan-logo-software.png";

const CREAM_BG = "#F1EEE9";
const GRID_DARK = "rgba(89, 102, 127, 0.12)";

export function BrandTransition() {
  return (
    <section
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ backgroundColor: CREAM_BG }}
    >
      {/* Subtle dark grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${GRID_DARK} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_DARK} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial fade */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, ${CREAM_BG} 70%)`,
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 flex items-center justify-center">
        <Image
          src={rajrLogoWhite}
          alt="RAJR Software"
          width={400}
          height={400}
          className="w-full max-w-xs md:max-w-sm"
          priority
        />
      </div>
    </section>
  );
}
