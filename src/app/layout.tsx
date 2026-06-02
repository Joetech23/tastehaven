import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taste Haven | Luxury Wedding & Event Catering London",
  description:
    "The UK's leading African, Caribbean & Afro-fusion wedding and event caterer. Bold flavours, elegant presentation, and tailored menus for your most unforgettable celebration. Serving London and South East England.",
  keywords:
    "Afro-fusion catering London, African wedding catering UK, Caribbean event catering, luxury catering South East England, Taste Haven",
  openGraph: {
    title: "Taste Haven | Luxury Wedding & Event Catering",
    description:
      "Bold flavours. Elegant presentation. Unforgettable celebrations. The UK's most trusted Afro-fusion caterer.",
    url: "https://tastehaven.co.uk",
    siteName: "Taste Haven",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taste Haven | Luxury Wedding & Event Catering",
    description: "Bold flavours. Elegant presentation. Unforgettable celebrations.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
