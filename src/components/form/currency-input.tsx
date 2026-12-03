import { useState } from "react";

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
} from "@/components/ui/input-group";

import { getCurrencySymbol, formatMoney } from "@/utils/money";

interface CurrencyInputProps {
    id?: string;
    name: string;
    value: number;
    currency?: string;
    placeholder?: string;
    onChange: (value: string) => void;
}

export default function CurrencyInput({
    id,
    name,
    placeholder,
    value,
    currency,
    onChange,
}: CurrencyInputProps) {
    const [controlledValue, setControlledValue] = useState(value);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        event.preventDefault();

        let bufferValue = String(controlledValue);

        if (bufferValue === "0") {
            bufferValue = "";
        }

        // console.log({ key: event.key, bufferValue });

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
        onChange(bufferValue);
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

            <input id={id} type="hidden" name={name} value={controlledValue} />

            {currencySymbol && (
                <InputGroupAddon>
                    <InputGroupText>{currencySymbol}</InputGroupText>
                </InputGroupAddon>
            )}
        </InputGroup>
    );
}
