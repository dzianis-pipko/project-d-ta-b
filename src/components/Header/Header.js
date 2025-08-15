import {
    Box,
    Button,
    Collapse,
    Flex,
    Icon,
    IconButton,
    Link,
    Popover,
    PopoverContent,
    PopoverTrigger,
    Stack,
    Text,
    useColorModeValue,
    useDisclosure,
} from '@chakra-ui/react'
import {Link as RouterLink, useLocation} from 'react-router-dom'
import {ChevronDownIcon, ChevronRightIcon, CloseIcon, HamburgerIcon} from '@chakra-ui/icons'
import {useEffect} from 'react'
import {useCurrentUser} from '../../hooks/useCurrentUser'
import {useWeb3Modal} from '@web3modal/react'
import {useAccount, useDisconnect} from 'wagmi'
import {providers} from 'ethers'

export default function WithSubnavigation() {
    const {isOpen, onToggle} = useDisclosure()
    const {loadUser} = useCurrentUser()
    const location = useLocation()

    const {open} = useWeb3Modal()
    const {address} = useAccount()
    const {disconnect} = useDisconnect()

    useEffect(() => {
        void loadUser()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname])

    async function connect() {
        // const response = await axios.get(`/api/info`);
        // setTargetChain(response.data.networkID);
        await open()
    }

    return (
        <Box position={'sticky'} top={0} zIndex={1}>
            <Flex
                bg={useColorModeValue('white', 'gray.800')}
                color={useColorModeValue('gray.600', 'white')}
                minH={'60px'}
                py={{base: 2}}
                px={{base: 4}}
                borderBottom={1}
                borderStyle={'solid'}
                borderColor={useColorModeValue('gray.200', 'gray.900')}
                align={'center'}
            >
                <Flex flex={{base: 1, md: 'auto'}} ml={{base: -2}} display={{base: 'flex', md: 'none'}}>
                    <IconButton
                        onClick={onToggle}
                        icon={isOpen ? <CloseIcon w={3} h={3}/> : <HamburgerIcon w={5} h={5}/>}
                        variant={'ghost'}
                        aria-label={'Toggle Navigation'}
                    />
                </Flex>
                <Flex flex={{base: 1}} justify={{base: 'center', md: 'start'}}>
                    {/*<Text*/}
                    {/*  textAlign={useBreakpointValue({ base: 'center', md: 'left' })}*/}
                    {/*  fontFamily={'heading'}*/}
                    {/*  mr={10}*/}
                    {/*  color={useColorModeValue('gray.800', 'white')}>*/}
                    {/*  Logo*/}
                    {/*</Text>*/}

                    <Flex display={{base: 'none', md: 'flex'}}>
                        <DesktopNav authorized={!!address}/>
                    </Flex>
                </Flex>

                <Stack flex={{base: 1, md: 0}} justify={'flex-end'} direction={'row'} spacing={6}>
                    <Button
                        as={'a'}
                        fontSize={'sm'}
                        fontWeight={400}
                        disabled={address}
                        onClick={address ? disconnect : connect}
                    >
                        {address
                            ? address.slice(0, 4) + '...' + address.substring(address.length, address.length - 4)
                            : 'Connect'}
                    </Button>
                </Stack>
            </Flex>

            <Collapse in={isOpen} animateOpacity>
                <MobileNav authorized={!!address}/>
            </Collapse>
        </Box>
    )
}

const DesktopNav = ({authorized}) => {
    const linkColor = useColorModeValue('gray.600', 'gray.200')
    const linkHoverColor = useColorModeValue('gray.800', 'white')
    const popoverContentBgColor = useColorModeValue('white', 'gray.800')

    return (
        <Stack direction={'row'} spacing={4}>
            {authorized &&
                NAV_ITEMS.map((navItem) => (
                    <Box key={navItem.label}>
                        <Popover trigger={'hover'} placement={'bottom-start'}>
                            <PopoverTrigger>
                                <Link
                                    p={2}
                                    as={RouterLink}
                                    to={navItem.href ?? '#'}
                                    fontSize={'sm'}
                                    fontWeight={500}
                                    color={linkColor}
                                    _hover={{
                                        textDecoration: 'none',
                                        color: linkHoverColor,
                                    }}
                                >
                                    {navItem.label}
                                </Link>
                            </PopoverTrigger>

                            {navItem.children && (
                                <PopoverContent
                                    border={0}
                                    boxShadow={'xl'}
                                    bg={popoverContentBgColor}
                                    p={4}
                                    rounded={'xl'}
                                    minW={'sm'}
                                >
                                    <Stack>
                                        {navItem.children.map((child) => (
                                            <DesktopSubNav key={child.label} {...child} />
                                        ))}
                                    </Stack>
                                </PopoverContent>
                            )}
                        </Popover>
                    </Box>
                ))}
        </Stack>
    )
}

const DesktopSubNav = ({label, href, subLabel}) => {
    return (
        <Link
            as={RouterLink}
            to={href}
            role={'group'}
            display={'block'}
            p={2}
            rounded={'md'}
            _hover={{bg: useColorModeValue('pink.50', 'gray.900')}}
        >
            <Stack direction={'row'} align={'center'}>
                <Box>
                    <Text transition={'all .3s ease'} _groupHover={{color: 'pink.400'}} fontWeight={500}>
                        {label}
                    </Text>
                    <Text fontSize={'sm'}>{subLabel}</Text>
                </Box>
                <Flex
                    transition={'all .3s ease'}
                    transform={'translateX(-10px)'}
                    opacity={0}
                    _groupHover={{opacity: '100%', transform: 'translateX(0)'}}
                    justify={'flex-end'}
                    align={'center'}
                    flex={1}
                >
                    <Icon color={'pink.400'} w={5} h={5} as={ChevronRightIcon}/>
                </Flex>
            </Stack>
        </Link>
    )
}

const MobileNav = ({authorized}) => {
    return (
        <Stack bg={useColorModeValue('white', 'gray.800')} p={4} display={{md: 'none'}}>
            {authorized && NAV_ITEMS.map((navItem) => <MobileNavItem key={navItem.label} {...navItem} />)}
        </Stack>
    )
}

const MobileNavItem = ({label, children, href}) => {
    const {isOpen, onToggle} = useDisclosure()

    return (
        <Stack spacing={4} onClick={children && onToggle}>
            <Flex
                py={2}
                as={RouterLink}
                to={href ?? '#'}
                justify={'space-between'}
                align={'center'}
                _hover={{
                    textDecoration: 'none',
                }}
            >
                <Text fontWeight={600} color={useColorModeValue('gray.600', 'gray.200')}>
                    {label}
                </Text>
                {children && (
                    <Icon
                        as={ChevronDownIcon}
                        transition={'all .25s ease-in-out'}
                        transform={isOpen ? 'rotate(180deg)' : ''}
                        w={6}
                        h={6}
                    />
                )}
            </Flex>

            <Collapse in={isOpen} animateOpacity style={{marginTop: '0!important'}}>
                <Stack
                    mt={2}
                    pl={4}
                    borderLeft={1}
                    borderStyle={'solid'}
                    borderColor={useColorModeValue('gray.200', 'gray.700')}
                    align={'start'}
                >
                    {children &&
                        children.map((child) => (
                            <Link key={child.label} py={2} href={child.href}>
                                {child.label}
                            </Link>
                        ))}
                </Stack>
            </Collapse>
        </Stack>
    )
}

const NAV_ITEMS = [
    {
        label: 'Home',
        href: '/admin',
    },
    {
        label: 'About',
        href: '/admin/about/video',
    },
    {
        label: 'Curators',
        href: '/admin/curators',
    },
    {
        label: 'Artists',
        href: '/admin/artists',
    },
    {
        label: 'Tokens',
        href: '/admin/tokens',
    },
    {
        label: 'Upcoming Tokens',
        href: '/admin/futureTokens',
    },
    {
        label: 'Collections',
        href: '/admin/collections',
    },
    {
        label: 'FAQ',
        href: '/admin/faq',
    },
    {
        label: 'News',
        href: '/admin/news',
    },
    {
        label: 'Events',
        href: '/admin/events',
    },
    {
        label: 'Token rent',
        href: '/admin/tokenRent',
    },
    {
        label: 'Press',
        href: '/admin/featurePress',
    },
    {
        label: 'Collectors Club',
        href: '/admin/collectors-club',
    },
    {
        label: 'Text pages',
        href: '/admin/text-pages',
    },
]

export function walletClientToSigner(walletClient) {
    const {account, chain, transport} = walletClient
    const network = {
        chainId: chain.id,
        name: chain.name,
        ensAddress: chain.contracts?.ensRegistry?.address,
    }
    const provider = new providers.Web3Provider(transport, network)
    const signer = provider.getSigner(account.address)
    return signer
}
