import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import HeroSection from "@/components/reacademy/HeroSection";
import PurposeSection from "@/components/reacademy/PurposeSection";
import AudienceSection from "@/components/reacademy/AudienceSection";
import ProcessSection from "@/components/reacademy/ProcessSection";
import PathwaysSection from "@/components/reacademy/PathwaysSection";
import ForYouSection from "@/components/reacademy/ForYouSection";
import CtaSection from "@/components/reacademy/CtaSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/reacademy.json";
import "@/styles/reacademy.css";

const title = "reAcademy: learn to build with AI | Reveriext";
const description =
  "Translate AI noise into practical insight. Join developers, founders, and builders learning to architect AI-native systems through hands-on programs and labs.";

export const metadata: Metadata = pageMetadata("/reacademy", title, description);

export default function AcademyPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HeroSection />
      <PurposeSection />
      <AudienceSection />
      <ProcessSection />
      <PathwaysSection />
      <ForYouSection />
      <CtaSection />
      <PageRuntime page="reacademy" />
    </>
  );
}
