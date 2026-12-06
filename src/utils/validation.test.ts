import { describe, expect, it } from 'vitest'

import { parseFavoriteProduct, parseFavoriteProducts } from './validation'

const VALID_ITEM = {
    id: '12345',
    productId: '12345',
    name: 'Bosch wiper blades',
    imageUrl: 'https://www.trodo.com/image.jpg',
    price: 31.2,
    oldPrice: 36,
    currency: '€',
    url: 'https://www.trodo.com/bosch-wiper-blades',
}

describe('parseFavoriteProduct', () => {
    it('reads an item saved by version 1.0.1 and drops the derived discount', () => {
        expect(parseFavoriteProduct({ ...VALID_ITEM, discountPercent: 13 })).toEqual(VALID_ITEM)
    })

    it('gives an item without an ID its URL as the ID', () => {
        expect(parseFavoriteProduct({ ...VALID_ITEM, id: '', productId: '' })?.id).toBe(
            'https://www.trodo.com/bosch-wiper-blades',
        )
    })

    it('drops an item without a name, a URL or a numeric price', () => {
        expect(parseFavoriteProduct({ ...VALID_ITEM, name: '' })).toBeNull()
        expect(parseFavoriteProduct({ ...VALID_ITEM, url: undefined })).toBeNull()
        expect(parseFavoriteProduct({ ...VALID_ITEM, price: Number.NaN })).toBeNull()
    })
})

describe('parseFavoriteProducts', () => {
    it('returns an empty list for data that is not a list and skips broken items', () => {
        expect(parseFavoriteProducts('broken')).toEqual([])
        expect(parseFavoriteProducts([VALID_ITEM, null, {}])).toEqual([VALID_ITEM])
    })
})
