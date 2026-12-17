import { ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { FAQ_ITEMS } from '@/data/faq';
import { getImage } from '@/data/images';
import { REVIEWS } from '@/data/reviews';
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import Accordion from '@/components/Accordion';
import CtaBanner from '@/components/CtaBanner';
import ReviewTabs from '@/components/ReviewTabs';
import SiteImage from '@/components/SiteImage';

const heroImg = getImage('siding-blue');

export const metadata = pageMetadata({
  title: 'Reviews and Frequently Asked Questions | GRG 28 Contractors',
  description:
    'Read verified Thumbtack customer reviews (4.7 out of 5 across 15 reviews) and answers to common questions about steel erection, remodeling, payment, and quotes.',
  path: '/reviews/',
  ogImagePath: heroImg?.path,
});

export default function ReviewsPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Reviews and FAQ', path: '/reviews/' },
  ]);
  const faqSchema = faqPageSchema(FAQ_ITEMS);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, faqSchema]) }}
      />

      {/* Hero */}
      <section className="inner-hero" aria-labelledby="reviews-h1">
        <div className="hero-bg">
          <SiteImage imageKey="siding-blue" sizes="100vw" eager />
        </div>
        <div className="container inner-hero-body">
          <h1 id="reviews-h1" data-hero-split="" suppressHydrationWarning>
            Reviews and questions.
          </h1>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Reviews and FAQ</span>
          </nav>
        </div>
      </div>

      {/* Thumbtack stats band */}
      <section className="section bg-ink is-dark" data-section="" aria-labelledby="thumbtack-feedback-heading">
        <div className="container" style={{ display: 'grid', gap: '36px' }}>
          <h2 id="thumbtack-feedback-heading" data-split="" suppressHydrationWarning>
            Customer feedback on Thumbtack
          </h2>

          <div className="stats-grid stats-grid-3" data-stagger="">
            <div className="stat-cell">
              <span className="stat-num">{COMPANY.thumbtackStats.ratingOutOf}</span>
              <span style={{ color: 'var(--ash)' }}>Overall rating on Thumbtack</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num" data-count="">
                {COMPANY.thumbtackStats.reviewsCount}
              </span>
              <span style={{ color: 'var(--ash)' }}>Customer reviews</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num" data-count="">
                {COMPANY.thumbtackStats.hiresCount}
              </span>
              <span style={{ color: 'var(--ash)' }}>Hires on Thumbtack</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
            data-reveal=""
          >
            <p className="lead-copy" style={{ color: 'var(--ash)' }}>
              {COMPANY.thumbtackStats.badgeText}
            </p>
            <a
              href={COMPANY.links.thumbtack}
              target="_blank"
              rel="noopener"
              className="btn-link"
            >
              <span>See our Thumbtack profile</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* What customers say */}
      <section className="section bg-white" data-section="" aria-labelledby="reviews-tabs-heading">
        <div className="container" style={{ display: 'grid', gap: '36px' }}>
          <h2 id="reviews-tabs-heading" data-split="" suppressHydrationWarning>
            What customers say
          </h2>
          <ReviewTabs reviews={REVIEWS} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section bg-mist has-notch" data-section="" aria-labelledby="faq-heading">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(28px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div className="sticky-col" style={{ display: 'grid', gap: '16px' }}>
            <h2 id="faq-heading" data-split="" suppressHydrationWarning>
              Questions we get
            </h2>
            <p className="lead-copy" style={{ color: 'var(--slate)' }} data-reveal="">
              Plain answers about the work we do, where we travel, and how to send a project for a quote.
            </p>
            <div data-reveal="">
              <a href="/contact/#quote" className="btn-link">
                <span>Ask about your project</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
