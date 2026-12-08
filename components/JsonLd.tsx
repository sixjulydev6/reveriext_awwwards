import { siteUrl } from "@/lib/seo";

// Structured data needs absolute URLs; the JSON files use site-relative ones.
const absolute = (_key: string, value: unknown) =>
  typeof value === "string" && /^(\/(?!\/)|images\/)\S*$/.test(value) ? new URL(value, siteUrl).toString() : value;

export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data, absolute).replace(/</g, "\\u003c") }}
    />
  );
}
