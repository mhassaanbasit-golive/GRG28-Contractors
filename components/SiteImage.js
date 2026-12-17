import { getImage } from '@/data/images';
import { cld, srcSet } from '@/lib/cloudinary';

export default function SiteImage({
  imageKey,
  sizes = '(max-width: 768px) 100vw, 50vw',
  eager = false,
  parallax = false,
  imageReveal = false,
  aspectRatio,
  portrait = false,
  className = '',
  altOverride,
}) {
  const img = getImage(imageKey);
  if (!img) return null;

  const width = portrait ? 900 : 1600;
  const height = portrait ? 1200 : 1000;

  return (
    <div
      className={`frame ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
      {...(imageReveal ? { 'data-image-reveal': '' } : {})}
      {...(parallax ? { 'data-parallax': typeof parallax === 'number' ? String(parallax) : '10' } : {})}
    >
      {parallax ? (
        <div className="par">
          <div className="rev">
            <img
              src={cld(img.path, 1440)}
              srcSet={srcSet(img.path)}
              sizes={sizes}
              width={width}
              height={height}
              alt={altOverride || img.alt}
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : undefined}
              decoding="async"
            />
          </div>
        </div>
      ) : (
        <div className="rev">
          <img
            src={cld(img.path, 1440)}
            srcSet={srcSet(img.path)}
            sizes={sizes}
            width={width}
            height={height}
            alt={altOverride || img.alt}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
          />
        </div>
      )}
    </div>
  );
}
