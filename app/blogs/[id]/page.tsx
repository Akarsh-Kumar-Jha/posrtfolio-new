export const dynamic = "force-dynamic";

import BlogAudioSummary from "@/components/blog/BlogAudioSummary";
import MobileTableOfContents from "@/components/blog/MobileTableOfContents";
import TableOfContents from "@/components/blog/TableOfContents";
import ScrollToUp from "@/components/ScrollToUp";
import SectionShowcase from "@/components/SectionShowcase";
import { Button } from "@/components/ui/button";
import { generateToc } from "@/lib/toc";
import { createClient } from "@/utils/supabase/server";
import { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import {
  BiCalendar,
  BiLeftArrowAlt,
} from "react-icons/bi";

export interface Blog {
  id: number;
  title: string;
  slug: string;
  description: string;
  cover_image: string;
  tags: string[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

interface Section {
  id: string;
  blog_id: string;
  heading: string;
  content: string;
  image: string[];
  code: string[];
  code_language: string[];
  order: number;
  created_at: string;
}

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();

  const { data: blog, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", id)
    .single<Blog>();

  if (error || !blog) {
    return {
      title: "Blog Not Found | Akarsh Jha",
      description: "The requested blog article does not exist.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const blogUrl = `https://www.akarshjha.dev/blogs/${blog.id}`;
  const keywords = blog.tags?.length
    ? [...blog.tags, "Akarsh Jha", "Tech Blog", "AI Engineering", "Full Stack"]
    : ["Akarsh Jha", "Tech Blog", "AI Engineering", "Full Stack"];

  return {
    title: `${blog.title} | Akarsh Jha`,
    description: blog.description,
    keywords,
    authors: [{ name: "Akarsh Jha", url: "https://www.akarshjha.dev" }],
    creator: "Akarsh Jha",
    publisher: "Akarsh Jha",
    alternates: {
      canonical: `/blogs/${blog.id}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.description,
      url: blogUrl,
      siteName: "Akarsh Jha Portfolio",
      type: "article",
      publishedTime: blog.created_at,
      modifiedTime: blog.updated_at || blog.created_at,
      authors: ["Akarsh Jha"],
      tags: blog.tags || [],
      images: [
        {
          url: blog.cover_image,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [blog.cover_image],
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
}

async function Blog({ params }: { params: Promise<{ id: string }> }) {
  const { id: blogId } = await params;
  const supabase = await createClient();

  const { data: BlogDetails, error: blogError } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", blogId)
    .single<Blog>();

  if (blogError || !BlogDetails) {
    notFound();
  }

  const { data } = await supabase
    .from("blog_scetions")
    .select("*")
    .eq("blog_id", blogId)
    .order("order", { ascending: true })
    .returns<Section[]>();

  const createdAtDate = new Date(
    BlogDetails?.created_at || "2025-06-12"
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: BlogDetails.title,
    description: BlogDetails.description,
    image: [BlogDetails.cover_image],
    datePublished: BlogDetails.created_at,
    dateModified: BlogDetails.updated_at || BlogDetails.created_at,
    author: {
      "@type": "Person",
      name: "Akarsh Jha",
      url: "https://www.akarshjha.dev",
      jobTitle: "AI Engineer Trainee & Full-Stack Developer",
    },
    publisher: {
      "@type": "Person",
      name: "Akarsh Jha",
      url: "https://www.akarshjha.dev",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.akarshjha.dev/blogs/${blogId}`,
    },
    keywords: BlogDetails.tags?.join(", "),
  };

  // Generate Table of Contents items dynamically from actual sections
  const tocItems = data ? generateToc(data) : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="mt-8 md:mt-16 relative w-full flex flex-col justify-start items-start gap-y-6 md:gap-y-7">
        <Link href={"/blogs"}>
          <Button className="bg-secondary text-xs md:text-sm dark:text-black text-foreground flex flex-row justify-center items-center gap-x-2">
            <BiLeftArrowAlt className="text-lg" /> Back To Blogs
          </Button>
        </Link>

        <section
          id="top"
          className="w-full h-56 md:h-100 rounded-2xl border-2 border-border overflow-hidden"
        >
          {BlogDetails?.cover_image && (
            <img
              src={BlogDetails.cover_image}
              alt={BlogDetails.title}
              className="w-full h-full object-fit"
            />
          )}
        </section>

        <div className="flex flex-col justify-between items-start gap-y-3 border-b-2 border-border pb-5 w-full">
          <h1 className="text-3xl md:text-5xl text-wrap leading-tight md:leading-normal text-foreground font-bold tracking-tight">
            {BlogDetails?.title}
          </h1>
          <p className="text-base md:text-lg text-foreground/70">
            {BlogDetails?.description}
          </p>
          <p className="flex flex-row justify-center items-center gap-x-2 text-foreground text-sm md:text-lg font-semibold mt-1">
            <BiCalendar className="text-xl" /> {createdAtDate}
          </p>
        </div>

        <BlogAudioSummary blogId={blogId} />

        {/* Mobile & Tablet Collapsible Table of Contents */}
        {tocItems.length > 0 && (
          <div className="block lg:hidden w-full mt-1">
            <MobileTableOfContents items={tocItems} />
          </div>
        )}

        {/* Article Sections & Desktop Sticky Right TOC */}
        <div className="relative mt-4 w-full">
          {/* Main Article Content */}
          <div className="w-full flex flex-col justify-start items-start gap-y-10 md:gap-y-12">
            {data?.map((section) => {
              const matchingToc = tocItems.find((t) => t.title === section.heading);
              return (
                <SectionShowcase
                  key={section.id}
                  section={section}
                  sectionId={matchingToc?.id}
                />
              );
            })}
          </div>

          {/* Right Sticky Table of Contents Sidebar */}
          {tocItems.length > 0 && (
            <aside className="hidden lg:block absolute left-[calc(100%+1.25rem)] xl:left-[calc(100%+1.75rem)] 2xl:left-[calc(100%+2.5rem)] top-0 h-full w-[210px] xl:w-[230px] 2xl:w-[250px] pointer-events-none">
              <div className="sticky top-28 pointer-events-auto">
                <TableOfContents items={tocItems} />
              </div>
            </aside>
          )}
        </div>

        <div className="fixed bottom-6 right-6 z-40">
          <ScrollToUp />
        </div>

        <div className="mt-10 mb-10 w-full">
          <div className="text-foreground text-sm md:text-xl px-4 py-2 border-2 border-border w-fit bg-card rounded-xl">
            Written with ❤️ by{" "}
            <span className="text-foreground font-semibold">Akarsh Jha</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;
