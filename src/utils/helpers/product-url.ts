const TRACKING_PARAM_NAMES = new Set(['fbclid', 'gbraid', 'gclid', 'mc_cid', 'mc_eid', 'msclkid', 'wbraid'])

// Earlier versions used this value, keep it so visits from the extension stay comparable over time.
const UTM_SOURCE = 'favorites_extension'

// Normalizing

/** Drops tracking params and the hash and sorts the rest, so one product always gets one URL. */
export const normalizeProductUrl = (url: string) => {
    try {
        const normalizedUrl = new URL(url)
        const trackingParamNames = Array.from(normalizedUrl.searchParams.keys()).filter(isTrackingParam)

        trackingParamNames.forEach(name => {
            normalizedUrl.searchParams.delete(name)
        })

        normalizedUrl.hash = ''
        normalizedUrl.searchParams.sort()

        return normalizedUrl.toString()
    } catch (error) {
        return url
    }
}

// Building

export const buildTrackedUrl = (url: string) => {
    try {
        const trackedUrl = new URL(normalizeProductUrl(url))
        trackedUrl.searchParams.set('utm_source', UTM_SOURCE)

        return trackedUrl.toString()
    } catch (error) {
        const separator = url.includes('?') ? '&' : '?'

        return `${url}${separator}utm_source=${UTM_SOURCE}`
    }
}

const isTrackingParam = (name: string) => {
    const normalizedName = name.toLowerCase()

    return normalizedName.startsWith('utm_') || TRACKING_PARAM_NAMES.has(normalizedName)
}
