import { Editor } from '@tinymce/tinymce-react'

// TinyMCE so the global var exists
// eslint-disable-next-line no-unused-vars
import tinymce from 'tinymce/tinymce'
// DOM model
import 'tinymce/models/dom/model'
// Theme
import 'tinymce/themes/silver'
// Toolbar icons
import 'tinymce/icons/default'
// Editor styles
import 'tinymce/skins/ui/oxide/skin.min.css'

// importing the plugin js.
// if you use a plugin that is not listed here the editor will fail to load
import 'tinymce/plugins/advlist'
import 'tinymce/plugins/anchor'
import 'tinymce/plugins/autolink'
import 'tinymce/plugins/autoresize'
import 'tinymce/plugins/autosave'
import 'tinymce/plugins/charmap'
import 'tinymce/plugins/code'
import 'tinymce/plugins/codesample'
import 'tinymce/plugins/directionality'
import 'tinymce/plugins/emoticons'
import 'tinymce/plugins/fullscreen'
import 'tinymce/plugins/help'
import 'tinymce/plugins/image'
import 'tinymce/plugins/importcss'
import 'tinymce/plugins/insertdatetime'
import 'tinymce/plugins/link'
import 'tinymce/plugins/lists'
import 'tinymce/plugins/media'
import 'tinymce/plugins/nonbreaking'
import 'tinymce/plugins/pagebreak'
import 'tinymce/plugins/preview'
import 'tinymce/plugins/quickbars'
import 'tinymce/plugins/save'
import 'tinymce/plugins/searchreplace'
import 'tinymce/plugins/table'
import 'tinymce/plugins/template'
import 'tinymce/plugins/visualblocks'
import 'tinymce/plugins/visualchars'
import 'tinymce/plugins/wordcount'

// importing plugin resources
import 'tinymce/plugins/emoticons/js/emojis'

// Content styles, including inline UI like fake cursors
/* eslint import/no-webpack-loader-syntax: off */
import contentCss from '!!raw-loader!tinymce/skins/content/default/content.min.css'
import contentUiCss from '!!raw-loader!tinymce/skins/ui/oxide/content.min.css'
import axios from 'axios'

export default function BundledEditor(props) {
    const { init, ...rest } = props
    // note that skin and content_css is disabled to avoid the normal
    // loading process and is instead loaded as a string via content_style

    const example_image_upload_handler = (blobInfo, progress) =>
        new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest()
            xhr.withCredentials = false
            xhr.open('POST', '/api/admin/news-item/text/upload/image')
            xhr.setRequestHeader('Authorization', 'Bearer ' + localStorage.getItem('token'))
            xhr.upload.onprogress = (e) => {
                progress((e.loaded / e.total) * 100)
            }

            xhr.onload = () => {
                if (xhr.status === 403) {
                    reject({ message: 'HTTP Error: ' + xhr.status, remove: true })
                    return
                }

                if (xhr.status < 200 || xhr.status >= 300) {
                    reject('HTTP Error: ' + xhr.status)
                    return
                }

                const json = JSON.parse(xhr.responseText)

                if (!json || typeof json.location != 'string') {
                    reject('Invalid JSON: ' + xhr.responseText)
                    return
                }

                resolve(json.location)
            }

            xhr.onerror = () => {
                reject('Image upload failed due to a XHR Transport error. Code: ' + xhr.status)
            }

            const formData = new FormData()
            formData.append('file', blobInfo.blob(), blobInfo.filename())

            xhr.send(formData)
        })

    return (
        <Editor
            init={{
                ...init,
                skin: false,
                content_css: false,
                content_style: [contentCss, contentUiCss, init.content_style || ''].join('\n'),
                images_upload_handler: example_image_upload_handler,
                file_picker_types: 'media',
                file_picker_callback: function (callback, value, meta) {
                    /* Provide file and text for the link dialog */
                    // if (meta.filetype === 'file') {
                    //   callback('https://www.google.com/logos/google.jpg', { text: 'My text' });
                    // }

                    /* Provide image and alt text for the image dialog */
                    // if (meta.filetype === 'image') {
                    //   callback('https://www.google.com/logos/google.jpg', { alt: 'My alt text' });
                    // }

                    /* Provide alternative source and posted for the media dialog */
                    if (meta.filetype === 'media') {
                        let input = document.createElement('input')
                        input.type = 'file'
                        input.accept = 'video/mp4,video/*'
                        input.onchange = async (e) => {
                            const formData = new FormData()
                            formData.append('file', e.target.files[0])

                            await axios
                                .post('/api/admin/news-item/text/upload/video', formData, {
                                    headers: { Authorization: `bearer ${props.authToken}` },
                                })
                                .then((res) => {
                                    callback(res.data.location, { width: '100%', height: 'auto' })
                                })
                                .catch((err) => console.error('file upload error in news', err))
                            input.remove()
                        }
                        input.click()
                        console.log(input)
                    }
                },
                images_upload_base_path: '/',
                relative_urls: false,
            }}
            {...rest}
        />
    )
}
