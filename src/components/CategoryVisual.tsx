import { Leaf } from 'lucide-react';
import { useState } from 'react';

interface CategoryVisualProps {
  title: string;
  image?: string;
}

export function CategoryVisual({ title, image }: CategoryVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F9F4]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#F5F9F4] to-[#e4efe1] flex flex-col items-center justify-center p-6 text-center">
      <Leaf className="h-10 w-10 text-[#1B5E20]/70" aria-hidden="true" />
      <span className="mt-2 text-xs font-medium text-[#123524]/70">{title}</span>
    </div>
  );
}
