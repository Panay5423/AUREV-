import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/products';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#1A1918] text-[#FAF8F5] h-9 flex items-center justify-center px-10 text-center">
      <p
        key={index}
        className="text-[11px] sm:text-xs tracking-[0.06em] font-normal text-[#F3EFEA] truncate animate-announcement"
      >
        {ANNOUNCEMENTS[index]}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#CFC4B4] hover:text-[#FAF8F5] transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
