import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';

type User = {
    id: number;
    name: string;
    email: string | null;
    phone: string;
    company: {
        id: number;
        name: string;
    };
};

type Props = {
    value: string;
    selectedUserId: number | null;
    onSelect: (userId: number | null, userName: string) => void;
    error?: string;
    disabled?: boolean;
    placeholder?: string;
    companyId?: number;
};

export default function UserSearch({
    value,
    selectedUserId,
    onSelect,
    error,
    disabled,
    placeholder = 'Search user...',
    companyId,
}: Props) {
    const [inputValue, setInputValue] = useState(value);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setInputValue(value);
    }, [value]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const searchUsers = async (query: string) => {
        if (query.length < 2) {
            setUsers([]);
            setShowSuggestions(false);
            return;
        }

        setLoading(true);
        try {
            // Note: This endpoint needs to be created in the backend
            // For now, we'll use a placeholder
            const url = companyId
                ? `/api/companies/${companyId}/users/search?q=${encodeURIComponent(query)}`
                : `/api/users/search?q=${encodeURIComponent(query)}`;

            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                setUsers(data.data || []);
                setShowSuggestions(true);
            }
        } catch (error) {
            console.error('Error searching users:', error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (newValue: string) => {
        setInputValue(newValue);
        onSelect(null, '');

        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            searchUsers(newValue);
        }, 300);
    };

    const handleSelectUser = (user: User) => {
        setInputValue(user.name);
        setShowSuggestions(false);
        setUsers([]);
        onSelect(user.id, user.name);
    };

    return (
        <div ref={containerRef} className="relative">
            <div className="relative">
                <Input
                    type="text"
                    value={inputValue}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => {
                        if (users.length > 0) {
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

            {error && <p className="mt-1 text-sm text-destructive">{error}</p>}

            {showSuggestions && users.length > 0 && (
                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover shadow-md">
                    {users.map((user) => (
                        <button
                            key={user.id}
                            type="button"
                            onClick={() => handleSelectUser(user)}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                        >
                            <div className="font-medium">{user.name}</div>
                            <div className="text-xs text-muted-foreground">
                                {user.company.name} • {user.phone}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

