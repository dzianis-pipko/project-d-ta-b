import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const AboutContainer = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Video',
            href: '/admin/about/video',
        },
        {
            label: 'Advisors',
            href: '/admin/about/advisors',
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
