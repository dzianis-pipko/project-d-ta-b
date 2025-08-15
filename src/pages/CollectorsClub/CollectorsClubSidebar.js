import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const CollectorsClubSidebar = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Banner',
            href: '/admin/collectors-club/banner',
        },
        {
            label: 'Main Slider',
            href: '/admin/collectors-club/main-slider',
        },
        /*     {
      label: "Center Slider",
      href: "/admin/collectors-club/center-slider",
    }, */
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
