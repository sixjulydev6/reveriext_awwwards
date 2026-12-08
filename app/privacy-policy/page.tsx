import type { Metadata } from "next";
import PageRuntime from "@/components/PageRuntime";
import PrivacySection from "@/components/privacy/PrivacySection";
import { pageMetadata } from "@/lib/seo";
import "@/styles/terms.css";
import "@/styles/privacy-policy.css";

const title = "Privacy Policy | Reveriext";
const description =
  "Read Reveriext's Privacy Policy to learn how personal information is collected, used and protected.";

export const metadata: Metadata = {
  ...pageMetadata("/privacy-policy", title, description),
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacySection />
      <PageRuntime page="privacy" />
    </>
  );
}
