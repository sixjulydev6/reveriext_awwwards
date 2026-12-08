import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import HeroSection from "@/components/home/HeroSection";
import RippleCanvas from "@/components/home/RippleCanvas";
import PurposeSection from "@/components/home/PurposeSection";
import SpacerSection from "@/components/home/SpacerSection";
import EcosystemSection from "@/components/home/EcosystemSection";
import TeamSection from "@/components/home/TeamSection";
import ContactCtaSection from "@/components/home/ContactCtaSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/home.json";
import "@/styles/home.css";

const title = "Reveriext | AI strategy, product labs and learning";
const description =
  "Reveriext unites human creativity and intelligent systems to help modern teams design, build, and scale the future of technology through AI-powered solutions.";

export const metadata: Metadata = pageMetadata("/", title, description);

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HeroSection />
      <RippleCanvas />
      <PurposeSection />
      <SpacerSection />
      <EcosystemSection />
      <TeamSection />
      <ContactCtaSection />
      <PageRuntime page="home" />
    </>
  );
}
