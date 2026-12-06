import { useEffect, useState } from 'react'

import { AddFavoriteButton } from '@/components/add-favorite-button'
import { FavoritesList } from '@/components/favorites-list/favorites-list'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Loader } from '@/components/loader'
import { getActiveTabProduct } from '@/utils/active-tab'
import { getFavoriteId } from '@/utils/helpers/favorites'
import { addFavorite, getFavorites, removeFavorite } from '@/utils/storage/favorites'
import type { FavoriteProduct, Product } from '@/utils/types'

export const App = () => {
    const [currentProduct, setCurrentProduct] = useState<Product | null>(null)
    const [items, setItems] = useState<FavoriteProduct[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const currentProductId = currentProduct ? getFavoriteId(currentProduct) : null
    const isCurrentProductSaved = items.some(item => item.id === currentProductId)

    useEffect(() => {
        let isCancelled = false

        const loadInitialData = async () => {
            try {
                const [favorites, activeTabProduct] = await Promise.all([getFavorites(), getActiveTabProduct()])

                if (isCancelled) {
                    return
                }

                setItems(favorites)
                setCurrentProduct(activeTabProduct)
            } catch (error) {
                console.error('Failed to load favorites', error)
            } finally {
                if (!isCancelled) {
                    setIsLoading(false)
                }
            }
        }

        void loadInitialData()

        return () => {
            isCancelled = true
        }
    }, [])

    const handleAddFavorite = async () => {
        if (!currentProduct) {
            return
        }

        try {
            setItems(await addFavorite(currentProduct))
        } catch (error) {
            console.error('Failed to add favorite', error)
        }
    }

    const handleRemoveFavorite = async (id: string) => {
        try {
            setItems(await removeFavorite(id))
        } catch (error) {
            console.error('Failed to remove favorite', error)
        }
    }

    return (
        <div className="w-94.5 bg-white">
            <Header count={items.length} />

            {isLoading ? (
                <Loader />
            ) : (
                <div>
                    {currentProduct ? (
                        <AddFavoriteButton isSaved={isCurrentProductSaved} onClick={handleAddFavorite} />
                    ) : (
                        <div className="h-4" />
                    )}
                    <FavoritesList items={items} onRemove={handleRemoveFavorite} />
                </div>
            )}

            <Footer />
        </div>
    )
}
