import Link from "next/link";
import Image from "next/image";
import IvoryFaviconTransparent from "../public/2025-11-29-ivory-favicon-rj-transparent.png";

export default function LogoLink() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="text-2xl font-medium font-serif tracking-tight text-foreground inline-flex items-center gap-1">
        <Image
          height={40}
          src={IvoryFaviconTransparent}
          alt="RAJR Software logo"
        />
        rajr
        <span className="text-xl font-normal text-muted-foreground font-sans">
          software
        </span>
      </span>
    </Link>
  );
}
