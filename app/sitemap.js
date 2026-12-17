import { PROJECTS } from '@/data/projects';
import { canonicalUrl } from '@/lib/site';

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/steel-erection/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/general-contracting/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/projects/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/gallery/', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/about/', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/service-areas/', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/reviews/', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/privacy/', priority: 0.3, changeFrequency: 'yearly' },
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: canonicalUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries = PROJECTS.map((project) => ({
    url: canonicalUrl(`/projects/${project.slug}/`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...projectEntries];
}
