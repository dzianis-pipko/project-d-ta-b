import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const Home = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Main Slider',
            href: '/admin/heroSlider',
        },
        {
            label: 'Collectors Club',
            href: '/admin/citySlider',
        },
        {
            label: 'Partners',
            href: '/admin/partners',
        },
        {
            label: 'Curators selection',
            href: '/admin/home-curators',
        },
        /* 		{
			label: 'Collectors Club',
			href: '/admin/home-collectors-club',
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
