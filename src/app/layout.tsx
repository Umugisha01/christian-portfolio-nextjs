import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Christian | Software Engineer", template: "%s | Christian" },
  description: "Christian is a Software Engineer based in Kigali, Rwanda, focused on backend development, full-stack applications, database engineering and practical AI solutions.",
  openGraph: {
    title: "Christian | Software Engineer",
    description: "Engineering reliable software systems and practical digital solutions.",
    type: "website"
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${space.variable}`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
