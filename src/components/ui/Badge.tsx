import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'orange' | 'gray';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        {
          'bg-orange-100 text-orange-600': variant === 'default' || variant === 'orange',
          'bg-gray-100 text-gray-600': variant === 'gray',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
