import { useSinglePress } from '@/utils/hooks/use-single-press'

type SaveFavoriteButtonProps = {
    isSaved: boolean
    onSave: () => Promise<void>
}

export const SaveFavoriteButton = ({ isSaved, onSave }: SaveFavoriteButtonProps) => {
    const handleSave = useSinglePress(onSave)

    return (
        <div className="px-5 py-4">
            <button
                type="button"
                className="h-10 w-full cursor-pointer rounded-md bg-accent px-4 font-medium text-white hover:bg-accent-hover focus-visible:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:bg-accent-hover"
                onClick={handleSave}
            >
                {isSaved ? 'Update in Favorites' : 'Add to Favorites'}
            </button>
        </div>
    )
}
