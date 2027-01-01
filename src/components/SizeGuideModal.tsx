import { useState } from 'react';
import { X } from 'lucide-react';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  categoryLabel: string;
}

const SIZE_DATA_CM = [
  { size: 'XS', fr: '34', bust: '82–86', waist: '64–68', hip: '90–94', shoulder: '39' },
  { size: 'S', fr: '36', bust: '86–90', waist: '68–72', hip: '94–98', shoulder: '40.5' },
  { size: 'M', fr: '38', bust: '90–94', waist: '72–76', hip: '98–102', shoulder: '42' },
  { size: 'L', fr: '40', bust: '94–98', waist: '76–80', hip: '102–106', shoulder: '43.5' },
  { size: 'XL', fr: '42', bust: '98–103', waist: '80–85', hip: '106–111', shoulder: '45' },
];

const SIZE_DATA_IN = [
  { size: 'XS', fr: '34', bust: '32–34', waist: '25–27', hip: '35.5–37', shoulder: '15.4' },
  { size: 'S', fr: '36', bust: '34–35.5', waist: '27–28.5', hip: '37–38.5', shoulder: '16.0' },
  { size: 'M', fr: '38', bust: '35.5–37', waist: '28.5–30', hip: '38.5–40', shoulder: '16.5' },
  { size: 'L', fr: '40', bust: '37–38.5', waist: '30–31.5', hip: '40–41.5', shoulder: '17.1' },
  { size: 'XL', fr: '42', bust: '38.5–40.5', waist: '31.5–33.5', hip: '41.5–43.5', shoulder: '17.7' },
];

export function SizeGuideModal({ open, onClose, categoryLabel }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  if (!open) return null;

  const rows = unit === 'cm' ? SIZE_DATA_CM : SIZE_DATA_IN;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Size Guide"
    >
      <div className="absolute inset-0 bg-[#1A1918]/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-full max-w-[640px] bg-[#FAF8F5] border border-[#E2DBD1] p-6 sm:p-10 shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E2DBD1]">
          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D]">
              Atelier Measurements · {categoryLabel}
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[#1A1918]">Size Guide</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="p-2 -mr-2 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-xs text-[#57514A]">
            Our outerwear is cut for a relaxed drape; take your usual size or size down for a closer shoulder.
          </p>
          <div className="inline-flex border border-[#E2DBD1] shrink-0">
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1.5 text-xs tracking-[0.08em] transition-colors cursor-pointer ${
                unit === 'cm' ? 'bg-[#1A1918] text-[#FAF8F5]' : 'text-[#57514A] hover:text-[#1A1918]'
              }`}
            >
              CM
            </button>
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1.5 text-xs tracking-[0.08em] transition-colors cursor-pointer ${
                unit === 'in' ? 'bg-[#1A1918] text-[#FAF8F5]' : 'text-[#57514A] hover:text-[#1A1918]'
              }`}
            >
              IN
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#1A1918] text-[11px] tracking-[0.1em] uppercase text-[#57514A]">
                <th className="py-3 pr-4 font-medium">Size</th>
                <th className="py-3 px-3 font-medium">FR</th>
                <th className="py-3 px-3 font-medium">Bust ({unit})</th>
                <th className="py-3 px-3 font-medium">Waist ({unit})</th>
                <th className="py-3 px-3 font-medium">Hip ({unit})</th>
                <th className="py-3 pl-3 font-medium text-right">Shoulder ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4DC] tabular text-[#1A1918]">
              {rows.map((row) => (
                <tr key={row.size}>
                  <td className="py-3.5 pr-4 font-medium">{row.size}</td>
                  <td className="py-3.5 px-3 text-[#6E665D]">{row.fr}</td>
                  <td className="py-3.5 px-3">{row.bust}</td>
                  <td className="py-3.5 px-3">{row.waist}</td>
                  <td className="py-3.5 px-3">{row.hip}</td>
                  <td className="py-3.5 pl-3 text-right">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-[#6E665D]">
          Unsure between two sizes? Our Paris client concierge offers complimentary garment measurements upon request.
        </p>
      </div>
    </div>
  );
}
