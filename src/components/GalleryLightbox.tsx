import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { GalleryPost } from '../types/store';
import { LuxuryImage } from './LuxuryImage';

interface GalleryLightboxProps {
  post: GalleryPost | null;
  onClose: () => void;
}

export function GalleryLightbox({ post, onClose }: GalleryLightboxProps) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery preview"
    >
      <div className="absolute inset-0 bg-[#11100F]/80 backdrop-blur-[3px]" onClick={onClose} />

      <div className="relative w-full max-w-[920px] bg-[#FAF8F5] grid grid-cols-1 md:grid-cols-12 shadow-2xl overflow-hidden animate-slide-up">
        <div className="md:col-span-7 aspect-[4/5] md:aspect-auto md:min-h-[500px] bg-[#EAE4DC]">
          <LuxuryImage
            src={post.image}
            alt={post.caption}
            objectPosition={post.objectPosition}
            filterClass={post.filterClass}
            wrapperClassName="w-full h-full"
          />
        </div>

        <div className="md:col-span-5 p-6 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2DBD1]">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#1A1918]">
                  {post.handle}
                </p>
                <p className="text-xs text-[#6E665D] mt-0.5">{post.location}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery view"
                className="p-1.5 -mr-1.5 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            <p className="mt-6 font-serif text-2xl leading-snug text-[#1A1918]">
              “{post.caption}”
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E2DBD1]">
            <p className="text-[11px] tracking-[0.1em] uppercase text-[#6E665D]">
              Featured in this frame
            </p>
            <p className="mt-1 font-serif text-xl text-[#1A1918]">
              {post.featuredProductName}
            </p>
            <Link
              to={`/product/${post.featuredProductSlug}`}
              onClick={onClose}
              className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#1A1918] border-b border-[#1A1918] pb-1 hover:text-[#9C8158] hover:border-[#9C8158] transition-colors"
            >
              <span>Shop the Piece</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
