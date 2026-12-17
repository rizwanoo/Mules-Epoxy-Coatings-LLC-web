import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  label?: string;
  isConceptual?: boolean;
  priority?: boolean;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  label,
  isConceptual = false,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#191C1F] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover block ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#101113] via-[#191C1F] to-[#23282D] text-[#D1D6DA]">
          <Layers className="w-8 h-8 text-[#B5DB25] mb-3" strokeWidth={1.75} />
          <p className="font-display font-bold text-base uppercase tracking-wider text-white">
            Mules Epoxy Coatings LLC
          </p>
          <p className="text-xs text-[#838B94] mt-1 max-w-xs">{alt}</p>
        </div>
      )}

      {(label || isConceptual) && (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs tracking-wide text-[#838B94]">
          {label && <span className="font-medium">{label}</span>}
          {isConceptual && (
            <span className="font-medium text-[#838B94]">
              Conceptual Architectural Visualization
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
