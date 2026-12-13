'use client';

import { useState } from 'react';
import { SafeImage } from '@/components/shared/SafeImage';
import { PORTRAIT_IMAGE_PATHS } from '@/lib/properties-data';

export function PropertyDetailGallery({
  images,
  title,
  visualNotice,
}: {
  images: string[];
  title: string;
  visualNotice: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = images[activeIdx] || images[0];
  const isPortrait = PORTRAIT_IMAGE_PATHS.has(current);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#111111] border border-[#111111]/10">
        <SafeImage
          src={current}
          alt={`${title} — Authentic Janakpuri Homes view ${activeIdx + 1}`}
          priority
          sizes="(max-width: 1024px) 100vw, 85vw"
          className={isPortrait ? 'object-contain py-3' : 'object-cover'}
        />
        <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 bg-[#111111]/85 text-[#F5F2EC] px-4 py-2 text-xs">
          <span>{visualNotice}</span>
          <span className="tabular-nums text-[#C6A77B]">
            0{activeIdx + 1} / 0{images.length}
          </span>
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative aspect-[4/3] overflow-hidden bg-[#181818] border-2 transition-colors ${
                idx === activeIdx
                  ? 'border-[#C6A77B]'
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
              aria-label={`View image ${idx + 1} of ${title}`}
            >
              <SafeImage
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                priority={idx === 0}
                sizes="25vw"
                className={PORTRAIT_IMAGE_PATHS.has(img) ? 'object-contain' : 'object-cover'}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
