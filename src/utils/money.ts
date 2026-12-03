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

export function formatMoney(value: number) {
    const formatter = new Intl.NumberFormat("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return formatter.format(value / 100);
}

export function parseMoney(value: string) {
    return Number(value.replace(/\D/g, ""));
}
