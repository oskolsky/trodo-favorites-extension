import { getFavoriteId } from '@/utils/helpers/favorites'
import type { FavoriteProduct } from '@/utils/types'

// Favorite products

export const parseFavoriteProduct = (value: unknown): FavoriteProduct | null => {
    if (!isRecord(value)) {
        return null
    }

    const { name, url, price } = value

    if (!isNonEmptyString(name) || !isNonEmptyString(url) || !isFiniteNumber(price)) {
        return null
    }

    const productId = readString(value.productId)
    const oldPrice = isFiniteNumber(value.oldPrice) ? value.oldPrice : undefined

    return {
        // Older versions stored the product ID here and could store an empty one.
        id: readString(value.id) || getFavoriteId({ productId, url }),
        productId,
        name,
        imageUrl: readString(value.imageUrl),
        price,
        ...(oldPrice === undefined ? {} : { oldPrice }),
        currency: readString(value.currency),
        url,
        // Version 1.0.1 did not store the save date.
        savedAt: readString(value.savedAt),
    }
}

export const parseFavoriteProducts = (value: unknown): FavoriteProduct[] => {
    if (!Array.isArray(value)) {
        return []
    }

    return value.map(parseFavoriteProduct).filter(item => item !== null)
}

const isRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const isNonEmptyString = (value: unknown): value is string => {
    return typeof value === 'string' && value.trim() !== ''
}

const isFiniteNumber = (value: unknown): value is number => {
    return typeof value === 'number' && Number.isFinite(value)
}

const readString = (value: unknown) => {
    return typeof value === 'string' ? value : ''
}
