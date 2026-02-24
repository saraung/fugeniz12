export interface Sponsor {
  name: string;
  logo: string;
  tier: "platinum" | "gold" | "silver" | "media";
  url?: string;
}

export const sponsors: Sponsor[] = [
  { name: "TechCorp", logo: "TC", tier: "platinum", url: "#" },
  { name: "InnovateLabs", logo: "IL", tier: "platinum", url: "#" },
  { name: "FutureStack", logo: "FS", tier: "gold", url: "#" },
  { name: "CodeBrew", logo: "CB", tier: "gold", url: "#" },
  { name: "DataVerse", logo: "DV", tier: "gold", url: "#" },
  { name: "PixelForge", logo: "PF", tier: "silver", url: "#" },
  { name: "CloudNine", logo: "C9", tier: "silver", url: "#" },
  { name: "ByteMedia", logo: "BM", tier: "media", url: "#" },
  { name: "TechTimes", logo: "TT", tier: "media", url: "#" },
];

export const tierConfig = {
  platinum: { label: "Platinum Sponsors", size: "w-32 h-32", textSize: "text-3xl" },
  gold: { label: "Gold Sponsors", size: "w-24 h-24", textSize: "text-2xl" },
  silver: { label: "Silver Sponsors", size: "w-20 h-20", textSize: "text-xl" },
  media: { label: "Media Partners", size: "w-16 h-16", textSize: "text-lg" },
};
