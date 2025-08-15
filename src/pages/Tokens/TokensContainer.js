import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const TokensContainer = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Tokens',
            href: '/admin/tokens',
        },
        {
            label: 'Genres',
            href: '/admin/tokens-genres',
        },
        {
            label: 'Media tags',
            href: '/admin/tokens-media-tags',
        },
        {
            label: 'Attributes',
            href: '/admin/tokens-attributes',
        },
    ]

    if (!authToken) {
        return null
    }

    return (
        <div>
            <SimpleSidebar linkItems={LinkItems} isTokens>
                {children}
            </SimpleSidebar>
        </div>
    )
}
