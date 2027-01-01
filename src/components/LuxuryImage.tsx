import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  objectPosition?: string;
  zoomScale?: number;
  filterClass?: string;
  priority?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  objectPosition = 'center center',
  zoomScale,
  filterClass = '',
  priority = false,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EFEAE2] ${wrapperClassName}`}>
      {!loaded && !errored && (
        <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />
      )}

      {errored ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFEA] via-[#EAE4DC] to-[#DFD7CB] p-6 text-center">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="mb-3 text-[#9C8158]"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="1" />
            <path d="M14 8L19 20H9L14 8Z" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="font-serif text-base tracking-wide text-[#57514A]">AUREVÉ</span>
          <span className="mt-1 text-xs text-[#6E665D] max-w-[180px] line-clamp-2">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          style={{
            objectPosition,
            transform: zoomScale ? `scale(${zoomScale})` : undefined,
            transformOrigin: objectPosition,
          }}
          className={`w-full h-full object-cover transition-opacity duration-500 ease-luxury ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${filterClass} ${className}`}
        />
      )}
    </div>
  );
}
