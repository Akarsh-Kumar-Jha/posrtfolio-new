import type { Metadata } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import SmoothScroll from "@/components/SmoothScroll";

import { profile, siteUrl } from "@/lib/site-profile";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Akarsh Jha | AI Engineer & Full Stack Developer",
    template: "%s | Akarsh Jha",
  },

  description: profile.description,

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  keywords: [
    "Akarsh Jha",
    "AI Engineer Trainee",
    "Full Stack Developer",
    "LangChain",
    "LangGraph",
    "Multi-Agent Systems",
    "Next.js Portfolio",
    "React Developer",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Supabase",
    "AI Projects",
    "Software Engineer",
  ],

  authors: [{ name: "Akarsh Jha", url: siteUrl }],
  creator: "Akarsh Jha",
  publisher: "Akarsh Jha",
  category: "technology",

  verification: {
    google: "oJHD9BwkLVDRAC78_6a7QQpc_KhWjXoeeOY0yEqm2bM",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Akarsh Jha | AI Engineer & Full Stack Developer",
    description:
      "Explore AI-powered applications, multi-agent systems, full-stack projects, and technical blogs by Akarsh Jha.",
    url: "/",
    siteName: "Akarsh Jha Portfolio",
    images: [
      {
        url: profile.image,
        alt: "Portrait of Akarsh Jha",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Akarsh Jha | AI Engineer & Full Stack Developer",
    description:
      "AI-powered applications, multi-agent systems, and full-stack software engineering by Akarsh Jha.",
    images: [{ url: profile.image, alt: "Portrait of Akarsh Jha" }],
    creator: "@AkarshJha_",
    site: "@AkarshJha_",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground w-full overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <div className="w-[92%] md:w-[75%] lg:w-[50%] compact-laptop:w-[clamp(48rem,70vw,64rem)] mx-auto">
              <Toaster />
              <Navbar />
              <main>{children}</main>
              <footer className="w-full flex justify-center items-center text-sm md:text-xs text-wrap mt-10 md:mt-6 text-foreground p-3 border-t-2 border-border text-center">
                <div className="w-full">
                  Design & Developed by Akarsh Jha © {new Date().getFullYear()}. All rights reserved.
                </div>
              </footer>
            </div>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
