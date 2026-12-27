'use client'

import { useEffect } from 'react'
import { getImageProps } from 'next/image'
import photos from '@/lib/photos.json'
import { SOLUTION_PHOTO_SIZES, ABOUT_PHOTO_SIZES } from '@/lib/photoSizes'

/** Photos at the top of the Solutions and About pages. */
const upNext = [
  { ...photos['lt-panel'], sizes: SOLUTION_PHOTO_SIZES },
  { ...photos['mcc-pcc-panel'], sizes: SOLUTION_PHOTO_SIZES },
  { ...photos['distribution-boards'], sizes: ABOUT_PHOTO_SIZES },
]

/** Once the current page has finished, quietly fetches the next pages' first photos. */
export default function PreloadPhotos() {
  useEffect(() => {
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }
    // Leave slow or data-saving connections alone
    if (connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? '')) return

    let timer: ReturnType<typeof setTimeout>
    const preload = () => {
      timer = setTimeout(() => {
        upNext.forEach(({ src, width, height, sizes }) => {
          const { props } = getImageProps({ src, width, height, sizes, alt: '' })
          const image = new Image()
          image.fetchPriority = 'low'
          image.sizes = props.sizes ?? ''
          image.srcset = props.srcSet ?? ''
        })
      }, 1000)
    }

    if (document.readyState === 'complete') preload()
    else window.addEventListener('load', preload, { once: true })

    return () => {
      window.removeEventListener('load', preload)
      clearTimeout(timer)
    }
  }, [])

  return null
}
