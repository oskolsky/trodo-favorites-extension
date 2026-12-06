import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { Product } from '@/utils/types'

import { addFavorite, getFavorites, removeFavorite } from './favorites'

let storedData: Record<string, unknown> = {}

const createProduct = (productId: string, slug = productId): Product => ({
    productId,
    name: slug,
    imageUrl: 'https://www.trodo.com/image.jpg',
    price: 10,
    currency: '€',
    url: `https://www.trodo.com/${slug}`,
})

beforeEach(() => {
    storedData = {}

    vi.stubGlobal('chrome', {
        storage: {
            local: {
                get: vi.fn(async (key: string) => ({ [key]: storedData[key] })),
                set: vi.fn(async (items: Record<string, unknown>) => {
                    // Slower writes make an unqueued read-modify-write lose data.
                    await new Promise(resolve => setTimeout(resolve, 5))
                    storedData = { ...storedData, ...items }
                }),
            },
        },
    })
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('addFavorite', () => {
    it('puts the product on top and replaces an earlier save of the same product', async () => {
        await addFavorite(createProduct('1'))
        await addFavorite(createProduct('2'))
        const items = await addFavorite(createProduct('1', 'renamed'))

        expect(items.map(item => item.id)).toEqual(['1', '2'])
        expect(items[0].name).toBe('renamed')
        expect(Number.isNaN(new Date(items[0].savedAt).getTime())).toBe(false)
    })

    it('keeps two products without a Trodo ID apart', async () => {
        await addFavorite(createProduct('', 'first'))
        const items = await addFavorite(createProduct('', 'second'))

        expect(items).toHaveLength(2)
    })

    it('keeps every product when several are saved at once', async () => {
        await Promise.all([addFavorite(createProduct('1')), addFavorite(createProduct('2'))])

        expect((await getFavorites()).map(item => item.id)).toEqual(['2', '1'])
    })
})

describe('removeFavorite', () => {
    it('does not bring back a product removed while another one is being saved', async () => {
        await addFavorite(createProduct('1'))
        await Promise.all([addFavorite(createProduct('2')), removeFavorite('1')])

        expect((await getFavorites()).map(item => item.id)).toEqual(['2'])
    })
})
