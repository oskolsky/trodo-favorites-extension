import type { FavoriteProduct } from '@/utils/types'

import { FavoritesListEmptyState } from './components/favorites-list-empty-state'
import { FavoritesListItem } from './components/favorites-list-item'

type FavoritesListProps = {
    items: FavoriteProduct[]
    onRemove: (id: string) => Promise<void>
}

export const FavoritesList = ({ items, onRemove }: FavoritesListProps) => {
    if (items.length === 0) {
        return <FavoritesListEmptyState />
    }

    // Chrome caps a popup at 600 px; the header, button and footer take the rest.
    return (
        <div className="max-h-100 overflow-y-auto px-5">
            {items.map(item => (
                <FavoritesListItem key={`favorite-${item.id}`} item={item} onRemove={onRemove} />
            ))}
        </div>
    )
}
