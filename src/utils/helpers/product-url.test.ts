import { describe, expect, it } from 'vitest'

import { buildTrackedUrl, normalizeProductUrl } from './product-url'

describe('normalizeProductUrl', () => {
    it('removes tracking params and the hash and sorts the remaining params', () => {
        expect(normalizeProductUrl('https://www.trodo.com/part?b=2&utm_source=x&a=1&gclid=1#reviews')).toBe(
            'https://www.trodo.com/part?a=1&b=2',
        )
    })
})

describe('buildTrackedUrl', () => {
    it('adds utm_source to a URL that already has params', () => {
        expect(buildTrackedUrl('https://www.trodo.com/part?id=3')).toBe(
            'https://www.trodo.com/part?id=3&utm_source=favorites_extension',
        )
    })

    it('adds utm_source to the home page', () => {
        expect(buildTrackedUrl('https://www.trodo.com/')).toBe('https://www.trodo.com/?utm_source=favorites_extension')
    })
})
