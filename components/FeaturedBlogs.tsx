import { createClient } from "@/utils/supabase/server";
import React from "react";
import BlogShowcase from "./BlogShowcase";
import { Button } from "./ui/button";
import Link from "next/link";

interface Blog {
  id: number;
  title: string;
  slug: string;
  description: string;
  cover_image: string;
  tags: string[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
  pinned: boolean
};

async function FeaturedBlogs() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blogs")
    .select("*")
    .eq("is_published", true)
    .limit(2)
    .order("created_at", { ascending: false })
    .returns<Blog[]>();

  return (
    <div id='blogs' className="w-full min-h-screen flex flex-col justify-center items-start gap-y-8 md:gap-y-8 lg:gap-y-10 py-12 md:py-14 lg:py-16">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-left self-start border-b-2 border-border pb-1.5 mb-1">
        <span className="text-foreground/60">Featured</span> Blogs
      </h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 lg:gap-8 justify-items-stretch items-stretch">
        {data?.map((blog: Blog) => {
          return <BlogShowcase key={blog.id} blog={blog} />
        })}
      </div>
      <div className="mt-3 md:mt-4 lg:mt-6 w-full flex justify-center items-center">
        <Link href="/blogs">
          <Button className="bg-primary border-2 border-border cursor-pointer hover:scale-95 hover:bg-accent text-black font-semibold text-sm md:text-base lg:text-lg px-5 md:px-7 lg:px-8 py-2.5 md:py-3.5 lg:py-4 rounded-xl">
            See More Blogs...
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default FeaturedBlogs;
