import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRuntime from "@/components/PageRuntime";
import ContactSection from "@/components/contact/ContactSection";
import { pageMetadata } from "@/lib/seo";
import structuredData from "@/lib/structured-data/contact.json";
import "@/styles/contact.css";

const title = "Contact | Reveriext";
const description =
  "Have a question, idea, or opportunity? Contact Reveriext. Our team is ready to help with your project. Offices in Hyderabad, India and Dover, USA.";

export const metadata: Metadata = pageMetadata("/contact-reveriext", title, description);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <ContactSection />
      <PageRuntime page="contact" />
    </>
  );
}
