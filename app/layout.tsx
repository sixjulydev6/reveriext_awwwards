import type { Metadata } from "next";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import organization from "@/lib/structured-data/organization.json";
import { siteUrl } from "@/lib/seo";
import "@/styles/site.css";
import "@/styles/lenis.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/images/Group-1171275581.png", apple: "/images/Group-1171275580.png" },
  verification: {
    google: "2QsKJV-UgsIQxsa9VMSdn5Ph-Hid_UmuOSeKoMao15E",
    other: { "msvalidate.01": "995F487C80E7209B83A0E0FBC42BAA83" },
  },
};

// Lets CSS hide elements that Webflow interactions reveal later (w-mod-js / w-mod-touch).
const webflowFlags = `document.documentElement.className+=" w-mod-js"+("ontouchstart" in window?" w-mod-touch":"")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-wf-domain="6july.webflow.io"
      data-wf-site="65f34065756052ae86ffb9bf"
      data-wf-status="1"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: webflowFlags }} />
      </head>
      <body>
        <JsonLd data={organization} />
        <Navbar />
        <main className="rx-main">
          <span id="content" tabIndex={-1} className="rx-main-start" data-dev-skip="" />
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
