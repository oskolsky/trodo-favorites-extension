import type { Product } from '@/utils/types'

import { parsePriceText } from './price'

const NAME_SELECTOR = '.product-info h1'
const IMAGE_SELECTOR = '.product-img-block img'
const PRICE_SELECTOR = '.price-block .price'
const OLD_PRICE_SELECTOR = '.price-block .old-price'
const PRODUCT_ID_SELECTOR = '.product-id span'

/** Reads the product from a Trodo product page, or returns null on any other page. */
export const parseProduct = (): Product | null => {
    const name = readText(NAME_SELECTOR)

    if (!name) {
        return null
    }

    const price = parsePriceText(readText(PRICE_SELECTOR))

    if (!price) {
        return null
    }

    const oldPrice = parsePriceText(readText(OLD_PRICE_SELECTOR))?.value

    return {
        productId: readText(PRODUCT_ID_SELECTOR).replace(/^ID:/i, '').trim(),
        name,
        imageUrl: getImageUrl(),
        price: price.value,
        ...(oldPrice && oldPrice > price.value ? { oldPrice } : {}),
        currency: price.currency,
        url: window.location.href,
    }
}

const readText = (selector: string) => {
    return document.querySelector(selector)?.textContent?.trim() ?? ''
}

// The src property is absolute, the popup cannot resolve a relative src attribute against the store domain.
const getImageUrl = () => {
    const image = document.querySelector<HTMLImageElement>(IMAGE_SELECTOR)

    return image?.currentSrc || image?.src || ''
}
