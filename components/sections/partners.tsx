"use client";

import Image, { StaticImageData } from "next/image";
import DoulaDashLogo from "../../public/DoulaDashWithGBITextBlackLogo.png";
import JolieCapturesLogo from "../../public/JolieCapturesLogo.png";
import JourneyMidwivesLogo from "../../public/JourneyMidwivesLogo.png";

const CREAM_BG = "#f5f3ed";
const GRID_DARK = "rgba(89, 102, 127, 0.12)";

type PartnerData = {
  name: string;
  logo: StaticImageData;
  url?: string;
};

// Add more partners here as they come
const partners: PartnerData[] = [
  {
    name: "Granny's Birth Initiative",
    logo: DoulaDashLogo,
  },
  {
    name: "Jolie Captures",
    logo: JolieCapturesLogo,
  },
  {
    name: "Journey Midwives",
    logo: JourneyMidwivesLogo,
  },
];

export function Partners() {
  // When we have multiple partners, quadruplicate for seamless loop
  const shouldAnimate = partners.length >= 3;
  const displayPartners = shouldAnimate
    ? [...partners, ...partners, ...partners, ...partners]
    : partners;

  return (
    <section
      className="relative py-12 md:py-16 overflow-hidden"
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

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <p
          className="text-center text-sm font-medium uppercase tracking-widest mb-8"
          style={{ color: "#59667f" }}
        >
          Trusted Partners
        </p>

        {/* Logo container */}
        <div className="relative overflow-hidden">
          {/* Scrolling container - animates when multiple partners */}
          <div
            className={`flex items-center gap-16 ${
              shouldAnimate ? "animate-scroll" : "justify-center"
            }`}
            style={
              shouldAnimate
                ? {
                    WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)`,
                    maskImage: `linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)`,
                  }
                : undefined
            }
          >
            {displayPartners.map((partner, index) => {
              const content = (
                <Image
                  key={`${partner.name}-${index}`}
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  width={200}
                  height={80}
                  className="h-16 md:h-20 w-auto object-contain"
                />
              );

              return partner.url ? (
                <a
                  key={`${partner.name}-${index}`}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 transition-opacity hover:opacity-80"
                >
                  {content}
                </a>
              ) : (
                <div key={`${partner.name}-${index}`} className="flex-shrink-0">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CSS for scroll animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-75%);
          }
        }
        .animate-scroll {
          animation: scroll 45s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
