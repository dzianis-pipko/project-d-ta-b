import {
    AlertDialog,
    AlertDialogBody,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogOverlay,
    Button,
    useDisclosure,
} from '@chakra-ui/react'
import { useRef } from 'react'

export function Dialog({
    title,
    description = "Are you sure? You can't undo this action afterwards.",
    action,
    actionText = 'Delete',
    cancelText = 'Cancel',
    cancelAction,
}) {
    const { isOpen, onOpen, onClose } = useDisclosure({ isOpen: true })
    const cancelRef = useRef()
    const onCancel = () => {
        if (cancelAction) {
            cancelAction()
        }
        onClose()
    }

    const onAction = () => {
        if (action) {
            action()
        }
        onClose()
    }

    return (
        <>
            <AlertDialog isOpen={isOpen} leastDestructiveRef={cancelRef} onClose={onClose}>
                <AlertDialogOverlay>
                    <AlertDialogContent>
                        <AlertDialogHeader fontSize="lg" fontWeight="bold">
                            {title}
                        </AlertDialogHeader>

                        <AlertDialogBody>{description}</AlertDialogBody>

                        <AlertDialogFooter>
                            <Button ref={cancelRef} onClick={onCancel}>
                                {cancelText}
                            </Button>
                            <Button colorScheme="red" onClick={onAction} ml={3}>
                                {actionText}
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </>
    )
}
