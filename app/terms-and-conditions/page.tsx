import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import TermsSection from "@/components/terms/TermsSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/terms.json";
import "@/styles/terms.css";

const title = "Terms and conditions | Reveriext";
const description =
  "Read Reveriext's Terms and Conditions to understand the terms of service, user rights, data policies, and legal agreements governing your use of our services.";

// The page still holds placeholder text. Remove robots once the real terms are in.
export const metadata: Metadata = {
  ...pageMetadata("/terms-and-conditions", title, description),
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <TermsSection />
      <PageRuntime page="terms" />
    </>
  );
}
