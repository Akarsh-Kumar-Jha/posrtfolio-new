import type { MetadataRoute } from 'next';
import { profile, siteUrl } from '@/lib/site-profile';
import { createAdminClient } from '@/utils/supabase/admin';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, images: [profile.image] },
    { url: `${siteUrl}/projects` },
    { url: `${siteUrl}/blogs` },
    { url: `${siteUrl}/contact` },
  ];

  try {
    const supabase = createAdminClient();
    const { data: blogs, error } = await supabase
      .from('blogs')
      .select('id, updated_at, created_at, cover_image')
      .eq('is_published', true);

    if (error) throw error;

    if (blogs && blogs.length > 0) {
      const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
        url: `${siteUrl}/blogs/${blog.id}`,
        lastModified: blog.updated_at || blog.created_at || undefined,
        images: blog.cover_image?.startsWith('https://') ? [blog.cover_image] : undefined,
      }));
      return [...routes, ...blogRoutes];
    }
  } catch (error) {
    console.error('Failed to generate dynamic blog sitemap:', error);
  }

  return routes;
}
