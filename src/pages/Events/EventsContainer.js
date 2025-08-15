import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const EventsContainer = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Events',
            href: '/admin/events',
        },
        {
            label: 'Events Statuses',
            href: '/admin/events/statuses',
        },
        {
            label: 'Events Tags',
            href: '/admin/events/tags',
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
