import { useEffect, useRef, useState } from 'react';
import { storefrontMedia } from '@/lib/storefrontMedia';
import { cn } from '@/lib/utils';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface StorefrontLoopProps {
  className?: string;
}

/**
 * A muted, looping storefront clip. Visitors who prefer reduced motion see the
 * still poster frame instead, and playback pauses while the clip is off-screen.
 */
const StorefrontLoop = ({ className }: StorefrontLoopProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const frameClass = cn(
    'block w-full aspect-[9/16] object-cover rounded-lg shadow-soft bg-muted',
    className,
  );

  if (reducedMotion) {
    return (
      <picture>
        <source srcSet={storefrontMedia.poster.webp} type="image/webp" />
        <img
          src={storefrontMedia.poster.jpg}
          alt={storefrontMedia.alt}
          width={storefrontMedia.width}
          height={storefrontMedia.height}
          loading="lazy"
          decoding="async"
          className={frameClass}
        />
      </picture>
    );
  }

  return (
    <video
      ref={videoRef}
      className={frameClass}
      poster={storefrontMedia.poster.jpg}
      width={storefrontMedia.width}
      height={storefrontMedia.height}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-label={storefrontMedia.alt}
      disablePictureInPicture
    >
      <source src={storefrontMedia.loop.webm} type="video/webm" />
      <source src={storefrontMedia.loop.mp4} type="video/mp4" />
    </video>
  );
};

export default StorefrontLoop;
