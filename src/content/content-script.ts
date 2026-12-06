import type { ContentScriptMessage, GetProductResponse } from '@/utils/types'

import { parseProduct } from './parse-product'

chrome.runtime.onMessage.addListener((message: ContentScriptMessage, _sender, sendResponse) => {
    if (message.type !== 'GET_PRODUCT') {
        return
    }

    try {
        sendResponse({ product: parseProduct() } satisfies GetProductResponse)
    } catch (error) {
        // Trodo can change its markup at any time, the popup then shows the page as not a product page.
        console.error('Trodo Favorites failed to parse the product', error)
        sendResponse({ product: null } satisfies GetProductResponse)
    }
})
