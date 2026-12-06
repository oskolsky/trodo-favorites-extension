// Product

/** A product as the content script reads it from a Trodo page. */
export type Product = {
    productId: string
    name: string
    imageUrl: string
    price: number
    oldPrice?: number
    currency: string
    url: string
}

export type FavoriteProduct = Product & {
    id: string
    savedAt: string
}

// Messages

export type ContentScriptMessage = { type: 'GET_PRODUCT' }

export type GetProductResponse = {
    product: Product | null
}
