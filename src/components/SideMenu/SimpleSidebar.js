import React from 'react'
import { Box, Flex, Icon, Link, useColorModeValue } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useAccount } from 'wagmi'

export default function SimpleSidebar({ children, linkItems, isTokens }) {
    const { address } = useAccount()

    return (
        <Box minH="calc(100vh - 71px)" bg={useColorModeValue(isTokens ? 'white' : 'gray.100', 'gray.900')}>
            {address && <SidebarContent linkItems={linkItems} />}

            <Box ml={{ base: 0, md: 60 }} p="4">
                {children}
            </Box>
        </Box>
    )
}

const SidebarContent = ({ linkItems, ...rest }) => {
    return (
        <Box
            bg={useColorModeValue('white', 'gray.900')}
            borderRight="1px"
            borderRightColor={useColorModeValue('gray.200', 'gray.700')}
            w={{ md: 60 }}
            pos="fixed"
            h="full"
            {...rest}
        >
            {linkItems?.map((link, index) => (
                <NavItem key={index} href={link.href} icon={link.icon}>
                    {link.label}
                </NavItem>
            ))}
        </Box>
    )
}

const NavItem = ({ icon, children, href, ...rest }) => {
    return (
        <Link as={RouterLink} to={href ?? '#'} style={{ textDecoration: 'none' }} _focus={{ boxShadow: 'none' }}>
            <Flex align="center" p="4" mx="4" borderRadius="lg" role="group" cursor="pointer" color="black" {...rest}>
                {icon && (
                    <Icon
                        mr="4"
                        fontSize="16"
                        _groupHover={{
                            color: 'white',
                        }}
                        as={icon}
                    />
                )}
                {children}
            </Flex>
        </Link>
    )
}
