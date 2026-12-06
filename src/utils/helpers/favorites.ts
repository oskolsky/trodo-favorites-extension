import type { Product } from '@/utils/types'

import { normalizeProductUrl } from './product-url'

/** The Trodo product ID when the page shows one, otherwise the product URL. */
export const getFavoriteId = ({ productId, url }: Pick<Product, 'productId' | 'url'>) => {
    return productId || normalizeProductUrl(url)
}
