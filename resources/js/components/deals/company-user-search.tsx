import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';

type Company = {
    id: number;
    name: string;
};

type Props = {
    value: string;
    selectedCompanyId: number | null;
    onSelect: (companyId: number | null, companyName: string) => void;
    error?: string;
    disabled?: boolean;
    placeholder?: string;
};

export default function CompanyUserSearch({
    value,
    selectedCompanyId,
    onSelect,
    error,
    disabled,
    placeholder = 'Search company...',
}: Props) {
    const [inputValue, setInputValue] = useState(value);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Sync local state with prop value when it changes externally
    useEffect(() => {
        setInputValue(value);
    }, [value]);

    // Close suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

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
        onSelect(null, '');

        // Clear previous timer
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        // Set new timer
        debounceTimer.current = setTimeout(() => {
            searchCompanies(newValue);
        }, 300);
    };

    const handleSelectCompany = (company: Company) => {
        setInputValue(company.name);
        setShowSuggestions(false);
        setCompanies([]);
        onSelect(company.id, company.name);
    };

    return (
        <div ref={containerRef} className="relative">
            <div className="relative">
                <Input
                    type="text"
                    value={inputValue}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => {
                        if (companies.length > 0) {
                            setShowSuggestions(true);
                        }
                    }}
                    placeholder={placeholder}
                    disabled={disabled}
                    aria-invalid={error ? 'true' : 'false'}
                    className={error ? 'border-destructive' : ''}
                />
                {loading && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    </div>
                )}
            </div>

            {error && (
                <p className="mt-1 text-sm text-destructive">{error}</p>
            )}

            {showSuggestions && companies.length > 0 && (
                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover shadow-md">
                    {companies.map((company) => (
                        <button
                            key={company.id}
                            type="button"
                            onClick={() => handleSelectCompany(company)}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                        >
                            {company.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

