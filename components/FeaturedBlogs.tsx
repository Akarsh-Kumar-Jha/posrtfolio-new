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
    <div id='blogs' className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-4.5rem)] desktop:min-h-screen compact-laptop:min-h-0 w-full flex flex-col justify-center items-start py-4 md:py-5 desktop:py-16 gap-y-3.5 md:gap-y-4 desktop:gap-y-10">
      <h2 className="text-xl sm:text-2xl md:text-2xl desktop:text-4xl font-bold text-foreground text-left self-start border-b-2 border-border pb-1 desktop:pb-2 mb-1 desktop:mb-4">
        <span className="text-foreground/60">Featured</span> Blogs
      </h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4 desktop:gap-8 justify-items-stretch items-stretch">
        {data?.map((blog: Blog) => {
          return <BlogShowcase key={blog.id} blog={blog} />
        })}
      </div>
      <div className="mt-2.5 md:mt-3 desktop:mt-6 w-full flex justify-center items-center">
        <Link href="/blogs">
          <Button className="bg-primary border-2 border-border cursor-pointer hover:scale-95 hover:bg-accent text-black font-semibold text-xs md:text-xs desktop:text-base px-4 py-2 desktop:px-7 desktop:py-3.5 rounded-xl desktop:rounded-2xl">
            See More Blogs...
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default FeaturedBlogs;
