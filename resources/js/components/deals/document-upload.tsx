import { useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Upload, FileText } from 'lucide-react';

type DocumentType = 'gatepass' | 'sale-bill' | 'purchase-bill';

type Props = {
    dealUuid: string;
    documentType: DocumentType;
    title: string;
    description?: string;
};

const routeMap: Record<DocumentType, string> = {
    gatepass: 'documents.gatepass',
    'sale-bill': 'documents.sale-bill',
    'purchase-bill': 'documents.purchase-bill',
};

export default function DocumentUpload({ dealUuid, documentType, title, description }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        document: null as File | null,
    });

    const [fileName, setFileName] = useState<string>('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('document', file);
            setFileName(file.name);
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route(routeMap[documentType], dealUuid), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setFileName('');
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor={`document-${documentType}`}>Upload Document</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                id={`document-${documentType}`}
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={handleFileChange}
                                className="cursor-pointer"
                                aria-invalid={errors.document ? 'true' : 'false'}
                            />
                            {fileName && (
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <FileText className="h-4 w-4" />
                                    <span>{fileName}</span>
                                </div>
                            )}
                        </div>
                        {errors.document && (
                            <p className="text-sm text-destructive">{errors.document}</p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing || !data.document}>
                            <Upload className="mr-2 h-4 w-4" />
                            {processing ? 'Uploading...' : 'Upload Document'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

