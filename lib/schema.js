import { COMPANY } from '@/data/company';
import { SITE_IMAGES, LOGOS } from '@/data/images';
import { SERVICES } from '@/data/services';
import { SERVED_STATE_NAMES } from '@/data/states';
import { cld } from './cloudinary';
import { SITE_URL, canonicalUrl } from './site';

export const BUSINESS_ID = `${SITE_URL}/#business`;

export function globalSchema() {
  const logoUrl = cld(LOGOS.color.path, 512);
  const heroImgUrl = cld('v1797465910/main_banner_image_for_desktop.png', 1600);

  const business = {
    '@context': 'https://schema.org',
    '@type': ['GeneralContractor', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: COMPANY.displayName,
    legalName: COMPANY.legalName,
    alternateName: COMPANY.alternateName,
    url: `${SITE_URL}/`,
    logo: logoUrl,
    image: heroImgUrl,
    description:
      'Family-run steel erection and general contracting company in Colorado Springs, CO with projects in more than 30 states.',
    telephone: COMPANY.phones.primary.schema,
    email: COMPANY.emails.primary.display,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Colorado Springs',
      addressRegion: 'CO',
      addressCountry: 'US',
    },
    areaServed: SERVED_STATE_NAMES.map((name) => ({
      '@type': 'State',
      name,
    })),
    foundingDate: COMPANY.formedDate,
    founder: {
      '@type': 'Person',
      name: COMPANY.owner,
    },
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: COMPANY.employees,
    },
    memberOf: {
      '@type': 'Organization',
      name: 'Metal Building Contractors & Erectors Association (MBCEA)',
      url: COMPANY.links.mbceaHome,
    },
    knowsAbout: [
      'pre-engineered metal buildings',
      'structural steel erection',
      'aircraft hangars',
      'insulated metal panels',
      'cold-formed steel framing',
      'metal building reroofing',
      'remodeling',
      'siding',
      'pergolas and pavilions',
    ],
    paymentAccepted: COMPANY.paymentAcceptedSchema,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY.phones.primary.schema,
        contactType: 'customer service',
        areaServed: 'US',
        availableLanguage: 'English',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: SERVICES.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
          description: svc.summary,
          url: `${canonicalUrl(svc.page)}#${svc.id}`,
        },
      })),
    },
    sameAs: [COMPANY.links.thumbtack, COMPANY.links.mbceaMember],
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY.displayName,
    url: `${SITE_URL}/`,
    publisher: {
      '@id': BUSINESS_ID,
    },
  };

  return [business, website];
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function servicesListSchema(services) {
  return services.map((svc) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: svc.title,
    description: svc.body,
    provider: {
      '@id': BUSINESS_ID,
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    url: `${canonicalUrl(svc.page)}#${svc.id}`,
  }));
}

export function faqPageSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function projectsCollectionSchema(projects) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects | GRG 28 Contractors',
    url: canonicalUrl('/projects/'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: canonicalUrl(`/projects/${project.slug}/`),
      })),
    },
  };
}

export function galleryCollectionSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Project Gallery | GRG 28 Contractors',
    url: canonicalUrl('/gallery/'),
    description:
      'Photos of steel erection, metal buildings, hangars, pergolas, pavilions, siding, decks, and remodels by GRG 28 Contractors.',
    numberOfItems: SITE_IMAGES.length,
  };
}

export function aboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About GRG 28 Contractors',
    url: canonicalUrl('/about/'),
    mainEntity: {
      '@id': BUSINESS_ID,
    },
  };
}

export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact GRG 28 Contractors',
    url: canonicalUrl('/contact/'),
    mainEntity: {
      '@id': BUSINESS_ID,
    },
  };
}

export function projectCreativeWorkSchema(project, imageUrls) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: canonicalUrl(`/projects/${project.slug}/`),
    image: imageUrls,
    creator: {
      '@id': BUSINESS_ID,
    },
    ...(project.location
      ? {
          locationCreated: {
            '@type': 'Place',
            name: project.location,
          },
        }
      : {}),
  };
}
