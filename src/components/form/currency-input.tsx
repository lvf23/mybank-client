import { type ChangeEvent, useState } from "react";

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
} from "@/components/ui/input-group";

import { getCurrencySymbol, formatMoney } from "@/utils/money";

interface CurrencyInputProps {
    id?: string;
    value: number;
    currency?: string;
    placeholder?: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function CurrencyInput({
    id,
    placeholder,
    value,
    currency,
    onChange,
}: CurrencyInputProps) {
    const [controlledValue, setControlledValue] = useState(value);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        console.log({ value: event.target.value, controlledValue });

        onChange(event);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        let bufferValue = String(controlledValue);

        if (bufferValue === "0") {
            bufferValue = "";
        }

        console.log({ key: event.key, bufferValue });

        if (!/^[0-9]$/.test(event.key) && event.key !== "Backspace") {
            return;
        }

        if (event.key === "Backspace") {
            bufferValue = bufferValue.slice(0, -1);

            if (bufferValue === "") {
                bufferValue = "0";
            }
        } else {
            bufferValue += event.key;
        }

        setControlledValue(parseInt(bufferValue));
    };

    const currencySymbol = getCurrencySymbol(currency);

    const displayValue = formatMoney(controlledValue);

    return (
        <InputGroup>
            <InputGroupInput
                placeholder={placeholder}
                value={displayValue}
                onKeyDown={handleKeyDown}
            />
            <input
                type="hidden"
                name={id}
                value={controlledValue}
                onChange={handleChange}
            />

            {currencySymbol && (
                <InputGroupAddon>
                    <InputGroupText>{currencySymbol}</InputGroupText>
                </InputGroupAddon>
            )}
        </InputGroup>
    );
}
