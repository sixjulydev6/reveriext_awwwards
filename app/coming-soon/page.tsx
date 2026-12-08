import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import ComingSoonSection from "@/components/coming-soon/ComingSoonSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/coming-soon.json";
import "@/styles/coming-soon.css";

const title = "Coming soon | Reveriext";
const description =
  "Stay tuned for exciting updates from Reveriext. New content and features are on the way. Check back soon for the latest news and insights.";

export const metadata: Metadata = pageMetadata("/coming-soon", title, description);

export default function ComingSoonPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <ComingSoonSection />
      <PageRuntime page="coming-soon" />
    </>
  );
}
