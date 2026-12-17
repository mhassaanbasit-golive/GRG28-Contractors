import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { PROJECTS } from '@/data/projects';
import { canonicalUrl } from '@/lib/site';

export const dynamic = 'force-static';

export async function GET() {
  const lines = [
    `# ${COMPANY.displayName}`,
    '',
    `> ${COMPANY.legalName} is a family-run commercial and industrial steel erection and general contracting company based in ${COMPANY.location}, with more than 10 years of family trade experience and completed projects in more than 30 states.`,
    '',
    '## Quick Facts',
    `- Legal name: ${COMPANY.legalName}`,
    `- Owner: ${COMPANY.owner}`,
    `- Location: ${COMPANY.location}`,
    `- Formed: ${COMPANY.formedDisplay}`,
    `- Employees: ${COMPANY.employees}`,
    `- Experience: ${COMPANY.experienceYears} years of family trade experience`,
    `- Service area: ${COMPANY.statesCountText}`,
    `- Phone: ${COMPANY.phones.primary.display}`,
    `- Email: ${COMPANY.emails.primary.display}`,
    `- Membership: ${COMPANY.mbceaSummary}`,
    `- Reviews: ${COMPANY.thumbtackStats.ratingOutOf} across ${COMPANY.thumbtackStats.reviewsCount} reviews and ${COMPANY.thumbtackStats.hiresCount} hires on Thumbtack (${COMPANY.thumbtackStats.badgeText})`,
    `- Payments accepted: ${COMPANY.paymentMethods}`,
    '',
    '## Main Pages',
    `- [Home](${canonicalUrl('/')}): Overview of GRG 28 Contractors, services, featured projects, and customer reviews.`,
    `- [Services](${canonicalUrl('/services/')}): Commercial steel erection and general contracting overview.`,
    `- [Steel Erection](${canonicalUrl('/steel-erection/')}): Metal buildings, aircraft hangars, canopies, cold storage, self-storage, structural steel, insulated metal panels, stairs, and reroofing.`,
    `- [General Contracting](${canonicalUrl('/general-contracting/')}): Remodeling, additions, siding, windows, framing, drywall, cabinets, floors, decks, pergolas, pavilions, and metal railings.`,
    `- [Projects](${canonicalUrl('/projects/')}): ${PROJECTS.length} completed steel and contracting projects.`,
    `- [Gallery](${canonicalUrl('/gallery/')}): Project photo gallery across commercial steel, specialized steel, metalwork, and remodeling.`,
    `- [About](${canonicalUrl('/about/')}): Family trade story, crew structure, values, and verified company records.`,
    `- [Service Areas](${canonicalUrl('/service-areas/')}): 31 states where crews have completed projects.`,
    `- [Reviews and FAQ](${canonicalUrl('/reviews/')}): Customer reviews on Thumbtack and 12 frequently asked questions.`,
    `- [Contact](${canonicalUrl('/contact/')}): Direct phone, email, and project quote form.`,
    `- [Full AI Knowledge](${canonicalUrl('/llms-full.txt').replace(/\/$/, '')}): Complete plain-text reference of all services, projects, states, and FAQs.`,
    '',
    '## Services',
    ...SERVICES.map((s) => `- [${s.title}](${canonicalUrl(s.page)}#${s.id}): ${s.summary}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
