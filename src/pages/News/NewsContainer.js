import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const NewsContainer = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'News',
            href: '/admin/news',
        },
        {
            label: 'Tags',
            href: '/admin/tags',
        },
    ]

    if (!authToken) {
        return null
    }

    return (
        <div>
            <SimpleSidebar linkItems={LinkItems}>{children}</SimpleSidebar>
        </div>
    )
}
