import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  beforeLabel = 'Before · Raw Concrete Slab',
  afterLabel = 'After · Full-Broadcast Epoxy System',
}) => {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updateFromClientX(e.clientX);
  };

  return (
    <div className="w-full select-none">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={handlePointerMove}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#101113] cursor-ew-resize touch-none"
      >
        {/* After layer (full base) */}
        <img
          src={afterSrc}
          alt={afterAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Before layer (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Contrast gradient scrims at bottom corners for labels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

        {/* Unboxed editorial corner captions */}
        <div className="pointer-events-none absolute bottom-5 left-5 sm:left-8 text-left">
          <span className="font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider text-white">
            {beforeLabel}
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-5 right-5 sm:right-8 text-right">
          <span className="font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider text-[#B5DB25]">
            {afterLabel}
          </span>
        </div>

        {/* Divider line + handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#B5DB25]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-[#101113] border border-[#B5DB25] flex items-center justify-center text-[#B5DB25]">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Accessible range control */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <label htmlFor="before-after-range" className="text-xs font-medium text-[#838B94]">
          Drag across the floor or adjust slider to compare raw concrete against finished epoxy coating
        </label>
        <input
          id="before-after-range"
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and after floor transformation slider"
          className="w-48 accent-[#B5DB25] cursor-pointer"
        />
      </div>
    </div>
  );
};
