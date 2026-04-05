import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type Member = {
    uuid: string;
    role: 'admin' | 'employee';
    designation: string | null;
    user: {
        name: string;
    };
};

type Props = {
    member: Member;
    open: boolean;
    onClose: () => void;
    onSuccess?: () => void;
};

export default function UpdateMemberRoleDialog({ member, open, onClose, onSuccess }: Props) {
    const { data, setData, put, processing, errors, reset } = useForm({
        role: member.role,
        designation: member.designation || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('team.members.update', member.uuid), {
            onSuccess: () => {
                reset();
                onSuccess?.();
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Update Member Role</DialogTitle>
                    <DialogDescription>
                        Update the role and designation for {member.user.name}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="role">Role *</Label>
                        <Select
                            value={data.role}
                            onValueChange={(value) => setData('role', value as 'admin' | 'employee')}
                        >
                            <SelectTrigger id="role">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="employee">Employee</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.role && (
                            <p className="text-sm text-destructive">{errors.role}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="designation">Designation</Label>
                        <Input
                            id="designation"
                            value={data.designation}
                            onChange={(e) => setData('designation', e.target.value)}
                            placeholder="Enter designation..."
                            aria-invalid={errors.designation ? 'true' : 'false'}
                        />
                        {errors.designation && (
                            <p className="text-sm text-destructive">{errors.designation}</p>
                        )}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

