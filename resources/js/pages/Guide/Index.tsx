import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
    Ship, Briefcase, FileText, IndianRupee, ArrowRight, ShieldCheck, 
    Truck, Anchor, FileCheck, Banknote, ReceiptText
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Platform Guide',
        href: '/guide',
    },
];

export default function GuideIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Platform Guide" />
            
            <div className="mx-auto w-full max-w-6xl space-y-12 p-4 py-8 md:p-8">
                {/* Header Section */}
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                        Platform Mastery Guide
                    </h1>
                    <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
                        A deep dive into every module, field, and workflow in the Smart Logistics platform. 
                    </p>
                </div>

                {/* High-Level Workflow Diagram */}
                <Card className="border-primary/20 bg-primary/5 shadow-sm overflow-hidden">
                    <CardHeader>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                            High-Level Workflow
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/4">
                                <div className="p-4 bg-teal-100 dark:bg-teal-900/40 rounded-full"><Ship className="h-8 w-8 text-teal-600 dark:text-teal-400" /></div>
                                <span className="font-semibold">1. Vessel Arrival</span>
                                <span className="text-xs text-muted-foreground">Ship docks & stock is logged</span>
                            </div>
                            <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/4">
                                <div className="p-4 bg-blue-100 dark:bg-blue-900/40 rounded-full"><Briefcase className="h-8 w-8 text-blue-600 dark:text-blue-400" /></div>
                                <span className="font-semibold">2. Deal Creation</span>
                                <span className="text-xs text-muted-foreground">Trader links Buyer & Seller</span>
                            </div>
                            <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/4">
                                <div className="p-4 bg-orange-100 dark:bg-orange-900/40 rounded-full"><Truck className="h-8 w-8 text-orange-600 dark:text-orange-400" /></div>
                                <span className="font-semibold">3. Dispatch & Docs</span>
                                <span className="text-xs text-muted-foreground">Gate Pass & Bills uploaded</span>
                            </div>
                            <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/4">
                                <div className="p-4 bg-green-100 dark:bg-green-900/40 rounded-full"><IndianRupee className="h-8 w-8 text-green-600 dark:text-green-400" /></div>
                                <span className="font-semibold">4. Payment</span>
                                <span className="text-xs text-muted-foreground">Seller clears the invoice</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Separator />

                {/* Deep Dive Tabs */}
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold tracking-tight">Module Deep Dive</h2>
                    
                    <Tabs defaultValue="deals" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:h-14">
                            <TabsTrigger value="deals" className="text-base gap-2"><Briefcase className="h-4 w-4" /> Deals</TabsTrigger>
                            <TabsTrigger value="vessels" className="text-base gap-2"><Ship className="h-4 w-4" /> Vessels & Stock</TabsTrigger>
                            <TabsTrigger value="payments" className="text-base gap-2"><IndianRupee className="h-4 w-4" /> Payments</TabsTrigger>
                            <TabsTrigger value="documents" className="text-base gap-2"><FileText className="h-4 w-4" /> Documents</TabsTrigger>
                        </TabsList>
                        
                        {/* DEALS TAB */}
                        <TabsContent value="deals" className="mt-6 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-2xl">Deals Module</CardTitle>
                                    <CardDescription>The core agreement bridging cargo from a vessel to a buyer.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-8">
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            A Trader identifies available stock on a Vessel. They create a Deal, assigning a Seller (who holds the goods) and a Buyer (who wants the goods). The deal tracks the physical truck transporting the goods and maintains a chain of visibility so all involved parties can track it.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><FileCheck className="h-5 w-5 text-muted-foreground" /> Key Fields & Purpose</h3>
                                        <ul className="grid gap-6 md:grid-cols-2">
                                            <li className="flex gap-4 items-start p-4 bg-muted/30 rounded-lg">
                                                <Badge variant="default" className="mt-1 shrink-0">Vessel</Badge>
                                                <div>
                                                    <p className="font-medium">The source of the cargo.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">Ensures the deal is tied to physical, tracked inventory. Deducts stock when dispatched.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4 items-start p-4 bg-muted/30 rounded-lg">
                                                <Badge variant="default" className="mt-1 shrink-0">Truck Number</Badge>
                                                <div>
                                                    <p className="font-medium">The physical vehicle ID.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">Used by Gate Pass Generation Officers (GPGO) to verify which vehicle is loading the cargo.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4 items-start p-4 bg-muted/30 rounded-lg">
                                                <Badge variant="default" className="mt-1 shrink-0">Seller / Buyer</Badge>
                                                <div>
                                                    <p className="font-medium">The trading parties.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">Determines permissions. The Seller gets the right to update Payment Status. The Buyer gets visibility of the deal.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4 items-start p-4 bg-muted/30 rounded-lg">
                                                <Badge variant="default" className="mt-1 shrink-0">Confirmation Status</Badge>
                                                <div>
                                                    <p className="font-medium">State of the agreement.</p>
                                                    <p className="text-sm text-muted-foreground mt-1"><strong>Pending:</strong> Draft state. <strong>Confirmed:</strong> Locked in. <strong>Hold:</strong> Suspended due to disputes.</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* VESSELS TAB */}
                        <TabsContent value="vessels" className="mt-6 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-2xl">Vessels & Stock Module</CardTitle>
                                    <CardDescription>Managing the influx and outflow of physical inventory.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-8">
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            When a ship docks, an Admin creates a Vessel record with its total cargo weight. As Deals are made and Gate Passes are uploaded (proving cargo left the port), the system automatically deducts the weight from the Vessel's available stock.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><FileCheck className="h-5 w-5 text-muted-foreground" /> Key Fields & Purpose</h3>
                                        <ul className="grid gap-6 md:grid-cols-2">
                                            <li className="flex gap-4 items-start p-4 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                                                <Badge variant="outline" className="mt-1 bg-teal-100 text-teal-800 border-teal-300 shrink-0 dark:bg-teal-900 dark:text-teal-100">Vessel Name</Badge>
                                                <div>
                                                    <p className="font-medium">The identity of the ship.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">Used globally to filter deals and identify the origin of the goods.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4 items-start p-4 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                                                <Badge variant="outline" className="mt-1 bg-teal-100 text-teal-800 border-teal-300 shrink-0 dark:bg-teal-900 dark:text-teal-100">Arrival Date</Badge>
                                                <div>
                                                    <p className="font-medium">Date of docking.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">Tracks the chronological order of cargo availability and port fees.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4 items-start p-4 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                                                <Badge variant="outline" className="mt-1 bg-teal-100 text-teal-800 border-teal-300 shrink-0 dark:bg-teal-900 dark:text-teal-100">Total Capacity</Badge>
                                                <div>
                                                    <p className="font-medium">Initial metric tons of cargo.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">The maximum amount of cargo that can be sold from this ship.</p>
                                                </div>
                                            </li>
                                            <li className="flex gap-4 items-start p-4 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                                                <Badge variant="outline" className="mt-1 bg-teal-100 text-teal-800 border-teal-300 shrink-0 dark:bg-teal-900 dark:text-teal-100">Available Stock</Badge>
                                                <div>
                                                    <p className="font-medium">Current remaining cargo.</p>
                                                    <p className="text-sm text-muted-foreground mt-1">Calculated dynamically based on Gate Passes. Prevents Traders from selling cargo that no longer exists.</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* PAYMENTS TAB */}
                        <TabsContent value="payments" className="mt-6 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-2xl">Payments Module</CardTitle>
                                    <CardDescription>Financial tracking and security.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-8">
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Payment tracking is strictly controlled. <strong>Only the Seller assigned to a deal can update its payment status.</strong> Once the Buyer transfers funds, the Seller verifies the bank receipt and updates the system. This provides an undisputable source of truth for the entire chain.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><FileCheck className="h-5 w-5 text-muted-foreground" /> Key Fields & Purpose</h3>
                                        <ul className="grid gap-6 md:grid-cols-2">
                                            <li className="flex gap-4 items-start p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                                                <Badge variant="outline" className="mt-1 bg-green-100 text-green-800 border-green-300 shrink-0 dark:bg-green-900 dark:text-green-100">Payment Status</Badge>
                                                <div>
                                                    <p className="font-medium">The overarching financial state.</p>
                                                    <div className="text-sm text-muted-foreground mt-2 space-y-2">
                                                        <p className="flex items-center gap-2"><Badge variant="secondary" className="w-16 justify-center">Pending</Badge> No money received yet.</p>
                                                        <p className="flex items-center gap-2"><Badge variant="secondary" className="w-16 justify-center">Credit</Badge> Goods delivered, payment promised by Due Date.</p>
                                                        <p className="flex items-center gap-2"><Badge variant="secondary" className="w-16 justify-center">Partial</Badge> Some money received, remaining balance tracked.</p>
                                                        <p className="flex items-center gap-2"><Badge variant="secondary" className="w-16 justify-center">Cleared</Badge> Fully paid. Deal is financially closed.</p>
                                                    </div>
                                                </div>
                                            </li>
                                            <div className="space-y-6">
                                                <li className="flex gap-4 items-start p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                                                    <Badge variant="outline" className="mt-1 bg-green-100 text-green-800 border-green-300 shrink-0 dark:bg-green-900 dark:text-green-100">Amount (₹)</Badge>
                                                    <div>
                                                        <p className="font-medium">The transaction value.</p>
                                                        <p className="text-sm text-muted-foreground mt-1">How much money was actually received in the current update.</p>
                                                    </div>
                                                </li>
                                                <li className="flex gap-4 items-start p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                                                    <Badge variant="outline" className="mt-1 bg-green-100 text-green-800 border-green-300 shrink-0 dark:bg-green-900 dark:text-green-100">Due Date</Badge>
                                                    <div>
                                                        <p className="font-medium">Deadline for Credit/Partial payments.</p>
                                                        <p className="text-sm text-muted-foreground mt-1">Creates a timeline so the system knows when to flag overdue invoices.</p>
                                                    </div>
                                                </li>
                                            </div>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* DOCUMENTS TAB */}
                        <TabsContent value="documents" className="mt-6 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-2xl">Documents Module</CardTitle>
                                    <CardDescription>The digital paper trail for compliance and verification.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-8">
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Instead of couriering physical papers, all operational documents are uploaded directly to the Deal. Once uploaded, they are instantly visible to the Buyer, Seller, and Trader, ensuring zero communication delays.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><FileCheck className="h-5 w-5 text-muted-foreground" /> Key Document Types</h3>
                                        <ul className="grid gap-6 md:grid-cols-3">
                                            <li className="flex flex-col gap-3 p-5 bg-orange-50 dark:bg-orange-950/20 rounded-xl border border-orange-100 dark:border-orange-900/50 items-center text-center">
                                                <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full text-orange-700 dark:text-orange-300"><Truck className="h-6 w-6" /></div>
                                                <p className="font-bold text-lg">Gate Pass</p>
                                                <p className="text-sm text-muted-foreground">Uploaded by the GPGO at the port. It proves the truck (matching the Deal's Truck Number) has been loaded with cargo and has exited the facility.</p>
                                            </li>
                                            <li className="flex flex-col gap-3 p-5 bg-orange-50 dark:bg-orange-950/20 rounded-xl border border-orange-100 dark:border-orange-900/50 items-center text-center">
                                                <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full text-orange-700 dark:text-orange-300"><Banknote className="h-6 w-6" /></div>
                                                <p className="font-bold text-lg">Sale & Purchase Bills</p>
                                                <p className="text-sm text-muted-foreground">The official tax invoices. The Sale Bill is what the Seller demands from the Buyer. The Purchase Bill is for the Buyer's accounting.</p>
                                            </li>
                                            <li className="flex flex-col gap-3 p-5 bg-orange-50 dark:bg-orange-950/20 rounded-xl border border-orange-100 dark:border-orange-900/50 items-center text-center">
                                                <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full text-orange-700 dark:text-orange-300"><ReceiptText className="h-6 w-6" /></div>
                                                <p className="font-bold text-lg">LPR</p>
                                                <p className="text-sm text-muted-foreground">Loading Port Report. Attached to the vessel, detailing the quality, quantity, and customs clearance of the entire ship's cargo.</p>
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}
