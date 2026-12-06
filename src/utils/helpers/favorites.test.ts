import { describe, expect, it } from 'vitest'

import { getFavoriteId } from './favorites'

describe('getFavoriteId', () => {
    it('uses the Trodo product ID', () => {
        expect(getFavoriteId({ productId: '12345', url: 'https://www.trodo.com/part' })).toBe('12345')
    })

    it('falls back to the normalized URL, so products without an ID do not replace each other', () => {
        expect(getFavoriteId({ productId: '', url: 'https://www.trodo.com/part?utm_source=x#top' })).toBe(
            'https://www.trodo.com/part',
        )
    })
})
