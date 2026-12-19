import type { Metadata } from "next";
import { Inter, Ubuntu_Sans_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const ubuntuSansMono = Ubuntu_Sans_Mono({
  variable: "--font-ubuntu-sans-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const siteTitle = "Wahyu Suseno — Junior DevOps Engineer & SRE";
const siteDescription =
  "Personal portfolio of Wahyu Suseno: Junior DevOps Engineer, Site Reliability Engineer (SRE), Cloud Infrastructure, and IT Support specialist in Jakarta, Indonesia.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Wahyu Suseno",
    "Junior DevOps Engineer",
    "Site Reliability Engineer",
    "SRE",
    "Cloud Infrastructure",
    "IT Support",
    "AWS",
    "Terraform",
    "Docker",
    "Jakarta",
  ],
  authors: [{ name: "Wahyu Suseno" }],
  creator: "Wahyu Suseno",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    siteName: "Wahyu Suseno Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ubuntuSansMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-canvas text-text-primary font-sans">
        <MotionProvider>
          <ScrollProgressBar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
