import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
    Ship, Briefcase, FileText, IndianRupee, ArrowRight, ShieldCheck, 
    Truck, Anchor, FileCheck, Banknote, ReceiptText, 
    BookOpen, BarChart3, MessageSquare, Globe, ListOrdered, Scale, Pin, BellRing, Share2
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
            
            <div className="mx-auto w-full max-w-7xl space-y-12 p-4 py-8 md:p-8">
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
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/5">
                                <div className="p-4 bg-teal-100 dark:bg-teal-900/40 rounded-full"><Ship className="h-8 w-8 text-teal-600 dark:text-teal-400" /></div>
                                <span className="font-semibold">1. Vessel & Stock</span>
                                <span className="text-xs text-muted-foreground">Ship docks & capacity logged</span>
                            </div>
                            <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/5">
                                <div className="p-4 bg-blue-100 dark:bg-blue-900/40 rounded-full"><Briefcase className="h-8 w-8 text-blue-600 dark:text-blue-400" /></div>
                                <span className="font-semibold">2. Deal Creation</span>
                                <span className="text-xs text-muted-foreground">Trader links Buyer & Seller</span>
                            </div>
                            <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/5">
                                <div className="p-4 bg-orange-100 dark:bg-orange-900/40 rounded-full"><Truck className="h-8 w-8 text-orange-600 dark:text-orange-400" /></div>
                                <span className="font-semibold">3. Lifting & Docs</span>
                                <span className="text-xs text-muted-foreground">Gate Pass cuts Stock, lifting happens</span>
                            </div>
                            <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
                            <div className="flex flex-col items-center text-center space-y-2 w-full md:w-1/5">
                                <div className="p-4 bg-green-100 dark:bg-green-900/40 rounded-full"><BookOpen className="h-8 w-8 text-green-600 dark:text-green-400" /></div>
                                <span className="font-semibold">4. Payment & Ledger</span>
                                <span className="text-xs text-muted-foreground">Transactions tracked in Ledger</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Separator />

                {/* Main Content Tabs */}
                <Tabs defaultValue="action-guide" className="w-full">
                    <TabsList className="grid w-full grid-cols-1 md:grid-cols-2 h-auto md:h-14 mb-8 gap-2 md:gap-0">
                        <TabsTrigger value="action-guide" className="text-base gap-2 py-3"><ListOrdered className="h-5 w-5" /> Step-by-Step Action Guide</TabsTrigger>
                        <TabsTrigger value="deep-dive" className="text-base gap-2 py-3"><BookOpen className="h-5 w-5" /> Module Deep Dive Reference</TabsTrigger>
                    </TabsList>

                    {/* ACTION GUIDE TAB */}
                    <TabsContent value="action-guide" className="space-y-6 mt-6 focus-visible:outline-none">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tight">Step-by-Step Action Guide</h2>
                            <p className="text-muted-foreground text-lg">Follow these chronological steps to complete a full transaction lifecycle.</p>
                        </div>
                        
                        <div className="relative border-l-2 border-primary/30 ml-4 md:ml-8 space-y-10 pb-4 mt-8">
                            {/* Step 1 */}
                            <div className="relative pl-8 md:pl-12">
                                <div className="absolute -left-[17px] top-0 bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md ring-4 ring-background">1</div>
                                <Card className="border-l-4 border-l-teal-500">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-xl">Register the Vessel (Stock Setup)</CardTitle>
                                        <CardDescription>Log the incoming cargo into the system so it can be sold.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="bg-muted/40 p-4 rounded-lg space-y-3">
                                            <div className="flex items-center gap-2 font-semibold"><ArrowRight className="h-4 w-4" /> Go to the <Badge variant="secondary">Stock</Badge> module and click "Add Vessel".</div>
                                            <Separator />
                                            <div className="grid md:grid-cols-3 gap-4 text-sm pt-2">
                                                <div><span className="font-semibold">Vessel Name:</span> The ship's ID (e.g., MV Ocean Carrier).</div>
                                                <div><span className="font-semibold">Total Capacity:</span> Total metric tons arriving.</div>
                                                <div><span className="font-semibold">Arrival Date:</span> When the ship docked.</div>
                                            </div>
                                            <div className="text-sm mt-4 p-3 bg-teal-50 dark:bg-teal-950/20 text-teal-800 dark:text-teal-200 rounded">
                                                <strong>Result:</strong> The platform now has available stock ready to be distributed.
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Step 2 */}
                            <div className="relative pl-8 md:pl-12">
                                <div className="absolute -left-[17px] top-0 bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md ring-4 ring-background">2</div>
                                <Card className="border-l-4 border-l-blue-500">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-xl">Create a Deal (Trading)</CardTitle>
                                        <CardDescription>Assign specific cargo to a buyer and seller.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="bg-muted/40 p-4 rounded-lg space-y-3">
                                            <div className="flex items-center gap-2 font-semibold"><ArrowRight className="h-4 w-4" /> Go to the <Badge variant="secondary">Deals</Badge> module and click "Create Deal".</div>
                                            <Separator />
                                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm pt-2">
                                                <div><span className="font-semibold">Vessel:</span> Select the vessel from Step 1.</div>
                                                <div><span className="font-semibold">Seller:</span> The company providing the stock.</div>
                                                <div><span className="font-semibold">Buyer:</span> The company purchasing the stock.</div>
                                                <div><span className="font-semibold">Truck Number:</span> The vehicle ID assigned to transport it.</div>
                                            </div>
                                            <div className="text-sm mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-800 dark:text-blue-200 rounded">
                                                <strong>Result:</strong> A draft Deal is created. The Trader must review it and change the <em>Confirmation Status</em> to <strong>Confirmed</strong> to lock it in.
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Step 3 */}
                            <div className="relative pl-8 md:pl-12">
                                <div className="absolute -left-[17px] top-0 bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md ring-4 ring-background">3</div>
                                <Card className="border-l-4 border-l-orange-500">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-xl">Generate Gate Pass (Dispatch & Lifting)</CardTitle>
                                        <CardDescription>Prove the cargo has left the port to automatically deduct stock.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="bg-muted/40 p-4 rounded-lg space-y-3">
                                            <div className="flex items-center gap-2 font-semibold"><ArrowRight className="h-4 w-4" /> Open the specific <Badge variant="secondary">Deal</Badge> and find the "Gate Pass" uploader.</div>
                                            <Separator />
                                            <div className="grid gap-4 text-sm pt-2">
                                                <div><span className="font-semibold">Upload Document:</span> Select the scanned PDF or image of the physical gate pass given to the truck driver.</div>
                                            </div>
                                            <div className="text-sm mt-4 p-3 bg-orange-50 dark:bg-orange-950/20 text-orange-800 dark:text-orange-200 rounded">
                                                <strong>Result:</strong> Once uploaded, the system generates a <strong>Lifting</strong> record and automatically deducts that cargo's weight from the Vessel's <em>Available Stock</em>.
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Step 4 */}
                            <div className="relative pl-8 md:pl-12">
                                <div className="absolute -left-[17px] top-0 bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md ring-4 ring-background">4</div>
                                <Card className="border-l-4 border-l-indigo-500">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-xl">Upload Tax Bills (Accounting)</CardTitle>
                                        <CardDescription>Attach official invoices to the deal for compliance.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="bg-muted/40 p-4 rounded-lg space-y-3">
                                            <div className="flex items-center gap-2 font-semibold"><ArrowRight className="h-4 w-4" /> On the <Badge variant="secondary">Deal Details</Badge> page, locate the Sale & Purchase Bill uploaders.</div>
                                            <Separator />
                                            <div className="grid md:grid-cols-2 gap-4 text-sm pt-2">
                                                <div><span className="font-semibold">Sale Bill:</span> Uploaded by the Seller (Invoice given to the Buyer).</div>
                                                <div><span className="font-semibold">Purchase Bill:</span> Uploaded by the Buyer (For internal accounting).</div>
                                            </div>
                                            <div className="text-sm mt-4 p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-800 dark:text-indigo-200 rounded">
                                                <strong>Result:</strong> Both parties have the necessary legal paperwork to initiate the financial transfer.
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Step 5 */}
                            <div className="relative pl-8 md:pl-12">
                                <div className="absolute -left-[17px] top-0 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md ring-4 ring-background">5</div>
                                <Card className="border-l-4 border-l-green-500">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-xl">Update Payment Ledger (Clearance)</CardTitle>
                                        <CardDescription>Log the receipt of funds to finalize the transaction.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="bg-muted/40 p-4 rounded-lg space-y-3">
                                            <div className="flex items-center gap-2 font-semibold"><ArrowRight className="h-4 w-4" /> On the <Badge variant="secondary">Deal Details</Badge> page, the <strong>Seller</strong> scrolls to the "Payment Status" section.</div>
                                            <Separator />
                                            <div className="grid md:grid-cols-3 gap-4 text-sm pt-2">
                                                <div><span className="font-semibold">Status:</span> Change from Pending to <strong>Partial</strong> or <strong>Cleared</strong>.</div>
                                                <div><span className="font-semibold">Amount (₹):</span> Enter the exact money received in the bank.</div>
                                                <div><span className="font-semibold">Due Date:</span> If Partial/Credit, set the deadline for the remainder.</div>
                                            </div>
                                            <div className="text-sm mt-4 p-3 bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-200 rounded">
                                                <strong>Result:</strong> The payment is permanently logged in the <strong>Ledger</strong>. If marked "Cleared", the deal is fully finalized and financially closed!
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </TabsContent>

                    {/* DEEP DIVE TAB */}
                    <TabsContent value="deep-dive" className="space-y-6 mt-6 focus-visible:outline-none">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tight">Module Deep Dive Reference</h2>
                            <p className="text-muted-foreground text-lg">Use these tabs for a comprehensive glossary of every field across all modules.</p>
                        </div>
                        
                        <Tabs defaultValue="deals" className="w-full">
                            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-7 lg:h-14 mb-16 lg:mb-4 gap-2 lg:gap-0">
                                <TabsTrigger value="deals" className="text-sm gap-2"><Briefcase className="h-4 w-4" /> Deals</TabsTrigger>
                                <TabsTrigger value="stock" className="text-sm gap-2"><Ship className="h-4 w-4" /> Stock</TabsTrigger>
                                <TabsTrigger value="lifting" className="text-sm gap-2"><Truck className="h-4 w-4" /> Lifting</TabsTrigger>
                                <TabsTrigger value="ledger" className="text-sm gap-2"><BookOpen className="h-4 w-4" /> Ledger & Pay</TabsTrigger>
                                <TabsTrigger value="documents" className="text-sm gap-2"><FileText className="h-4 w-4" /> Docs</TabsTrigger>
                                <TabsTrigger value="analytics" className="text-sm gap-2"><BarChart3 className="h-4 w-4" /> Analytics</TabsTrigger>
                                <TabsTrigger value="social" className="text-sm gap-2"><Globe className="h-4 w-4" /> Chat & Social</TabsTrigger>
                            </TabsList>
                            
                            {/* NESTED TABS FOR MODULES */}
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
                                                        <p className="text-sm text-muted-foreground mt-1">Used by GPGOs to verify which vehicle is loading the cargo.</p>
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

                            <TabsContent value="stock" className="mt-6 space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-2xl">Stock Module</CardTitle>
                                        <CardDescription>Managing the influx and available inventory of vessels.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-8">
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                When a ship docks, an Admin creates a Vessel record with its total cargo weight. This becomes the <strong>Total Capacity</strong>. As Deals are executed and cargo is "Lifted", the system automatically tracks deductions. Admins can also perform manual <strong>Stock Adjustments</strong> for shrinkage or damages.
                                            </p>
                                        </div>
                                        
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><FileCheck className="h-5 w-5 text-muted-foreground" /> Key Fields & Purpose</h3>
                                            <ul className="grid gap-6 md:grid-cols-2">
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
                                                        <p className="text-sm text-muted-foreground mt-1">Calculated dynamically based on Liftings. Prevents Traders from selling cargo that no longer exists.</p>
                                                    </div>
                                                </li>
                                                <li className="flex gap-4 items-start p-4 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                                                    <Badge variant="outline" className="mt-1 bg-teal-100 text-teal-800 border-teal-300 shrink-0 dark:bg-teal-900 dark:text-teal-100">Adjustments</Badge>
                                                    <div>
                                                        <p className="font-medium">Manual stock corrections.</p>
                                                        <p className="text-sm text-muted-foreground mt-1">Used to record spilled, damaged, or unaccounted cargo, directly modifying Available Stock.</p>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="lifting" className="mt-6 space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-2xl">Lifting Module</CardTitle>
                                        <CardDescription>Tracking the physical outflow of goods from the port.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-8">
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                <strong>"Lifting"</strong> refers to the physical act of a truck loading cargo and leaving the facility. When a Gate Pass is created or an official weight is registered, a Lifting record is generated. This ensures stock isn't just "promised" in a Deal, but officially deducted upon exit.
                                            </p>
                                            
                                            <div className="flex items-center gap-4 mt-4 bg-orange-50 dark:bg-orange-950/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/50">
                                                <FileText className="text-orange-500 h-6 w-6 shrink-0" />
                                                <ArrowRight className="text-muted-foreground h-4 w-4 shrink-0" />
                                                <Scale className="text-orange-500 h-6 w-6 shrink-0" />
                                                <ArrowRight className="text-muted-foreground h-4 w-4 shrink-0" />
                                                <Truck className="text-orange-500 h-6 w-6 shrink-0" />
                                                <p className="text-sm font-medium ml-2">Gate Pass Uploaded &rarr; Weight Registered &rarr; Stock Deducted (Lifted)</p>
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><FileCheck className="h-5 w-5 text-muted-foreground" /> Key Fields & Purpose</h3>
                                            <ul className="grid gap-6 md:grid-cols-2">
                                                <li className="flex gap-4 items-start p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                                                    <Badge variant="outline" className="mt-1 bg-orange-100 text-orange-800 border-orange-300 shrink-0 dark:bg-orange-900 dark:text-orange-100">Lifting Date</Badge>
                                                    <div>
                                                        <p className="font-medium">When the truck departed.</p>
                                                        <p className="text-sm text-muted-foreground mt-1">Crucial for resolving timelines and Demurrage (delay) disputes.</p>
                                                    </div>
                                                </li>
                                                <li className="flex gap-4 items-start p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                                                    <Badge variant="outline" className="mt-1 bg-orange-100 text-orange-800 border-orange-300 shrink-0 dark:bg-orange-900 dark:text-orange-100">Lifted Quantity</Badge>
                                                    <div>
                                                        <p className="font-medium">Exact weight transferred.</p>
                                                        <p className="text-sm text-muted-foreground mt-1">The actual metric tonnage that decreases the Vessel's Available Stock.</p>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="ledger" className="mt-6 space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-2xl">Payments & Ledger Module</CardTitle>
                                        <CardDescription>Financial state tracking and historical ledgers.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-8">
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                Payment tracking is strictly controlled. <strong>Only the Seller assigned to a deal can update its payment status.</strong> 
                                                Behind the scenes, every payment update creates a <strong>Ledger Transaction</strong>. Instead of just overwriting the status, the Ledger maintains an unalterable timeline of credits and debits, showing exactly when partial payments were made.
                                            </p>
                                        </div>
                                        
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><ListOrdered className="h-5 w-5 text-muted-foreground" /> Ledger & Payment Fields</h3>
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
                                                        <Badge variant="outline" className="mt-1 bg-green-100 text-green-800 border-green-300 shrink-0 dark:bg-green-900 dark:text-green-100">Ledger Entry (Amount)</Badge>
                                                        <div>
                                                            <p className="font-medium">A single transaction record.</p>
                                                            <p className="text-sm text-muted-foreground mt-1">Logs the exact amount paid on a specific date, creating a trail of receipts.</p>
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
                                                    <p className="text-sm text-muted-foreground">Uploaded by the GPGO at the port. It proves the truck has been loaded with cargo and has exited the facility.</p>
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

                            <TabsContent value="analytics" className="mt-6 space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-2xl">Analytics Module</CardTitle>
                                        <CardDescription>High-level insights for business intelligence and tracking.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-8">
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-3 border-b pb-2"><Anchor className="h-5 w-5 text-muted-foreground" /> Module Flow</h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                The Analytics page continuously aggregates data from Deals, Payments, and Stock modules. It presents this data visually to help business owners identify trends, spot payment bottlenecks, and audit financial health.
                                            </p>
                                        </div>
                                        
                                        <div>
                                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-4 border-b pb-2"><BarChart3 className="h-5 w-5 text-muted-foreground" /> Key Analytics Features</h3>
                                            <ul className="grid gap-6 md:grid-cols-2">
                                                <li className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-100 dark:border-blue-900/50">
                                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full shrink-0"><IndianRupee className="h-5 w-5 text-blue-600 dark:text-blue-400" /></div>
                                                    <div>
                                                        <p className="font-medium">Revenue Trends</p>
                                                        <p className="text-sm text-muted-foreground mt-1">Visual charts displaying income generated from deals over months or years, helping forecast cash flow.</p>
                                                    </div>
                                                </li>
                                                <li className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-100 dark:border-blue-900/50">
                                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full shrink-0"><Ship className="h-5 w-5 text-blue-600 dark:text-blue-400" /></div>
                                                    <div>
                                                        <p className="font-medium">Stock Movement</p>
                                                        <p className="text-sm text-muted-foreground mt-1">Metrics on how quickly vessels are being emptied, analyzing supply chain efficiency.</p>
                                                    </div>
                                                </li>
                                                <li className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-100 dark:border-blue-900/50 md:col-span-2">
                                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full shrink-0"><FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" /></div>
                                                    <div>
                                                        <p className="font-medium">CSV Exports</p>
                                                        <p className="text-sm text-muted-foreground mt-1">High-volume data generation allowing administrators to export financial and support auditing records directly to Excel.</p>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="social" className="mt-6 space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-2xl">Chat & Network Posts Modules</CardTitle>
                                        <CardDescription>Connecting the logistics community through real-time communication and social feeds.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-8">
                                        <div className="grid md:grid-cols-2 gap-8">
                                            {/* Chat Section */}
                                            <div className="space-y-4">
                                                <h3 className="font-semibold text-lg flex items-center gap-2 border-b pb-2"><MessageSquare className="h-5 w-5 text-indigo-500" /> Chat Module</h3>
                                                <p className="text-muted-foreground text-sm leading-relaxed">
                                                    Avoid losing context in external apps like WhatsApp. The Chat module allows Traders, Buyers, and Sellers to discuss terms directly within the platform.
                                                </p>
                                                <ul className="space-y-3">
                                                    <li className="flex gap-3 items-start">
                                                        <Pin className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                                                        <div className="text-sm"><span className="font-semibold">Message Pinning:</span> Save crucial rate negotiations or terms so they don't get lost in the chat history.</div>
                                                    </li>
                                                    <li className="flex gap-3 items-start">
                                                        <BellRing className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                                                        <div className="text-sm"><span className="font-semibold">Reminders:</span> Set alerts on specific messages to follow up on payments or dispatches later.</div>
                                                    </li>
                                                </ul>
                                            </div>

                                            {/* Network Section */}
                                            <div className="space-y-4">
                                                <h3 className="font-semibold text-lg flex items-center gap-2 border-b pb-2"><Globe className="h-5 w-5 text-pink-500" /> Network Posts</h3>
                                                <p className="text-muted-foreground text-sm leading-relaxed">
                                                    A LinkedIn-style social feed designed specifically for industry professionals to share market trends, available vessels, and company updates.
                                                </p>
                                                <ul className="space-y-3">
                                                    <li className="flex gap-3 items-start">
                                                        <FileText className="h-4 w-4 text-pink-500 mt-0.5 shrink-0" />
                                                        <div className="text-sm"><span className="font-semibold">Status Updates:</span> Post public broadcasts to all users on the platform.</div>
                                                    </li>
                                                    <li className="flex gap-3 items-start">
                                                        <Share2 className="h-4 w-4 text-pink-500 mt-0.5 shrink-0" />
                                                        <div className="text-sm"><span className="font-semibold">Social Engagement:</span> Like, comment, and share posts to build your industry network and reputation.</div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}
