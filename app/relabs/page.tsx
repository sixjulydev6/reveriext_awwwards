import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import HeroSection from "@/components/relabs/HeroSection";
import PurposeSection from "@/components/relabs/PurposeSection";
import AudienceSection from "@/components/relabs/AudienceSection";
import ProcessSection from "@/components/relabs/ProcessSection";
import PortfolioSection from "@/components/relabs/PortfolioSection";
import ForYouSection from "@/components/relabs/ForYouSection";
import CtaSection from "@/components/relabs/CtaSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/relabs.json";
import "@/styles/relabs.css";

const title = "reLabs: AI product incubator | Reveriext";
const description =
  "Your launchpad in the Software 3.0 era. We transform ideas into AI-native products through rapid prototyping, venture building, and innovation frameworks.";

export const metadata: Metadata = pageMetadata("/relabs", title, description);

export default function LabsPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HeroSection />
      <PurposeSection />
      <AudienceSection />
      <ProcessSection />
      <PortfolioSection />
      <ForYouSection />
      <CtaSection />
      <PageRuntime page="relabs" />
    </>
  );
}
