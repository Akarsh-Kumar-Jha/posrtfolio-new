import type { Metadata } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.akarshjha.dev/"),

  title: {
    default: "Akarsh Jha | AI Engineer & Full Stack Developer",
    template: "%s | Akarsh Jha",
  },

  description:
    "Portfolio of Akarsh Jha, an AI Engineer Trainee and Full-Stack Developer building intelligent AI-powered applications, multi-agent systems, and scalable web solutions using React, Next.js, LangChain, and LangGraph.",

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

  authors: [{ name: "Akarsh Jha", url: "https://www.akarshjha.dev" }],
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
    url: "https://www.akarshjha.dev/",
    siteName: "Akarsh Jha Portfolio",
    images: [
      {
        url: "https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png",
        width: 1200,
        height: 630,
        alt: "Akarsh Jha - AI Engineer & Full Stack Developer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Akarsh Jha | AI Engineer & Full Stack Developer",
    description:
      "AI-powered applications, multi-agent systems, and full-stack software engineering by Akarsh Jha.",
    images: [
      "https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png",
    ],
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akarsh Jha",
  url: "https://www.akarshjha.dev",
  jobTitle: "AI Engineer Trainee & Full-Stack Developer",
  sameAs: [
    "https://github.com/Akarsh-Kumar-Jha",
    "https://twitter.com/AkarshJha_",
    "https://www.linkedin.com/in/akarsh-kumar-jha",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Multi-Agent Systems",
    "LangChain",
    "LangGraph",
    "Full-Stack Web Development",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "TypeScript",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Akarsh Jha Portfolio",
  url: "https://www.akarshjha.dev",
  description:
    "Portfolio and technical articles by Akarsh Jha on AI engineering, multi-agent systems, and full-stack development.",
  author: {
    "@type": "Person",
    name: "Akarsh Jha",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground w-full overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <div className="w-[92%] md:w-[75%] lg:w-[50%] mx-auto">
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
