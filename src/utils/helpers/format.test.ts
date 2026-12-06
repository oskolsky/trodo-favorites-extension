import { describe, expect, it } from 'vitest'

import { formatPrice } from './format'

describe('formatPrice', () => {
    it('formats ISO currency codes with Intl', () => {
        expect(formatPrice(49, 'AED', 'en-US')).toBe('AED\u00a049.00')
        expect(formatPrice(1234.5, 'EUR', 'en-US')).toBe('€1,234.50')
    })

    it('puts a currency symbol from the page before the amount', () => {
        expect(formatPrice(12.5, '€')).toBe('€ 12.50')
    })
})
