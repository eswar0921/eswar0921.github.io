import { useState } from 'react';

interface ProjectVisualProps {
  src: string;
  alt: string;
  title: string;
  number: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export default function ProjectVisual({
  src,
  alt,
  title,
  number,
  aspectClass = 'aspect-[16/10]',
  className = '',
  priority = false
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#101113] border border-white/10 ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-end p-8 bg-gradient-to-br from-[#151618] via-[#101113] to-[#08090A]">
          <span className="font-mono text-xs text-[#74777C] tabular-nums mb-2">
            {number}
          </span>
          <span className="text-2xl font-medium tracking-tight text-[#F3F3F1]">
            {title}
          </span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A]/45 via-transparent to-transparent"
      />
    </div>
  );
}
