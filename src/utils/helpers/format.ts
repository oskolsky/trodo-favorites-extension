const CURRENCY_CODE_PATTERN = /^[A-Z]{3}$/

// Written before the amount without a space, as trodo.com does (€89.65). Other symbols (kr, zł, Kč) follow it.
const PREFIX_CURRENCY_SYMBOLS = ['€', '$', '£']

const SAVED_AT_FORMAT = new Intl.DateTimeFormat(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
})

export const formatPrice = (price: number, currency: string, locale?: string) => {
    if (CURRENCY_CODE_PATTERN.test(currency)) {
        return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(price)
    }

    const amount = price.toFixed(2)

    if (!currency) {
        return amount
    }

    // Symbols cannot be passed to Intl, so they are placed the way Trodo stores show them.
    return PREFIX_CURRENCY_SYMBOLS.includes(currency) ? `${currency}${amount}` : `${amount} ${currency}`
}

export const formatSavedAt = (savedAt: string) => {
    const date = new Date(savedAt)

    return Number.isNaN(date.getTime()) ? '' : SAVED_AT_FORMAT.format(date)
}
