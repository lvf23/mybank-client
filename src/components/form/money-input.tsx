import { type ChangeEvent, useState } from "react";

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
} from "@/components/ui/input-group";

import { getCurrencySymbol, formatMoney, parseMoney } from "@/utils/money";

interface MoneyInputProps {
    id?: string;
    name: string;
    value: number;
    currency?: string;
    placeholder?: string;
    onChange: (value: number) => void;
}

export default function MoneyInput({
    id,
    name,
    placeholder,
    value,
    currency,
    onChange,
}: MoneyInputProps) {
    const [rawValue, setRawValue] = useState(value);

    const currencySymbol = getCurrencySymbol(currency);

    const displayValue = formatMoney(rawValue);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const newValue = event.target.value;
        const parsedValue = parseMoney(newValue);
        setRawValue(parsedValue);
        onChange(parsedValue);
    }

    return (
        <InputGroup>
            <InputGroupInput
                id={id}
                name={name}
                type="text"
                placeholder={placeholder}
                value={displayValue}
                onChange={handleChange}
                inputMode="decimal"
            />

            {currencySymbol && (
                <InputGroupAddon>
                    <InputGroupText>{currencySymbol}</InputGroupText>
                </InputGroupAddon>
            )}
        </InputGroup>
    );
}
