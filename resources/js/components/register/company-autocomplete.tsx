import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, Search, X } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';

type Company = {
    id: number;
    name: string;
};

type Props = {
    value: string;
    selectedCompanyId: number | null;
    isNewCompany: boolean;
    onChange: (companyName: string, companyId: number | null, isNew: boolean) => void;
    error?: string;
    disabled?: boolean;
};

export default function CompanyAutocomplete({
    value,
    selectedCompanyId,
    isNewCompany,
    onChange,
    error,
    disabled
}: Props) {
    const [inputValue, setInputValue] = useState(value);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Sync local state with prop value when it changes externally
    useEffect(() => {
        setInputValue(value);
    }, [value]);

    const searchCompanies = async (query: string) => {
        if (query.length < 2) {
            setCompanies([]);
            setShowSuggestions(false);
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`/api/companies/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();
            setCompanies(data.data || []);
            setShowSuggestions(true);
        } catch (error) {
            console.error('Error searching companies:', error);
            setCompanies([]);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (newValue: string) => {
        setInputValue(newValue);
        onChange(newValue, null, false);

        // Clear previous timer
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        // Set new timer
        debounceTimer.current = setTimeout(() => {
            searchCompanies(newValue);
        }, 300);
    };

    const handleSelectCompany = (company: Company | null) => {
        if (company) {
            onChange(company.name, company.id, false);
        } else {
            // "New Registration" selected
            onChange('', null, true);
        }
        setShowSuggestions(false);
        inputRef.current?.blur();
    };

    const handleClear = () => {
        onChange('', null, false);
        setCompanies([]);
        setShowSuggestions(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, []);

    return (
        <div className="space-y-2" ref={containerRef}>
            <Label htmlFor="company_name">Company Name</Label>
            <div className="relative">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        ref={inputRef}
                        id="company_name"
                        type="text"
                        value={inputValue}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onFocus={() => {
                            if (inputValue.length >= 2) {
                                setShowSuggestions(true);
                            }
                        }}
                        placeholder="Search company or type for new registration"
                        disabled={disabled}
                        className={`pl-10 pr-10 ${error ? 'border-red-500' : ''}`}
                    />
                    {inputValue && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {showSuggestions && (
                    <div className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-md">
                        <div className="max-h-60 overflow-auto p-1">
                            {loading ? (
                                <div className="px-2 py-1.5 text-sm text-muted-foreground">Searching...</div>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => handleSelectCompany(null)}
                                        className={`w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent ${
                                            isNewCompany ? 'bg-accent' : ''
                                        }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Building2 className="h-4 w-4" />
                                            <span className="font-medium">New Registration</span>
                                        </div>
                                    </button>
                                    {companies.length > 0 && (
                                        <div className="border-t my-1" />
                                    )}
                                    {companies.map((company) => (
                                        <button
                                            key={company.id}
                                            type="button"
                                            onClick={() => handleSelectCompany(company)}
                                            className={`w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent ${
                                                selectedCompanyId === company.id ? 'bg-accent' : ''
                                            }`}
                                        >
                                            {company.name}
                                        </button>
                                    ))}
                                    {companies.length === 0 && !loading && inputValue.length >= 2 && (
                                        <div className="px-2 py-1.5 text-sm text-muted-foreground">
                                            No company found. Select "New Registration" to create a new company.
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
            <InputError message={error} />
            {isNewCompany && (
                <p className="text-sm text-muted-foreground">
                    You will be creating a new company and will become the admin.
                </p>
            )}
            {selectedCompanyId && !isNewCompany && (
                <p className="text-sm text-muted-foreground">
                    Joining existing company. Your request will be sent for approval.
                </p>
            )}
        </div>
    );
}
