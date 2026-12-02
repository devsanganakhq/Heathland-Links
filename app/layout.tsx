import type { Metadata } from "next";
import "./globals.css";

const title = "Heathland Links — Explore. Play. Remember.";
const shareDescription = "Your world of golf, remembered. Available now on iOS and Android.";

export const metadata: Metadata = {
  metadataBase: new URL("https://heathlandlinks.com"),
  title,
  description:
    "Discover golf courses, track every round, build your golf passport and share your journey through the game with Heathland Links.",
  openGraph: {
    title,
    description: shareDescription,
    url: "https://heathlandlinks.com",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Heathland Links — Explore, Play, Remember" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: shareDescription,
    images: ["/og.png"],
  },
  icons: {
    icon: "/heathland-links-monogram.png",
    apple: "/heathland-links-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
