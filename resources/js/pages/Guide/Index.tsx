import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Ship, Briefcase, FileText, IndianRupee, Users, ArrowRight, ShieldCheck } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Platform Guide',
        href: '/guide',
    },
];

export default function GuideIndex({ name }: { name: string }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Platform Guide" />
            
            <div className="mx-auto w-full max-w-5xl space-y-8 p-4 py-8 md:p-8">
                {/* Header Section */}
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                        How It Works
                    </h1>
                    <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
                        A layman's guide to understanding the { name }. 
                        Learn how deals, vessels, documents, and payments connect together.
                    </p>
                </div>

                {/* The Big Picture */}
                <Card className="border-primary/20 bg-primary/5 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                            The Big Picture
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-base leading-relaxed">
                        This platform is a digital hub for managing large-scale cargo shipments. 
                        Instead of using messy spreadsheets and endless WhatsApp messages, this system tracks everything from the moment a ship (Vessel) arrives at the port, to the moment the cargo is sold (Deal), dispatched (Gate Pass), and paid for (Payments).
                        <br /><br />
                        Different companies have different roles—some are <strong>Traders</strong> who broker the deals, some are <strong>GPGOs</strong> (Gate Pass Generation Officers) who physically dispatch the cargo, and some are <strong>End Users</strong> who buy the goods.
                    </CardContent>
                </Card>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Core Modules */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold tracking-tight">Core Modules</h2>
                        
                        <Accordion type="single" collapsible className="w-full" defaultValue="item-deals">
                            <AccordionItem value="item-deals" className="bg-card px-4 border rounded-lg mb-4 shadow-sm">
                                <AccordionTrigger className="hover:no-underline">
                                    <div className="flex items-center gap-3 text-lg font-semibold">
                                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-md">
                                            <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        Deals
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                                    A <strong>Deal</strong> is the heart of the platform. It represents an agreement to buy/sell cargo from a specific vessel. 
                                    <ul className="list-disc pl-6 mt-2 space-y-1">
                                        <li><strong>Creator:</strong> Usually a Trader who sets up the deal.</li>
                                        <li><strong>Seller & Buyer:</strong> The companies exchanging the goods.</li>
                                    </ul>
                                    <em>Note: Only the Creator can confirm the deal, and only the Seller can mark it as paid.</em>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-vessels" className="bg-card px-4 border rounded-lg mb-4 shadow-sm">
                                <AccordionTrigger className="hover:no-underline">
                                    <div className="flex items-center gap-3 text-lg font-semibold">
                                        <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-md">
                                            <Ship className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                        </div>
                                        Vessels & Stock
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                                    <strong>Vessels</strong> are the ships bringing the cargo. The <strong>Stock</strong> module tracks how much cargo is available on each vessel. 
                                    When cargo is physically lifted and a "Gate Pass" is generated, the available stock automatically decreases so you never oversell.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-payments" className="bg-card px-4 border rounded-lg mb-4 shadow-sm">
                                <AccordionTrigger className="hover:no-underline">
                                    <div className="flex items-center gap-3 text-lg font-semibold">
                                        <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-md">
                                            <IndianRupee className="h-5 w-5 text-green-600 dark:text-green-400" />
                                        </div>
                                        Payments
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                                    This tracks the financial status of a deal. To ensure security, <strong>only the Seller</strong> has the permission to update the payment status (e.g., changing it from Pending to Cleared or Partial). This prevents buyers or brokers from falsely claiming a bill is paid.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-docs" className="bg-card px-4 border rounded-lg mb-4 shadow-sm">
                                <AccordionTrigger className="hover:no-underline">
                                    <div className="flex items-center gap-3 text-lg font-semibold">
                                        <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-md">
                                            <FileText className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                        </div>
                                        Documents
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                                    Crucial paperwork is attached directly to deals and vessels to keep everything organized.
                                    <ul className="list-disc pl-6 mt-2 space-y-1">
                                        <li><strong>Gate Pass:</strong> Proof that cargo left the port.</li>
                                        <li><strong>Sale Bill:</strong> Invoice given to the buyer.</li>
                                        <li><strong>Purchase Bill:</strong> Invoice received from the seller.</li>
                                        <li><strong>LPR:</strong> Loading Port Report, attached to the vessel.</li>
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>

                    {/* Step by Step Flow */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold tracking-tight">The Standard Workflow</h2>
                        
                        <div className="space-y-4">
                            <Card className="shadow-sm border-l-4 border-l-teal-500">
                                <CardContent className="p-4 flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700 font-bold">1</div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Vessel Arrival</h3>
                                        <p className="text-muted-foreground text-sm mt-1">A ship arrives. The Admin logs the vessel details and the total cargo stock into the system.</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex justify-center text-muted-foreground"><ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" /></div>

                            <Card className="shadow-sm border-l-4 border-l-blue-500">
                                <CardContent className="p-4 flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">2</div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Striking a Deal</h3>
                                        <p className="text-muted-foreground text-sm mt-1">A Trader connects a Buyer and a Seller, creating a Deal for a specific amount of cargo from that vessel.</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex justify-center text-muted-foreground"><ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" /></div>

                            <Card className="shadow-sm border-l-4 border-l-orange-500">
                                <CardContent className="p-4 flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700 font-bold">3</div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Dispatch & Documentation</h3>
                                        <p className="text-muted-foreground text-sm mt-1">The cargo is loaded onto trucks. A GPGO uploads the Gate Pass. The Trader uploads the Sale/Purchase bills to the deal.</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex justify-center text-muted-foreground"><ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" /></div>

                            <Card className="shadow-sm border-l-4 border-l-green-500">
                                <CardContent className="p-4 flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700 font-bold">4</div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Payment Clearance</h3>
                                        <p className="text-muted-foreground text-sm mt-1">The Buyer pays the Seller. The Seller logs into the platform, opens the deal, and changes the Payment Status to "Cleared". The workflow is complete!</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
