import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const Event = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Event page',
            href: '/admin/eventPage',
        },
        {
            label: 'Content',
            href: '/admin/eventContent',
        },
        {
            label: 'Team',
            href: '/admin/eventTeam',
        },
        {
            label: 'Event artworks',
            href: '/admin/eventArtworks',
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
