export function getCurrencySymbol(currency: string | undefined): string {
    let currencySymbol = "";

    switch (currency) {
        case "USD":
            currencySymbol = "$";
            break;

        case "BRL":
            currencySymbol = "R$";
            break;
    }

    return currencySymbol;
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
