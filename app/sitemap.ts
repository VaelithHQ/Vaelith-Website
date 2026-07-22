import { MetadataRoute } from 'next';
import { caseStudies } from '@/lib/data/caseStudies';

const SITE_URL = 'https://vaelith.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/approach', '/what-we-do', '/work', '/about', '/contact'].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
    })
  );

  const caseStudyRoutes = caseStudies
    .filter((c) => c.status === 'live')
    .map((c) => ({
      url: `${SITE_URL}/work/${c.slug}`,
      lastModified: new Date(),
    }));

  return [...staticRoutes, ...caseStudyRoutes];
}
