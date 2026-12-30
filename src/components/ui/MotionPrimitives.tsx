import React, { useEffect, useRef, useState } from 'react';

interface SkeletonImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  lightSurface?: boolean;
  fallbackLabel?: string;
}

export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClass = 'aspect-[16/10]',
  lightSurface = false,
  fallbackLabel = 'Preview unavailable',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${
        lightSurface ? 'bg-black/[0.04]' : 'bg-white/[0.03]'
      }`}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            lightSurface ? 'skeleton-shimmer-light' : 'skeleton-shimmer'
          }`}
        />
      )}

      {src && !failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${className} transition-opacity duration-500 ease-cinematic ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <span
            className={`type-label ${
              lightSurface ? 'text-ink-lightMuted' : 'text-ink-muted'
            }`}
          >
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export const handleOriginMove = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--mx', `${x}%`);
  e.currentTarget.style.setProperty('--my', `${y}%`);
};

