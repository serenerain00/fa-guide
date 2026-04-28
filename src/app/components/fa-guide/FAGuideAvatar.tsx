import { FALogoSparkle } from './FALogoSparkle';
import { cn } from '../ui/utils';

interface FAGuideAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * FA Guide's brand mark — the FA logo sparkle on a white disc with a subtle
 * border (matches the brand: white circle, green gradient sparkle).
 */
export function FAGuideAvatar({ size = 'md', className }: FAGuideAvatarProps) {
  const dimension = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const icon = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-card border border-border-subtle shrink-0',
        dimension,
        className,
      )}
      aria-hidden
    >
      <FALogoSparkle className={icon} />
    </span>
  );
}
