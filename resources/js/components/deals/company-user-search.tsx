import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import axios from 'axios';

type Company = {
    uuid: string;
    name: string;
};

type Props = {
    value: string;
    selectedCompanyUuid: string | null;
    onSelect: (companyUuid: string | null, companyName: string) => void;
    error?: string;
    disabled?: boolean;
    placeholder?: string;
};

export default function CompanyUserSearch({
    value,
    selectedCompanyUuid,
    onSelect,
    error,
    disabled,
    placeholder = 'Search company...',
}: Props) {
    const [inputValue, setInputValue] = useState(value);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(false);
    const [createLoading, setCreateLoading] = useState(false);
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
            const response = await axios.get(`/api/companies/search`, { params: { q: query } });
            setCompanies(response.data.data || []);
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
            // If the query is long enough, we definitely want to show suggestions 
            // even if it comes back empty, so we can show the "Create" button.
            if (newValue.length >= 2) {
                setShowSuggestions(true);
            }
        }, 300);
    };

    const handleCreateCompany = async () => {
        if (!inputValue || inputValue.length < 2) return;
        setCreateLoading(true);
        try {
            const response = await axios.post('/api/companies', { name: inputValue });
            const newCompany = response.data.data;
            handleSelectCompany(newCompany);
        } catch (error) {
            console.error('Error creating company:', error);
        } finally {
            setCreateLoading(false);
        }
    };

    const handleSelectCompany = (company: Company) => {
        setInputValue(company.name);
        setShowSuggestions(false);
        setCompanies([]);
        onSelect(company.uuid, company.name);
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

            {showSuggestions && inputValue.length >= 2 && (
                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover shadow-md border-border p-1">
                    {companies.length > 0 ? (
                        companies.map((company) => (
                            <button
                                key={company.uuid}
                                type="button"
                                onClick={() => handleSelectCompany(company)}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none rounded-sm"
                            >
                                {company.name}
                            </button>
                        ))
                    ) : (
                        <div className="p-3 flex flex-col items-center justify-center gap-2">
                            <span className="text-sm text-muted-foreground text-center">Company not found.</span>
                            <button
                                type="button"
                                className="w-full inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-8 px-3"
                                onClick={handleCreateCompany}
                                disabled={createLoading || loading}
                            >
                                {createLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Create "{inputValue}"
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

