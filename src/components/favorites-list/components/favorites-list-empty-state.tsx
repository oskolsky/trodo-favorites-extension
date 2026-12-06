import { TRODO_URL } from '@/utils/constants'
import { buildTrackedUrl } from '@/utils/helpers/product-url'

export const FavoritesListEmptyState = () => {
    const trodoUrl = buildTrackedUrl(TRODO_URL)

    return (
        <div className="flex flex-col items-center px-5 pt-6 pb-10 text-center">
            <a href={trodoUrl} target="_blank" rel="noreferrer" className="mb-4">
                <img src="/icons/128.png" alt="Trodo" className="size-12" />
            </a>
            <p className="mb-1 font-semibold">No favorites yet</p>
            <p className="text-text-secondary">
                Open a product page on{' '}
                <a
                    href={trodoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-accent hover:text-accent-hover"
                >
                    Trodo.com
                </a>{' '}
                and <br /> click “Add to Favorites” in the extension.
            </p>
        </div>
    )
}
