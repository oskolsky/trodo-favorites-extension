import { describe, expect, it } from 'vitest'

import { parseCurrency, parsePriceText, parsePriceValue } from './price'

describe('parsePriceValue', () => {
    it('reads decimals with a dot or a comma', () => {
        expect(parsePriceValue('12.99 €')).toBe(12.99)
        expect(parsePriceValue('12,99 €')).toBe(12.99)
    })

    it('keeps thousands separators that the old parser broke', () => {
        expect(parsePriceValue('€1,234.56')).toBe(1234.56)
        expect(parsePriceValue('1.234,56 €')).toBe(1234.56)
        expect(parsePriceValue('1 234,56 zł')).toBe(1234.56)
    })

    it('returns null without digits', () => {
        expect(parsePriceValue('Out of stock')).toBeNull()
    })
})

describe('parseCurrency', () => {
    it('finds symbols and codes of Trodo markets', () => {
        expect(parseCurrency('12,99 €')).toBe('€')
        expect(parseCurrency('299 Kč')).toBe('Kč')
        expect(parseCurrency('199 kr')).toBe('kr')
        expect(parseCurrency('49.00 AED')).toBe('AED')
    })
})

describe('parsePriceText', () => {
    it('returns the value and the currency', () => {
        expect(parsePriceText('Price: 45,90 €')).toEqual({ currency: '€', value: 45.9 })
    })

    it('returns null for empty text', () => {
        expect(parsePriceText('')).toBeNull()
    })
})
