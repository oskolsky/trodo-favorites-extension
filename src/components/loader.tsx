export const Loader = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 px-5 py-16" role="status">
            <div className="size-8 animate-spin rounded-full border-2 border-divider border-t-accent" />

            <div className="flex w-full flex-col items-center gap-2">
                <div className="h-3 w-3/4 animate-pulse rounded bg-divider" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-divider" />
            </div>

            <p className="text-text-secondary">Loading your favorites...</p>
        </div>
    )
}
