import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://reveriext.com";

const image = {
  url: "/images/og-reveriext.jpg",
  width: 1200,
  height: 630,
  alt: "Reveriext: a human hand and a robot hand meet",
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type: "website", url: path, siteName: "Reveriext", images: [image] },
    twitter: { title, description, card: "summary_large_image", images: [image.url] },
  };
}
