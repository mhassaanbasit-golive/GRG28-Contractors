import { cld } from './cloudinary';

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export function canonicalUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean.endsWith('/') ? clean : `${clean}/`}`;
}

export function pageMetadata({ title, description, path = '/', ogImagePath }) {
  const url = canonicalUrl(path);
  const ogImg = cld(ogImagePath || 'v1797465910/main_banner_image_for_desktop.png', 1200, 'c_fill,h_630');

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
    openGraph: {
      type: 'website',
      siteName: 'GRG 28 Contractors',
      locale: 'en_US',
      url,
      title,
      description,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImg],
    },
  };
}
