import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import HeroSection from "@/components/restratergy/HeroSection";
import PurposeSection from "@/components/restratergy/PurposeSection";
import PartnersSection from "@/components/restratergy/PartnersSection";
import AudienceSection from "@/components/restratergy/AudienceSection";
import ProcessSection from "@/components/restratergy/ProcessSection";
import ForYouSection from "@/components/restratergy/ForYouSection";
import PackagesSection from "@/components/restratergy/PackagesSection";
import CtaSection from "@/components/restratergy/CtaSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/restratergy.json";
import "@/styles/restratergy.css";

const title = "reStrategy: AI strategy partner | Reveriext";
const description =
  "Strategic partner for AI adoption and modern technology. Translate vision into architecture, complexity into confidence. Ignite, Accelerate, or Elevate.";

export const metadata: Metadata = pageMetadata("/restratergy", title, description);

export default function StrategyPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HeroSection />
      <PurposeSection />
      <PartnersSection />
      <AudienceSection />
      <ProcessSection />
      <ForYouSection />
      <PackagesSection />
      <CtaSection />
      <PageRuntime page="restratergy" />
    </>
  );
}
