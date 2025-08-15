import React, { useState, useRef, useEffect } from 'react';
import {
    Button,
    Card,
    CardBody,
    FormControl,
    FormLabel,
    Input,
    Stack,
    Box,
    Text,
    InputGroup,
    InputLeftElement,
    FormErrorMessage,
    useToast,
    IconButton,
    Flex,
} from '@chakra-ui/react';
import { Editor } from '@tinymce/tinymce-react';
import { AttachmentIcon, CloseIcon } from '@chakra-ui/icons';
import { useAuthToken } from '../../hooks/useAuthToken';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export const HelpCenterForm = () => {
    const { authToken } = useAuthToken();
    const params = useParams();
    const toast = useToast();
    const [formData, setFormData] = useState({
        title: '',
        icon: null,
        content: [{ title: '', text: '' }]
    });
    const [iconFileName, setIconFileName] = useState('');
    const [errors, setErrors] = useState({});
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (params.id) {
            loadHelpCenterItem();
        }
    }, [params.id]);

    const loadHelpCenterItem = async () => {
        try {
            console.log("пробуем грузить")
        } catch (error) {
            console.error('Error loading help center item:', error);
            toast({
                title: 'Error',
                description: 'Failed to load help center item',
                status: 'error',
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleIconUpload = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'image/svg+xml') {
            setFormData({ ...formData, icon: file });
            setIconFileName(file.name);
            setErrors({ ...errors, icon: '' });
        } else {
            setErrors({ ...errors, icon: 'Please upload an SVG file.' });
        }
    };

    const handleContentChange = (index, field, value) => {
        const newContent = [...formData.content];
        newContent[index][field] = value;
        setFormData({ ...formData, content: newContent });
        setErrors({ ...errors, [`content.${index}.${field}`]: '' });
    };

    const addContentBlock = () => {
        setFormData({
            ...formData,
            content: [...formData.content, { title: '', text: '' }]
        });
    };

    const removeContentBlock = (index) => {
        const newContent = formData.content.filter((_, i) => i !== index);
        setFormData({ ...formData, content: newContent });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.icon) newErrors.icon = 'Icon is required';
        formData.content.forEach((item, index) => {
            if (!item.title.trim()) newErrors[`content.${index}.title`] = 'Content title is required';
            if (!item.text.trim()) newErrors[`content.${index}.text`] = 'Content text is required';
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (validateForm()) {
                console.log(formData);
                toast({
                    title: 'Success',
                    description: 'Form submitted successfully',
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                });
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            toast({
                title: 'Error',
                description: 'Failed to submit form',
                status: 'error',
                duration: 3000,
                isClosable: true,
            });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Card>
                <CardBody>
                    <Stack spacing={4}>
                        <FormControl isInvalid={errors.title}>
                            <FormLabel>Title</FormLabel>
                            <Input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                isRequired
                            />
                            <FormErrorMessage>{errors.title}</FormErrorMessage>
                        </FormControl>

                        <FormControl isInvalid={errors.icon}>
                            <FormLabel>Icon (SVG only)</FormLabel>
                            <InputGroup>
                                <InputLeftElement pointerEvents="none">
                                    <AttachmentIcon color="gray.300" />
                                </InputLeftElement>
                                <Input
                                    placeholder="Upload SVG icon"
                                    onClick={() => fileInputRef.current.click()}
                                    readOnly
                                    value={iconFileName}
                                    cursor="pointer"
                                    isRequired
                                />
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleIconUpload}
                                    accept=".svg"
                                    style={{ display: 'none' }}
                                />
                            </InputGroup>
                            <FormErrorMessage>{errors.icon}</FormErrorMessage>
                        </FormControl>
                        {formData.content.map((item, index) => (
                            <Box key={index} borderWidth="1px" borderRadius="lg" p={4} mb={4}>
                                <Flex justify="space-between" align="center" mb={2}>
                                    <Text fontWeight="bold">Accordion {index + 1}</Text>
                                    <IconButton
                                        icon={<CloseIcon />}
                                        size="sm"
                                        aria-label="Remove accordion"
                                        onClick={() => removeContentBlock(index)}
                                    />
                                </Flex>
                                <FormControl mb={4} isInvalid={errors[`content.${index}.title`]}>
                                    <FormLabel>Accordion Title</FormLabel>
                                    <Input
                                        value={item.title}
                                        onChange={(e) => handleContentChange(index, 'title', e.target.value)}
                                        isRequired
                                    />
                                    <FormErrorMessage>{errors[`content.${index}.title`]}</FormErrorMessage>
                                </FormControl>

                                <FormControl isInvalid={errors[`content.${index}.text`]}>
                                    <FormLabel>Accordion Text</FormLabel>
                                    <Editor
                                        apiKey="your-tinymce-api-key"
                                        init={{
                                            height: 300,
                                            menubar: false,
                                            plugins: ['image'],
                                            toolbar: 'image',
                                            images_upload_url: '/api/upload-image',
                                            images_upload_handler: async (blobInfo, success, failure) => {
                                                try {
                                                    const formData = new FormData();
                                                    formData.append('file', blobInfo.blob(), blobInfo.filename());
                                                    
                                                    const response = await axios.post('/api/upload-image', formData, {
                                                        headers: { 
                                                            'Content-Type': 'multipart/form-data',
                                                            Authorization: `bearer ${authToken}`
                                                        },
                                                    });
                                                    
                                                    success(response.data.location);
                                                } catch (error) {
                                                    failure('Image upload failed');
                                                }
                                            },
                                        }}
                                        value={item.text}
                                        onEditorChange={(content) => handleContentChange(index, 'text', content)}
                                    />
                                    <FormErrorMessage>{errors[`content.${index}.text`]}</FormErrorMessage>
                                </FormControl>
                            </Box>
                        ))}

                        <Button onClick={addContentBlock} colorScheme="blue">
                            Add Content Block
                        </Button>

                        <Button type="submit" colorScheme="green">
                            Submit
                        </Button>
                    </Stack>
                </CardBody>
            </Card>
        </form>
    );
};