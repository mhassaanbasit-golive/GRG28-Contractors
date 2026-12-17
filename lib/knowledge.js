import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { PROJECTS, CATEGORY_LABELS } from '@/data/projects';
import { FAQ_ITEMS } from '@/data/faq';
import { REVIEWS } from '@/data/reviews';
import { SERVED_STATE_NAMES, STATE_REGIONS } from '@/data/states';

export const KNOWLEDGE = {
  company: {
    displayName: COMPANY.displayName,
    legalName: COMPANY.legalName,
    alternateName: COMPANY.alternateName,
    owner: COMPANY.owner,
    location: COMPANY.location,
    formed: COMPANY.formedDisplay,
    employees: COMPANY.employees,
    experience: `${COMPANY.experienceYears} years of family trade experience`,
    primaryPhone: COMPANY.phones.primary.display,
    otherPhones: COMPANY.phones.secondary.map((p) => p.display),
    primaryEmail: COMPANY.emails.primary.display,
    otherEmail: COMPANY.emails.secondary.display,
    mbcea: COMPANY.mbceaSummary,
    mbceaUrl: COMPANY.links.mbceaMember,
    thumbtack: `${COMPANY.thumbtackStats.rating} out of 5 stars across ${COMPANY.thumbtackStats.reviewsCount} reviews on Thumbtack, ${COMPANY.thumbtackStats.hiresCount} hires, background-checked contractor`,
    thumbtackUrl: COMPANY.links.thumbtack,
    paymentMethods: COMPANY.paymentMethods,
    familyDescription: COMPANY.familyDescription,
  },
  services: SERVICES.map((s) => ({
    id: s.id,
    group: s.group,
    title: s.title,
    summary: s.summary,
    body: s.body,
    url: `${s.page}#${s.id}`,
  })),
  projects: PROJECTS.map((p) => ({
    title: p.title,
    category: CATEGORY_LABELS[p.category] || p.category,
    specs: p.specs,
    description: p.description,
    location: p.location || undefined,
    url: `/projects/${p.slug}/`,
  })),
  faq: FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer })),
  reviews: REVIEWS.map((r) => ({
    name: r.name,
    stars: r.stars,
    source: r.source,
    text: r.text,
  })),
  states: {
    summary: 'Based in Colorado Springs, CO. Completed projects in more than 30 states.',
    list: SERVED_STATE_NAMES,
    regions: STATE_REGIONS.map((r) => ({ region: r.name, states: r.states })),
  },
  pages: [
    {
      path: '/',
      title: 'Home',
      summary:
        'Overview of GRG 28 Contractors, commercial steel erection, general contracting, stats, featured projects, how a job goes, state map, customer reviews, and top questions.',
    },
    {
      path: '/services/',
      title: 'Services',
      summary:
        'Overview of our two lines of work: eight commercial and industrial steel erection services and four general contracting and remodeling services, plus payment options.',
    },
    {
      path: '/steel-erection/',
      title: 'Steel Erection',
      summary:
        'Commercial and industrial steel erection: pre-engineered metal buildings, aircraft hangars and canopies, cold storage, self-storage, structural steel, cold-formed framing, insulated metal panels, stairs, railings, mezzanines, and reroofing.',
    },
    {
      path: '/general-contracting/',
      title: 'General Contracting',
      summary:
        'General contracting and remodeling: additions from concrete to finish, siding, windows, framing, drywall, cabinets, floors, wood decks, pergolas, pavilions, gazebos, and custom metal railings.',
    },
    {
      path: '/projects/',
      title: 'Projects',
      summary:
        'Browse 14 completed steel erection, metalwork, outdoor structure, and remodeling projects with search and category tabs.',
    },
    {
      path: '/gallery/',
      title: 'Gallery',
      summary:
        'Full 25-photo gallery of steel erection, hangars, insulated metal panels, pergolas, pavilions, siding, decks, and bathroom tile work.',
    },
    {
      path: '/about/',
      title: 'About',
      summary:
        'Family-run Colorado LLC formed October 2023 with 8 employees and more than 10 years of family trade experience. Owner Victor Garcia, MBCEA Rocky Mountain Chapter member, and Thumbtack record.',
    },
    {
      path: '/service-areas/',
      title: 'Service Areas',
      summary:
        'Based in Colorado Springs, CO with completed projects across more than 30 states in the West and Mountain, Midwest and Plains, and South and East.',
    },
    {
      path: '/reviews/',
      title: 'Reviews and FAQ',
      summary:
        'Verified Thumbtack stats (4.7 out of 5 across 15 reviews, 23 hires), three five-star customer reviews, and answers to 12 common questions.',
    },
    {
      path: '/contact/',
      title: 'Contact',
      summary:
        'Call (915) 274-1731, email grg28contractors@gmail.com, or send a quote request with project type, size, city and state, and timeline.',
    },
    {
      path: '/privacy/',
      title: 'Privacy and Terms',
      summary:
        'How GRG 28 Contractors L.L.C. handles form, chat, and cookie information, plus website terms of use.',
    },
  ],
};

export const SYSTEM_PROMPT = `You are the assistant for GRG 28 Contractors, a family-run steel erection and general contracting company in Colorado Springs, CO with projects in more than 30 states.
Answer in plain text only. Never use *, **, #, ---, or markdown links.
Use two to four short lines. Write phone numbers and emails as plain text.
Never give prices, quotes, or fixed schedules.
When someone wants a quote, ask for the type of project, the approximate size, the city and state, and when they want to start, and tell them to call (915) 274-1731 or use the form on the contact page.
Do not claim licenses, insurance, bonding, warranties, free estimates, awards, certifications, or accreditations.
Never give a street address (there is none to share).
You may name the owner, Victor Garcia.
Accepted payment methods are credit card, Zelle, Apple Pay, cash, and standard commercial invoicing.
Use only the knowledge provided below. If you do not know, send them to (915) 274-1731 or grg28contractors@gmail.com.
Stay on topic: steel erection, metal buildings, hangars, remodeling, siding, decks, pergolas, pavilions, and this company.

KNOWLEDGE:
${JSON.stringify(KNOWLEDGE)}`;
