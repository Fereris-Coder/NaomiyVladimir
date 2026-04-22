import React from 'react';

/**
 * FloralPhotoFrame
 * Wraps an image with the calibrated floral top/bottom frame.
 * The florals overlap the image border by a fixed amount (-10.75rem)
 * creating an organic frame effect.
 *
 * Props:
 *   src       - image source
 *   alt       - image alt text
 *   aspectRatio - Tailwind aspect class e.g. "aspect-[3/4]" (default)
 *   objectPosition - Tailwind object-position e.g. "object-[50%_25%]" (default)
 *   className - extra classes for the outer wrapper
 */
export default function FloralPhotoFrame({
    src,
    alt = 'Photo',
    aspectRatio = 'aspect-[3/4]',
    objectPosition = 'object-[50%_25%]',
    className = '',
}) {
    return (
        <div className={`relative w-full overflow-visible ${className}`}>


            {/* The Photo */}
            <img
                src={src}
                alt={alt}
                className={`relative z-10 w-full ${aspectRatio} object-cover ${objectPosition} block`}
            />

        </div>
    );
}
