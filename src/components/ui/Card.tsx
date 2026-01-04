import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'div' | 'button';
}

export function Card({ children, className, onClick, as = 'div' }: CardProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        'bg-white rounded-xl',
        onClick && 'cursor-pointer hover:bg-gray-50 transition-colors',
        className
      )}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}

interface CardImageProps {
  src?: string;
  emoji?: string;
  alt?: string;
  aspectRatio?: 'square' | 'video';
  badge?: string;
  className?: string;
}

export function CardImage({
  emoji,
  aspectRatio = 'square',
  badge,
  className,
}: CardImageProps) {
  return (
    <div
      className={cn(
        'bg-gray-100 rounded-lg flex items-center justify-center text-4xl relative',
        {
          'aspect-square': aspectRatio === 'square',
          'aspect-video': aspectRatio === 'video',
        },
        className
      )}
    >
      {emoji}
      {badge && (
        <span className="absolute top-2 left-2 px-2 py-0.5 bg-orange-500 text-white text-xs rounded">
          {badge}
        </span>
      )}
    </div>
  );
}
