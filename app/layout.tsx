import type { Metadata } from "next";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/components/content";
import "./globals.css";

const title = "Heathland Links — Explore. Play. Remember.";
const shareDescription = "Your world of golf, remembered. Available now on iOS and Android.";
const description =
  "Discover golf courses, track every round, build your golf passport and share your journey through the game with Heathland Links.";

export const metadata: Metadata = {
  metadataBase: new URL("https://heathlandlinks.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: shareDescription,
    url: "https://heathlandlinks.com",
    siteName: "Heathland Links",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Heathland Links — Explore, Play, Remember" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: shareDescription,
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  // Shows Safari's "Open in App Store" banner to iPhone visitors.
  itunes: { appId: "6806807118" },
};

// Tells search engines this site is for a free mobile app on iOS and Android.
const appData = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Heathland Links",
  description,
  operatingSystem: "iOS, Android",
  applicationCategory: "SportsApplication",
  url: "https://heathlandlinks.com",
  installUrl: [APP_STORE_URL, PLAY_STORE_URL],
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: { "@type": "Organization", name: "Heathland Links Ltd" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appData) }}
        />
      </body>
    </html>
  );
}
