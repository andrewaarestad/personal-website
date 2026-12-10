import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Breadcrumb } from "@/components/breadcrumb";
import { MainContent } from "@/components/main-content";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/providers/theme-provider";
import {
  DEFAULT_AUTHOR,
  DEFAULT_OG_IMAGE,
  FEED_PATH,
  FEED_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Child pages set a bare title ("Projects"); the template appends the site name.
  title: { default: SITE_NAME, template: `%s - ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  authors: [DEFAULT_AUTHOR],
  // RSS autodiscovery. No canonical here: it would be inherited by every page.
  alternates: {
    types: { "application/rss+xml": [{ url: FEED_PATH, title: FEED_TITLE }] },
  },
  openGraph: {
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE }],
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

// Self-hosted at build time by next/font: no request to Google at runtime and no
// layout shift while the web font loads. tailwind.config.ts reads the variables.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>
          <Breadcrumb />
          <MainContent>{children}</MainContent>
          <Footer />
        </ThemeProvider>
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
