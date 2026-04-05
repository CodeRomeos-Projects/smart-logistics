type Props = {
    title: string;
    description?: string;
    actions?: React.ReactNode;
};

export default function PageHeader({ title, description, actions }: Props) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-1">
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                {description && <p className="text-muted-foreground">{description}</p>}
            </div>
            {actions && <div className="shrink-0">{actions}</div>}
        </div>
    );
}
