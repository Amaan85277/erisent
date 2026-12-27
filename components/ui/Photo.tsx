import Image, { type ImageProps } from 'next/image'
import photos from '@/lib/photos.json'

export type PhotoName = keyof typeof photos

interface PhotoData {
  src: string
  width: number
  height: number
  blurDataURL?: string
}

type PhotoProps = Omit<ImageProps, 'src' | 'width' | 'height' | 'placeholder' | 'blurDataURL'> & {
  name: PhotoName
}

/** A photo from /photos, with a blurred preview shown until it arrives. */
export default function Photo({ name, alt, ...props }: PhotoProps) {
  const { src, width, height, blurDataURL }: PhotoData = photos[name]

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      {...(props.fill ? {} : { width, height })}
      {...(blurDataURL ? { placeholder: 'blur', blurDataURL } : {})}
    />
  )
}
