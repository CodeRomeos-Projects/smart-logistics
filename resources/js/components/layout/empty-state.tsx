import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
    icon: LucideIcon;
    title: string;
    description?: string;
    className?: string;
    children?: React.ReactNode;
};

export default function EmptyState({ icon: Icon, title, description, className, children }: Props) {
    return (
        <div
            className={cn(
                'border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center',
                className
            )}
        >
            <Icon className="mx-auto mb-4 h-12 w-12 text-muted-foreground" aria-hidden />
            <p className="font-medium text-foreground">{title}</p>
            {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
            {children && <div className="mt-4">{children}</div>}
        </div>
    );
}
