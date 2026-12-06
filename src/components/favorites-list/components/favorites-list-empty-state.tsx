import { TRODO_URL } from '@/utils/constants'
import { buildTrackedUrl } from '@/utils/helpers/product-url'

export const FavoritesListEmptyState = () => {
    const trodoUrl = buildTrackedUrl(TRODO_URL)

    return (
        <div className="flex flex-col items-center justify-center px-5 pt-7 pb-12 text-center text-gray-500">
            <div className="mb-4">
                <a href={trodoUrl} target="_blank" rel="noreferrer">
                    <img src="/icons/128.png" alt="Trodo" className="size-12" />
                </a>
            </div>
            <p className="mb-1 text-sm font-medium">No favorites yet</p>
            <p className="text-xs">
                Open a product page on{' '}
                <a href={trodoUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
                    Trodo.com
                </a>{' '}
                and <br /> click “Add to Favorites” in the extension.
            </p>
        </div>
    )
}
