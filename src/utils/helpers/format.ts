const CURRENCY_CODE_PATTERN = /^[A-Z]{3}$/

export const formatPrice = (price: number, currency: string, locale?: string) => {
    if (CURRENCY_CODE_PATTERN.test(currency)) {
        return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(price)
    }

    // Symbols such as "€" or "kr" cannot be passed to Intl, so they are shown as the page had them.
    return currency ? `${currency} ${price.toFixed(2)}` : price.toFixed(2)
}
