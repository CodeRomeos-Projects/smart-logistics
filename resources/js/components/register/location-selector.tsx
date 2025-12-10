import { useEffect, useMemo, useState } from 'react';

import InputError from '@/components/input-error';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Country = {
    id: number;
    name: string;
    iso3: string;
    phone_code: string;
};

type State = {
    id: number;
    name: string;
    country_id: number;
};

type City = {
    id: number;
    name: string;
    state_id: number;
    country_id: number;
};

type LocationSelectorProps = {
    countries: Country[];
    states: State[];
    cities: City[];
    defaultCountry?: Country;
    onChange: (location: { country_id: number; state_id: number; city_id: number }) => void;
    errors?: {
        country_id?: string;
        state_id?: string;
        city_id?: string;
    };
};

export default function LocationSelector({
    countries,
    states: allStates,
    cities: allCities,
    defaultCountry,
    onChange,
    errors = {},
}: LocationSelectorProps) {
    const [selectedCountry, setSelectedCountry] = useState<number>(defaultCountry?.id || 0);
    const [selectedState, setSelectedState] = useState<number>(0);
    const [selectedCity, setSelectedCity] = useState<number>(0);

    // Filter states and cities based on selection - memoized to prevent recalculation
    const filteredStates = useMemo(() => {
        return (allStates || []).filter((state) => state.country_id === selectedCountry);
    }, [allStates, selectedCountry]);

    const filteredCities = useMemo(() => {
        return (allCities || []).filter((city) => city.state_id === selectedState);
    }, [allCities, selectedState]);

    // Reset state and city when country changes
    useEffect(() => {
        if (selectedCountry === 0) {
            setSelectedState(0);
            setSelectedCity(0);
        } else {
            const stateExists = filteredStates.some((state) => state.id === selectedState);
            if (!stateExists) {
                setSelectedState(0);
                setSelectedCity(0);
            }
        }
    }, [selectedCountry, filteredStates, selectedState]);

    // Reset city when state changes
    useEffect(() => {
        if (selectedState === 0) {
            setSelectedCity(0);
        } else {
            const cityExists = filteredCities.some((city) => city.id === selectedCity);
            if (!cityExists) {
                setSelectedCity(0);
            }
        }
    }, [selectedState, filteredCities, selectedCity]);

    // Notify parent component of changes
    useEffect(() => {
        onChange({
            country_id: selectedCountry,
            state_id: selectedState,
            city_id: selectedCity,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCountry, selectedState, selectedCity]);

    return (
        <div className="grid gap-4">
            <div className="space-y-2">
                <Select value={selectedCountry.toString()} onValueChange={(value) => setSelectedCountry(Number(value))}>
                    <SelectTrigger className={errors.country_id ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                        {(countries || []).map((country) => (
                            <SelectItem key={country.id} value={country.id.toString()}>
                                {country.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <InputError message={errors.country_id} />
            </div>

            <div className="space-y-2">
                <Select value={selectedState.toString()} onValueChange={(value) => setSelectedState(Number(value))} disabled={selectedCountry === 0}>
                    <SelectTrigger className={errors.state_id ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                        {filteredStates.map((state) => (
                            <SelectItem key={state.id} value={state.id.toString()}>
                                {state.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <InputError message={errors.state_id} />
            </div>

            <div className="space-y-2">
                <Select value={selectedCity.toString()} onValueChange={(value) => setSelectedCity(Number(value))} disabled={selectedState === 0}>
                    <SelectTrigger className={errors.city_id ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select City" />
                    </SelectTrigger>
                    <SelectContent>
                        {filteredCities.map((city) => (
                            <SelectItem key={city.id} value={city.id.toString()}>
                                {city.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <InputError message={errors.city_id} />
            </div>
        </div>
    );
}
