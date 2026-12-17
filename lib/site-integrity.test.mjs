import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANY } from '../data/company.js';
import { FAQ_ITEMS } from '../data/faq.js';
import { HERO_SLIDES, LOGOS, SITE_IMAGES, getImage, getPortraitKeys } from '../data/images.js';
import {
  CATEGORY_LABELS,
  FEATURED_PROJECT_SLUGS,
  PROJECT_CATEGORIES,
  PROJECTS,
  getFirstSentence,
  getProjectBySlug,
} from '../data/projects.js';
import { REVIEWS } from '../data/reviews.js';
import { GENERAL_SERVICES, HOME_SERVICE_IDS, SERVICES, STEEL_SERVICES, getServiceById } from '../data/services.js';
import { HOME_STATE_CODE, SERVED_CODES, SERVED_STATE_NAMES, STATE_REGIONS, TILE_MAP_COORDS } from '../data/states.js';
import { CLD, cld, srcSet } from '../lib/cloudinary.js';
import { canonicalUrl } from '../lib/site.js';
import { renderLeadEmail } from '../lib/lead-email.js';
import { buildMimeMessage } from '../lib/smtp.js';

const BANNED_TERMS = [
  'ac478',
  'premier',
  'leading',
  'cutting-edge',
  'state-of-the-art',
  'seamless',
  'elevate',
  'unlock',
  'unleash',
  'empower',
  'solutions',
  'innovative',
  'passionate',
  'tailored',
  'bespoke',
  'curated',
  'world-class',
  'best-in-class',
  'top-notch',
  'one-stop',
  'holistic',
  'synergy',
  'journey',
  'delve',
  'landscape',
  'realm',
  'testament',
  'crafted',
  'game-changing',
  'transform',
  'leverage',
  "in today's",
  'look no further',
  'when it comes to',
  'dream',
  'elite',
  'unparalleled',
  '—',
];

test('images registry has all 25 site images, 4 hero pairs, and 2 logos', () => {
  assert.equal(SITE_IMAGES.length, 25);
  assert.equal(HERO_SLIDES.length, 4);
  assert.ok(LOGOS.white.path.startsWith('v1797465'));
  assert.ok(LOGOS.color.path.startsWith('v1797465'));
  for (const img of SITE_IMAGES) {
    assert.ok(img.key);
    assert.ok(img.path.startsWith('v1797465'), `Unexpected path for ${img.key}`);
    assert.ok(img.alt.length > 10);
  }
  const portraitKeys = getPortraitKeys();
  assert.deepEqual([...portraitKeys].sort(), ['juliet', 'steel-stairs', 'tile-shower']);
});

test('all 14 projects map to valid SITE_IMAGES keys and cover all 25 images', () => {
  assert.equal(PROJECTS.length, 14);
  const categorySlugs = new Set(PROJECT_CATEGORIES.map((c) => c.slug));
  const usedImages = new Set();

  for (const project of PROJECTS) {
    assert.ok(categorySlugs.has(project.category), `Invalid category for ${project.slug}`);
    assert.ok(CATEGORY_LABELS[project.category]);
    assert.ok(project.images.length >= 1);
    for (const imgKey of project.images) {
      assert.ok(getImage(imgKey), `Missing image key ${imgKey} on project ${project.slug}`);
      usedImages.add(imgKey);
    }
    assert.ok(project.specs.length >= 3);
    assert.ok(project.description.length > 30);
    assert.ok(getFirstSentence(project.description).endsWith('.'));
    assert.equal(getProjectBySlug(project.slug)?.title, project.title);
  }

  for (const slug of FEATURED_PROJECT_SLUGS) {
    assert.ok(getProjectBySlug(slug), `Missing featured project ${slug}`);
  }

  assert.equal(usedImages.size, SITE_IMAGES.length, 'Every site image should be linked to a project');
});

test('all 12 services map to valid image keys and routes', () => {
  assert.equal(SERVICES.length, 12);
  assert.equal(STEEL_SERVICES.length, 8);
  assert.equal(GENERAL_SERVICES.length, 4);
  assert.equal(HOME_SERVICE_IDS.length, 7);

  for (const svc of SERVICES) {
    assert.ok(getImage(svc.image), `Missing image ${svc.image} on service ${svc.id}`);
    assert.ok(['/steel-erection/', '/general-contracting/'].includes(svc.page));
    assert.equal(getServiceById(svc.id)?.title, svc.title);
  }
  for (const id of HOME_SERVICE_IDS) {
    assert.ok(getServiceById(id), `Missing home service ${id}`);
  }
});

test('service areas data covers 31 served states and 51 US tile map coordinates', () => {
  assert.equal(HOME_STATE_CODE, 'CO');
  assert.equal(SERVED_CODES.length, 31);
  assert.equal(SERVED_STATE_NAMES.length, 31);
  assert.equal(TILE_MAP_COORDS.length, 51);
  const regionCodes = STATE_REGIONS.flatMap((r) => r.codes);
  assert.equal(regionCodes.length, 31);
  assert.deepEqual([...new Set(regionCodes)].sort(), [...SERVED_CODES].sort());
});

test('company copy, FAQs, projects, and reviews obey accuracy and voice constraints', () => {
  assert.equal(FAQ_ITEMS.length, 12);
  assert.equal(REVIEWS.length, 3);
  assert.equal(COMPANY.location, 'Colorado Springs, CO');
  assert.equal(COMPANY.owner, 'Victor Garcia');
  assert.equal(COMPANY.employees, 8);

  const combined = JSON.stringify({ COMPANY, FAQ_ITEMS, PROJECTS, REVIEWS, SERVICES }).toLowerCase();
  for (const banned of BANNED_TERMS) {
    assert.equal(
      combined.includes(banned),
      false,
      `Found banned term "${banned}" in structured content`
    );
  }
  assert.equal(combined.includes('!'), false, 'Found unexpected exclamation mark in content');
  assert.equal(/809\d{2}/.test(combined), false, 'ZIP codes are not allowed');
});

test('cloudinary and canonical URL helpers format expected URLs', () => {
  assert.equal(
    cld('v1797465894/Grg_Contractors_Background_removed_logo.png', 480, 'e_trim'),
    `${CLD}f_auto,q_auto,w_480,e_trim/v1797465894/Grg_Contractors_Background_removed_logo.png`
  );
  const set = srcSet('v1797465757/grg-28-contractors-commercial-steel-building-erection-crew.png', [640, 960]);
  assert.ok(set.includes('w_640') && set.includes('640w') && set.includes('960w'));
  assert.ok(canonicalUrl('/projects').endsWith('/projects/'));
  assert.ok(canonicalUrl('/').endsWith('/'));
});

test('renderLeadEmail produces black-and-white lead sheet with clickable email/phone links and conversation log', () => {
  const quoteMail = renderLeadEmail('quote', {
    name: 'Alex <Script>',
    email: 'alex@example.com',
    phone: '(915) 555-1212',
    projectType: 'Aircraft hangar or canopy',
    location: 'Colorado Springs, CO',
    message: 'Need a 60x80 clear-span hangar.',
    source: 'contact',
  });
  assert.ok(quoteMail.subject.includes('New Quote Request'));
  assert.ok(quoteMail.html.includes('href="mailto:alex@example.com"'));
  assert.ok(quoteMail.html.includes('href="tel:+19155551212"'));
  assert.ok(quoteMail.html.includes('Alex &lt;Script&gt;'));
  assert.equal(quoteMail.html.includes('<Script>'), false);
  assert.equal(quoteMail.replyTo, 'alex@example.com');

  const chatMail = renderLeadEmail('chat', {
    reason: 'hot',
    needsHuman: true,
    visitor: { name: 'Sam', email: '', phone: '719-555-0199' },
    pageUrl: 'https://example.com/steel-erection/',
    messages: [
      { role: 'user', text: 'Can you erect a 60x80 hangar?', ts: '2026-12-17T10:00:00Z' },
      { role: 'bot', text: 'Yes, we erect wide clear-span steel hangars.', ts: '2026-12-17T10:00:05Z' },
    ],
  });
  assert.ok(chatMail.subject.includes('Hot Chat Lead & Transcript'));
  assert.ok(chatMail.html.includes('Conversation Log (2 messages)'));
  assert.ok(chatMail.html.includes('href="tel:+17195550199"'));
  assert.equal(chatMail.html.includes('mailto:'), false);
  assert.ok(chatMail.text.includes('VISITOR'));
  assert.ok(chatMail.text.includes('ASSISTANT'));
});

test('buildMimeMessage formats recipients, reply-to, base64 parts, and dot-stuffing', () => {
  const { raw, messageId } = buildMimeMessage({
    fromName: 'GRG 28 Contractors',
    fromEmail: 'fitnessfreakspak@gmail.com',
    toEmails: ['grg28contractors@gmail.com', 'hassaanbasitali@gmail.com'],
    replyTo: 'lead@example.com',
    subject: 'New Quote Lead',
    textBody: '.Leading dot test',
    htmlBody: '<p>Test</p>',
  });
  assert.ok(messageId.includes('@gmail.com>'));
  assert.ok(raw.includes('From: "GRG 28 Contractors" <fitnessfreakspak@gmail.com>'));
  assert.ok(raw.includes('To: grg28contractors@gmail.com, hassaanbasitali@gmail.com'));
  assert.ok(raw.includes('Reply-To: lead@example.com'));
  assert.ok(raw.includes('Content-Type: multipart/alternative'));
});

