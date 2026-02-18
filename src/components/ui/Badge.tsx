import { cn } from '../../lib/utils';

interface BadgeProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

export default function Badge({
                                  children,
                                  className,
                                  variant = 'default',
                              }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
                {
                    'bg-primary text-primary-foreground': variant === 'default',
                    'bg-secondary text-secondary-foreground': variant === 'secondary',
                    'bg-destructive text-destructive-foreground':
                        variant === 'destructive',
                    'border border-input': variant === 'outline',
                },
                className
            )}
        >
      {children}
    </span>
    );
}