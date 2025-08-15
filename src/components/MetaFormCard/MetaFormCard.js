import {
    Button,
    Card,
    CardBody,
    CardHeader,
    Checkbox,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    VStack,
} from '@chakra-ui/react'
import { FileUpload } from '../FileUpload/FileUpload'

export const MetaFormCard = ({
    formData,
    onFormFieldChange,
    ogImageUploadUrl,
    fields = ['seoTitle', 'seoDescription', 'seoKeywords', 'slug', 'ogImage'],
    load,
}) => {
    return (
        <VStack w={'100%'} maxWidth={'600px'}>
            <Card w={'100%'} maxWidth={'600px'}>
                <CardHeader>
                    <h3>Meta information</h3>
                </CardHeader>
                <CardBody>
                    <Flex rowGap={2} flexDirection={'column'}>
                        {fields.includes('seoTitle') && (
                            <FormControl onChange={(e) => onFormFieldChange(e, 'seoTitle')}>
                                <FormLabel>Seo Title:</FormLabel>
                                <Input defaultValue={formData.seoTitle} type="text" />
                            </FormControl>
                        )}

                        {fields.includes('seoDescription') && (
                            <FormControl onChange={(e) => onFormFieldChange(e, 'seoDescription')}>
                                <FormLabel>Seo Description:</FormLabel>
                                <Textarea defaultValue={formData.seoDescription} />
                            </FormControl>
                        )}

                        {fields.includes('seoKeywords') && (
                            <FormControl onChange={(e) => onFormFieldChange(e, 'seoKeywords')}>
                                <FormLabel>Seo Keywords:</FormLabel>
                                <Textarea defaultValue={formData.seoKeywords} />
                            </FormControl>
                        )}

                        {fields.includes('slug') && (
                            <FormControl onChange={(e) => onFormFieldChange(e, 'slug')}>
                                <FormLabel>Slug:</FormLabel>
                                <Input defaultValue={formData.slug} type="text" />
                            </FormControl>
                        )}

                        <FormControl>
                            <FormLabel>Home page:</FormLabel>
                            <Checkbox
                                isChecked={formData.homePage}
                                onChange={(e) => onFormFieldChange({ target: { value: e.target.checked } }, 'homePage')}
                            />
                        </FormControl>

                        {formData.siteURL && (
                            <>
                                <FormControl onChange={(e) => onFormFieldChange(e, 'aspectRatio')}>
                                    <FormLabel>Aspect Ratio:</FormLabel>
                                    <Input placeholder={'16/9'} defaultValue={formData.aspectRatio} type="text" />
                                </FormControl>

                                <FormControl>
                                    <FormLabel>Featured work:</FormLabel>
                                    <Checkbox
                                        isChecked={formData.featuredWork}
                                        onChange={(e) =>
                                            onFormFieldChange({ target: { value: e.target.checked } }, 'featuredWork')
                                        }
                                    />
                                </FormControl>
                            </>
                        )}

                        <Button mt={2} type={'submit'}>
                            Submit
                        </Button>
                    </Flex>
                </CardBody>
            </Card>

            {fields.includes('ogImage') && ogImageUploadUrl && load && (
                <FileUpload
                    title={'Og Image'}
                    url={ogImageUploadUrl}
                    fileUrl={formData.ogImg}
                    onUpload={load}
                    id={formData.id}
                    isToken
                />
            )}
        </VStack>
    )
}
