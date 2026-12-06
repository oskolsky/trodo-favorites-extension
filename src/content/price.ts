export type ParsedPrice = {
    currency: string
    value: number
}

// Currencies of Trodo markets. Longer symbols come first, so "Kč" is not read as something shorter.
const CURRENCY_SYMBOLS = ['Kč', 'zł', 'kr', 'Ft', 'lei', '€', '$', '£']

const CURRENCY_CODE_PATTERN = /\b(AED|CZK|DKK|EUR|GBP|NOK|PLN|SEK|USD)\b/

const PRICE_PATTERN = /\d+(?:[.,\s]\d{3})*(?:[.,]\d{1,2})?/

/** Reads the first number in the text. A single separator followed by three digits is a thousands separator. */
export const parsePriceValue = (text: string) => {
    const priceMatch = normalizeText(text).match(PRICE_PATTERN)

    if (!priceMatch) {
        return null
    }

    const normalizedPrice = priceMatch[0].replace(/\s/g, '')
    const lastDotIndex = normalizedPrice.lastIndexOf('.')
    const lastCommaIndex = normalizedPrice.lastIndexOf(',')
    const separatorIndex = Math.max(lastDotIndex, lastCommaIndex)

    if (separatorIndex > -1 && normalizedPrice.length - separatorIndex - 1 === 3) {
        return toPriceNumber(normalizedPrice.replace(/[.,]/g, ''))
    }

    const decimalSeparator = lastDotIndex > lastCommaIndex ? '.' : ','
    const thousandsSeparator = decimalSeparator === '.' ? ',' : '.'

    return toPriceNumber(normalizedPrice.replaceAll(thousandsSeparator, '').replace(decimalSeparator, '.'))
}

export const parseCurrency = (text: string) => {
    return CURRENCY_SYMBOLS.find(symbol => text.includes(symbol)) ?? text.match(CURRENCY_CODE_PATTERN)?.[1] ?? ''
}

export const parsePriceText = (text: string): ParsedPrice | null => {
    const value = parsePriceValue(text)

    if (value === null) {
        return null
    }

    return { currency: parseCurrency(normalizeText(text)), value }
}

const normalizeText = (text: string) => {
    return text.replace(/\s+/g, ' ').trim()
}

const toPriceNumber = (text: string) => {
    const value = Number(text)

    return Number.isNaN(value) ? null : value
}
