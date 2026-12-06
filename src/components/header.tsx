import { TRODO_URL } from '@/utils/constants'
import { buildTrackedUrl } from '@/utils/helpers/product-url'

type HeaderProps = {
    count: number
}

export const Header = ({ count }: HeaderProps) => {
    return (
        <div className="sticky top-0 z-20 bg-white px-5">
            <div className="flex items-center justify-between py-5">
                <a href={buildTrackedUrl(TRODO_URL)} target="_blank" rel="noreferrer">
                    <img src="/images/trodo-logo.svg" alt="Trodo" className="h-6 object-contain" />
                </a>

                <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-800">Favorites</span>

                    {count > 0 ? (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-badge px-1 text-xs font-semibold text-white">
                            {count}
                        </span>
                    ) : null}
                </div>
            </div>

            <hr className="border-gray-300" />
        </div>
    )
}
