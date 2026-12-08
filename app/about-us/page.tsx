import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import HeroSection from "@/components/about-us/HeroSection";
import VisionSection from "@/components/about-us/VisionSection";
import MissionSection from "@/components/about-us/MissionSection";
import StatementSection from "@/components/about-us/StatementSection";
import FoundersSection from "@/components/about-us/FoundersSection";
import BoardMembersSection from "@/components/about-us/BoardMembersSection";
import TeamSection from "@/components/about-us/TeamSection";
import ValuesSection from "@/components/about-us/ValuesSection";
import JoinEraSection from "@/components/about-us/JoinEraSection";
import HowWeWorkSection from "@/components/about-us/HowWeWorkSection";
import LocationsSection from "@/components/about-us/LocationsSection";
import JoinTeamSection from "@/components/about-us/JoinTeamSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/about-us.json";
import "@/styles/about-us.css";

const title = "About us | Reveriext";
const description =
  "AI-first company building intelligent systems. We help founders and CXOs move from bold AI ideas to running systems across strategy, products, and people.";

export const metadata: Metadata = pageMetadata("/about-us", title, description);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HeroSection />
      <VisionSection />
      <MissionSection />
      <StatementSection />
      <FoundersSection />
      <BoardMembersSection />
      <TeamSection />
      <ValuesSection />
      <JoinEraSection />
      <HowWeWorkSection />
      <LocationsSection />
      <JoinTeamSection />
      <PageRuntime page="about-us" />
    </>
  );
}
