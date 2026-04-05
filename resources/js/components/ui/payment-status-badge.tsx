import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type PaymentStatus = 'pending' | 'cleared' | 'credit' | 'partial';

const styles: Record<PaymentStatus, string> = {
    pending: 'bg-yellow-500/10 text-yellow-800 dark:text-yellow-300',
    cleared: 'bg-green-500/10 text-green-800 dark:text-green-300',
    credit: 'bg-blue-500/10 text-blue-800 dark:text-blue-300',
    partial: 'bg-orange-500/10 text-orange-800 dark:text-orange-300',
};

type Props = {
    status: PaymentStatus;
    className?: string;
};

export function PaymentStatusBadge({ status, className }: Props) {
    return (
        <Badge variant="outline" className={cn(styles[status], className)}>
            {status}
        </Badge>
    );
}
