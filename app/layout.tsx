import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Figtree, Newsreader } from "next/font/google";
import { AnalyticsEvents } from "@/components/analytics/AnalyticsEvents";
import { Mixpanel } from "@/components/analytics/Mixpanel";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/lib/site";
import { structuredDataJson } from "@/lib/structuredData";
import "./globals.css";

// Both are variable fonts: one file each covers every weight we use.
// Figtree for body and interface text.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

// Editorial serif for the wordmark and headings; the optical size axis keeps
// large headings crisp and small ones sturdy.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const mixpanelToken = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

// Icons, the manifest and the link-preview image come from file conventions
// in app/: favicon.ico, icon.svg, apple-icon.png, manifest.ts and
// opengraph-image.png (+ .alt.txt), which Next.js links automatically.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    "business automation",
    "workflow automation",
    "custom software",
    "custom business software",
    "CRM",
    "ERP",
    "software consultant",
    "small and mid-sized businesses",
    "Mumbai",
    "India",
  ],
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${newsreader.variable} antialiased`}
    >
      <body className="min-h-dvh bg-paper font-sans text-[17px] leading-[1.6] text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson() }}
        />
        <SmoothScroll />
        <AnalyticsEvents />
        {process.env.NODE_ENV === "production" && mixpanelToken && <Mixpanel token={mixpanelToken} />}
        {children}
      </body>
      {/* Google Analytics 4: production builds only, loaded after the page
          is interactive (the component uses next/script afterInteractive) */}
      {process.env.NODE_ENV === "production" && gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
