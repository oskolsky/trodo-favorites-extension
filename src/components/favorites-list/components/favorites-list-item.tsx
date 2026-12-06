import { formatPrice, formatSavedAt } from '@/utils/helpers/format'
import { buildTrackedUrl } from '@/utils/helpers/product-url'
import { useSinglePress } from '@/utils/hooks/use-single-press'
import type { FavoriteProduct } from '@/utils/types'

type FavoritesListItemProps = {
    item: FavoriteProduct
    onRemove: (id: string) => Promise<void>
}

export const FavoritesListItem = ({ item, onRemove }: FavoritesListItemProps) => {
    const productUrl = buildTrackedUrl(item.url)
    const savedAtLabel = formatSavedAt(item.savedAt)

    const handleRemove = useSinglePress(() => onRemove(item.id))

    return (
        <div className="flex gap-x-5 border-t border-divider py-5 first:border-t-0 first:pt-0">
            <a href={productUrl} target="_blank" rel="noreferrer" className="shrink-0">
                <img src={item.imageUrl} alt={item.name} className="size-15 object-contain" />
            </a>

            <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="min-w-0">
                    <a
                        href={productUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="line-clamp-1 text-sm font-medium hover:text-accent"
                    >
                        {item.name}
                    </a>
                    {savedAtLabel ? <div className="text-xs text-text-secondary">{savedAtLabel}</div> : null}
                </div>

                <div className="flex items-center justify-between gap-3">
                    <div className="text-sm">{formatPrice(item.price, item.currency)}</div>
                    <button
                        type="button"
                        className="shrink-0 cursor-pointer text-sm font-medium text-accent hover:text-accent-hover"
                        aria-label={`Remove ${item.name}`}
                        onClick={handleRemove}
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    )
}
