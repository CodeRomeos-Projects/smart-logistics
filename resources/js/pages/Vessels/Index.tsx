import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Ship } from 'lucide-react';
import { PaginatedData } from '@/types/pagination';
import AddVesselDialog from '@/components/vessels/add-vessel-dialog';

interface Vessel {
    uuid: string;
    name: string;
    arrival_date: string;
    port: string;
    unloading_location: string;
    total_capacity: string;
    status: string;
    created_at: string;
    creator?: {
        name: string;
    };
}

interface Props {
    vessels: PaginatedData<Vessel>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Vessels',
        href: '/vessels',
    },
];

export default function VesselsIndex({ vessels }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Vessels" />
            
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-8 md:pt-6 max-w-7xl mx-auto w-full">
                <div className="flex items-center justify-between space-y-2 mb-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                            <Ship className="h-8 w-8 text-primary" />
                            Vessels
                        </h2>
                        <p className="text-muted-foreground">
                            Manage and view all incoming vessels and their cargo.
                        </p>
                    </div>
                    <AddVesselDialog />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>All Vessels</CardTitle>
                        <CardDescription>A complete list of registered vessels in the platform.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {vessels.data.length === 0 ? (
                            <div className="text-center py-10">
                                <Ship className="mx-auto h-12 w-12 text-muted-foreground/50" />
                                <h3 className="mt-4 text-lg font-semibold">No vessels found</h3>
                                <p className="text-sm text-muted-foreground">Get started by creating a new vessel.</p>
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Arrival Date</TableHead>
                                            <TableHead>Total Capacity (MT)</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {vessels.data.map((vessel) => (
                                            <TableRow key={vessel.uuid}>
                                                <TableCell className="font-medium">{vessel.name}</TableCell>
                                                <TableCell>{vessel.arrival_date || 'N/A'}</TableCell>
                                                <TableCell>{vessel.total_capacity ? parseFloat(vessel.total_capacity).toLocaleString() : 'N/A'}</TableCell>
                                                <TableCell>
                                                    <Badge variant={vessel.status === 'completed' ? 'secondary' : 'default'} className="capitalize">
                                                        {vessel.status || 'Active'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link href={route('stock.vessels.show', vessel.uuid)}>
                                                            <Eye className="h-4 w-4 mr-2" />
                                                            View
                                                        </Link>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
