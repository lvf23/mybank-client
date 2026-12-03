export function getCurrencySymbol(currency: string | undefined) {
    if (!currency) {
        return "";
    }

    return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency,
        currencyDisplay: "narrowSymbol",
    })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value;
}

export function formatMoney(value: number | string): string {
    let normalizedValue: number;

    if (value === 0) {
        return "";
    }

    if (typeof value === "string") {
        normalizedValue = parseFloat(value.replace(",", "."));
    } else {
        normalizedValue = value;
    }

    return (normalizedValue / 100).toString().replace(".", ",");
}
