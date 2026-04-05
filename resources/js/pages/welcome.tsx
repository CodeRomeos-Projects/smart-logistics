import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowRight,
    BarChart3,
    LayoutDashboard,
    MessageSquare,
    Network,
    Package,
    Ship,
    Truck,
    Wallet,
} from 'lucide-react';

const features = [
    {
        icon: Network,
        title: 'Industry network',
        description:
            'LinkedIn-style feed to share updates, follow peers, and grow visibility across the logistics ecosystem.',
        href: '/dashboard',
        cta: 'Open feed',
        badge: 'Social',
    },
    {
        icon: Truck,
        title: 'Deals & chain',
        description:
            'Create and track deals with vessel context, documents, and a clear multi-party chain view.',
        href: '/deals',
        cta: 'View deals',
        badge: 'Trading',
    },
    {
        icon: MessageSquare,
        title: 'Chat',
        description:
            'Personal, group, and broadcast messaging with pins, reminders, and search — built for operations.',
        href: '/chat',
        cta: 'Messages',
        badge: 'Realtime',
    },
    {
        icon: Wallet,
        title: 'Payments & ledger',
        description:
            'Statuses from pending to cleared, plus transaction lines so finance stays audit-friendly.',
        href: '/payments',
        cta: 'Payments',
        badge: 'Finance',
    },
    {
        icon: Ship,
        title: 'Stock & lifting',
        description:
            'Vessel-wise stock, purchase/sale views, and lifting records tied to your business.',
        href: '/stock',
        cta: 'Stock',
        badge: 'Inventory',
    },
    {
        icon: BarChart3,
        title: 'Analytics',
        description:
            'Dashboard metrics with reports persisted for speed — refresh on a schedule, always ready.',
        href: '/dashboard/analytics',
        cta: 'Analytics',
        badge: 'Insights',
    },
];

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Smart Logistics">
                <meta
                    name="description"
                    content="Operate deals, stock, payments, and team collaboration in one place — with a professional network built in."
                />
            </Head>
            <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.18),transparent)]" />
                <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-muted/80 blur-3xl" />

                <header className="relative z-10 border-b border-border/60 bg-background/80 backdrop-blur-md">
                    <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                                <Package className="h-5 w-5" />
                            </div>
                            <span className="text-lg font-semibold tracking-tight">Smart Logistics</span>
                        </div>
                        <nav className="flex items-center gap-2">
                            {auth.user ? (
                                <Button asChild>
                                    <Link href={route('dashboard.index')}>
                                        <LayoutDashboard className="mr-2 h-4 w-4" />
                                        Dashboard
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    <Button variant="ghost" asChild>
                                        <Link href={route('login')}>Log in</Link>
                                    </Button>
                                    <Button asChild>
                                        <Link href={route('register')}>Get started</Link>
                                    </Button>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main className="relative z-10">
                    {/* Hero */}
                    <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 md:px-6 md:pb-24 md:pt-16">
                        <div className="mx-auto max-w-3xl text-center">
                            <Badge variant="secondary" className="mb-4">
                                Deals · Stock · Payments · Network
                            </Badge>
                            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                                Run logistics operations with a{' '}
                                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                                    connected workspace
                                </span>
                            </h1>
                            <p className="mt-5 text-pretty text-lg text-muted-foreground md:text-xl">
                                One platform for your team: social-style discovery, structured deals,
                                chat, payments with ledger lines, vessel stock, and analytics backed by
                                stored reports.
                            </p>
                            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                                {auth.user ? (
                                    <Button size="lg" className="min-w-[200px] shadow-lg" asChild>
                                        <Link href={route('dashboard.index')}>
                                            Go to dashboard
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button size="lg" className="min-w-[200px] shadow-lg" asChild>
                                            <Link href={route('register')}>
                                                Create account
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button size="lg" variant="outline" className="min-w-[200px]" asChild>
                                            <Link href={route('login')}>Sign in</Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Feature grid */}
                    <section className="border-y border-border/60 bg-muted/30 py-16 md:py-20">
                        <div className="mx-auto max-w-6xl px-4 md:px-6">
                            <div className="mb-10 text-center md:mb-14">
                                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                                    Everything in one place
                                </h2>
                                <p className="mt-3 text-muted-foreground md:text-lg">
                                    Mobile-first UI, dark mode, and reusable components — built for daily use.
                                </p>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {features.map((f) => {
                                    const Icon = f.icon;
                                    return (
                                        <Card
                                            key={f.title}
                                            className="group border-border/80 bg-card/90 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
                                        >
                                            <CardHeader className="space-y-3">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                                                        <Icon className="h-5 w-5" />
                                                    </div>
                                                    <Badge variant="outline" className="text-[10px] uppercase">
                                                        {f.badge}
                                                    </Badge>
                                                </div>
                                                <CardTitle className="text-xl leading-tight">{f.title}</CardTitle>
                                                <CardDescription className="text-base leading-relaxed">
                                                    {f.description}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <Button variant="ghost" className="w-full justify-between px-0" asChild>
                                                    <Link href={f.href}>
                                                        {f.cta}
                                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                                    </Link>
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Bottom CTA */}
                    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
                        <div className="rounded-2xl border bg-gradient-to-br from-primary/15 via-background to-muted/50 p-8 text-center shadow-sm md:p-12">
                            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                                Ready to streamline your operations?
                            </h3>
                            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
                                Join teams using Smart Logistics for clearer deals, faster communication, and
                                data you can trust.
                            </p>
                            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                                {auth.user ? (
                                    <Button size="lg" asChild>
                                        <Link href={route('dashboard.index')}>Open app</Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button size="lg" asChild>
                                            <Link href={route('register')}>Get started free</Link>
                                        </Button>
                                        <Button size="lg" variant="outline" asChild>
                                            <Link href={route('login')}>I already have an account</Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    </section>

                    <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
                        <p>Smart Logistics — built for teams that move cargo and close deals.</p>
                    </footer>
                </main>
            </div>
        </>
    );
}
