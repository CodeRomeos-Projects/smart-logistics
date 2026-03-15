import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';

type Vessel = {
    id: number;
    name: string;
};

type Props = {
    value: string;
    onSelect: (vessel: Vessel | null) => void;
    error?: string;
    disabled?: boolean;
};

export default function VesselSearch({ value, onSelect, error, disabled }: Props) {
    const [inputValue, setInputValue] = useState(value);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [vessels, setVessels] = useState<Vessel[]>([]);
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

    const searchVessels = async (query: string) => {
        if (query.length < 2) {
            setVessels([]);
            setShowSuggestions(false);
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`/api/vessels/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();
            setVessels(data.data || []);
            setShowSuggestions(true);
        } catch (error) {
            console.error('Error searching vessels:', error);
            setVessels([]);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (newValue: string) => {
        setInputValue(newValue);
        // Let the parent know the text changed, even if it's not a saved DB vessel yet
        onSelect({ id: 0, name: newValue });

        // Clear previous timer
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        // Set new timer
        debounceTimer.current = setTimeout(() => {
            searchVessels(newValue);
        }, 300);
    };

    const handleSelectVessel = (vessel: Vessel) => {
        setInputValue(vessel.name);
        setShowSuggestions(false);
        setVessels([]);
        onSelect(vessel);
    };

    return (
        <div ref={containerRef} className="relative">
            <div className="relative">
                <Input
                    type="text"
                    value={inputValue}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => {
                        if (vessels.length > 0) {
                            setShowSuggestions(true);
                        }
                    }}
                    placeholder="Search vessel..."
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

            {showSuggestions && vessels.length > 0 && (
                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover shadow-md">
                    {vessels.map((vessel) => (
                        <button
                            key={vessel.id}
                            type="button"
                            onClick={() => handleSelectVessel(vessel)}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                        >
                            {vessel.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

