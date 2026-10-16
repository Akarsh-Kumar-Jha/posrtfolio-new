import { MetadataRoute } from 'next';
import { createAdminClient } from '@/utils/supabase/admin';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.akarshjha.dev';

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  try {
    const supabase = createAdminClient();
    const { data: blogs } = await supabase
      .from('blogs')
      .select('id, updated_at, created_at')
      .eq('is_published', true);

    if (blogs && blogs.length > 0) {
      const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
        url: `${baseUrl}/blogs/${blog.id}`,
        lastModified: new Date(blog.updated_at || blog.created_at || new Date()),
        changeFrequency: 'weekly',
        priority: 0.8,
      }));
      return [...routes, ...blogRoutes];
    }
  } catch (error) {
    console.error('Failed to generate dynamic blog sitemap:', error);
  }

  return routes;
}
