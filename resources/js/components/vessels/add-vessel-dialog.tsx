import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Ship } from 'lucide-react';
import { toast } from 'sonner';

export default function AddVesselDialog() {
    const [open, setOpen] = useState(false);
    
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: '',
        total_capacity: '',
        arrival_date: '',
        port: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        post(route('vessels.store'), {
            onSuccess: () => {
                setOpen(false);
                reset();
                toast.success('Vessel registered successfully');
            },
            onError: () => {
                toast.error('Please check the form for errors');
            }
        });
    };

    const handleOpenChange = (newOpen: boolean) => {
        if (!newOpen) {
            reset();
            clearErrors();
        }
        setOpen(newOpen);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Vessel
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Ship className="h-5 w-5 text-primary" />
                        Register New Vessel
                    </DialogTitle>
                    <DialogDescription>
                        Enter the details of the incoming vessel to track its cargo stock.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Vessel Name <span className="text-destructive">*</span></Label>
                        <Input
                            id="name"
                            placeholder="e.g. MV Ocean Carrier"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="total_capacity">Total Capacity (MT) <span className="text-destructive">*</span></Label>
                        <Input
                            id="total_capacity"
                            type="number"
                            step="0.01"
                            placeholder="e.g. 50000"
                            value={data.total_capacity}
                            onChange={(e) => setData('total_capacity', e.target.value)}
                        />
                        {errors.total_capacity && <p className="text-sm text-destructive">{errors.total_capacity}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="arrival_date">Arrival Date</Label>
                        <Input
                            id="arrival_date"
                            type="date"
                            value={data.arrival_date}
                            onChange={(e) => setData('arrival_date', e.target.value)}
                        />
                        {errors.arrival_date && <p className="text-sm text-destructive">{errors.arrival_date}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="port">Port of Arrival</Label>
                        <Input
                            id="port"
                            placeholder="e.g. Kandla Port"
                            value={data.port}
                            onChange={(e) => setData('port', e.target.value)}
                        />
                        {errors.port && <p className="text-sm text-destructive">{errors.port}</p>}
                    </div>

                    <DialogFooter className="pt-4">
                        <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={processing}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Registering...' : 'Register Vessel'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
