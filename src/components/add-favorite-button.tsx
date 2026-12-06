import { useSinglePress } from '@/utils/hooks/use-single-press'

type AddFavoriteButtonProps = {
    onClick: () => Promise<void>
}

export const AddFavoriteButton = ({ onClick }: AddFavoriteButtonProps) => {
    const handleAdd = useSinglePress(onClick)

    return (
        <div className="p-5">
            <button
                type="button"
                className="h-12 w-full cursor-pointer rounded-lg bg-accent text-sm font-medium text-white hover:bg-accent-hover"
                onClick={handleAdd}
            >
                Add to Favorites
            </button>
        </div>
    )
}
