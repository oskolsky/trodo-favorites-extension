import { getFavoriteId } from '@/utils/helpers/favorites'
import { normalizeProductUrl } from '@/utils/helpers/product-url'
import type { FavoriteProduct, Product } from '@/utils/types'
import { parseFavoriteProducts } from '@/utils/validation'

const STORAGE_KEY = 'favorites'

// Each change reads the list inside the queue, so quick clicks never build on the same old list.
let writeQueue: Promise<unknown> = Promise.resolve()

export const getFavorites = async (): Promise<FavoriteProduct[]> => {
    if (!isStorageAvailable()) {
        return []
    }

    const data = await chrome.storage.local.get(STORAGE_KEY)

    return parseFavoriteProducts(data[STORAGE_KEY])
}

/** Puts the product on top of the list, replacing an earlier save of the same product. */
export const addFavorite = (product: Product) => {
    return updateFavorites(items => {
        const url = normalizeProductUrl(product.url)
        const id = getFavoriteId({ productId: product.productId, url })

        return [{ ...product, id, url, savedAt: new Date().toISOString() }, ...items.filter(item => item.id !== id)]
    })
}

export const removeFavorite = (id: string) => {
    return updateFavorites(items => {
        return items.filter(item => item.id !== id)
    })
}

const updateFavorites = (update: (items: FavoriteProduct[]) => FavoriteProduct[]) => {
    const result = writeQueue.then(async () => {
        const items = await getFavorites()
        const updatedItems = update(items)

        if (isStorageAvailable()) {
            await chrome.storage.local.set({ [STORAGE_KEY]: updatedItems })
        }

        return updatedItems
    })

    writeQueue = result.catch(() => undefined)

    return result
}

// The popup also runs on the Vite dev server, where there is no extension API.
const isStorageAvailable = () => {
    return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local)
}
