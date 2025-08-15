import SimpleSidebar from '../../components/SideMenu/SimpleSidebar'
import { useAuthToken } from '../../hooks/useAuthToken'

export const TextPagesSidebar = ({ children }) => {
    const { authToken } = useAuthToken()

    const LinkItems = [
        {
            label: 'Help center',
            href: '/admin/text-pages/help-center',
        },
        {
            label: 'Terms of Services',
            href: '/admin/text-pages/terms-of-services',
        },
        {
            label: 'Privacy Policy',
            href: '/admin/text-pages/privacy-policy',
        },
        {
            label: 'Disclaimer',
            href: '/admin/text-pages/disclaimer',
        },
        {
            label: 'Cookies Policy',
            href: '/admin/text-pages/cookies-policy',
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
