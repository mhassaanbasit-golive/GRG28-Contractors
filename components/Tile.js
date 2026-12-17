import { ArrowUpRight } from 'lucide-react';
import SiteImage from './SiteImage';

export default function Tile({
  href,
  image,
  title,
  summary,
  description,
  aspect,
  className = '',
  sizes = '(max-width: 768px) 100vw, 45vw',
}) {
  return (
    <a
      href={href}
      className={`tile group ${className}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      <SiteImage imageKey={image} sizes={sizes} parallax imageReveal />
      <div className="wipe" aria-hidden="true" />
      <span className="arrow" aria-hidden="true">
        <ArrowUpRight size={20} strokeWidth={2} />
      </span>
      <div className="content">
        <span className="rule" aria-hidden="true" />
        <h3 style={{ color: '#FFFFFF' }}>{title}</h3>
        {summary && (
          <p className="text-small" style={{ color: 'rgba(255,255,255,0.88)' }}>
            {summary}
          </p>
        )}
        {description && (
          <div className="desc-wrap">
            <div className="desc-inner">
              <p className="desc text-small" style={{ color: 'rgba(255,255,255,0.84)' }}>
                {description}
              </p>
            </div>
          </div>
        )}
      </div>
    </a>
  );
}
