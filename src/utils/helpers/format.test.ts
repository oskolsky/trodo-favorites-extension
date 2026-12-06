import { describe, expect, it } from 'vitest'

import { formatPrice, formatSavedAt } from './format'

describe('formatPrice', () => {
    it('formats ISO currency codes with Intl', () => {
        expect(formatPrice(49, 'AED', 'en-US')).toBe('AED\u00a049.00')
        expect(formatPrice(1234.5, 'EUR', 'en-US')).toBe('€1,234.50')
    })

    it('writes €, $ and £ before the amount without a space, as trodo.com does', () => {
        expect(formatPrice(89.65, '€')).toBe('€89.65')
        expect(formatPrice(12.5, '£')).toBe('£12.50')
    })

    it('writes other symbols after the amount', () => {
        expect(formatPrice(1299, 'kr')).toBe('1299.00 kr')
        expect(formatPrice(45.9, 'zł')).toBe('45.90 zł')
    })

    it('shows the amount alone without a currency', () => {
        expect(formatPrice(3.96, '')).toBe('3.96')
    })
})

describe('formatSavedAt', () => {
    it('returns an empty string for a missing or broken date', () => {
        expect(formatSavedAt('')).toBe('')
        expect(formatSavedAt('yesterday')).toBe('')
    })
})
