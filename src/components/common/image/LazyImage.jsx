"use client";
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function LazyImage({
    src,
    alt,
    fill = false,
    width,
    height,
    sizes = '100vw',
    priority = false,
    quality = 75,
    className = '',
    skeletonClassName = 'bg-[#161616]',
}) {
    const [loaded, setLoaded] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
        const frameId = requestAnimationFrame(() => {
            const img = imgRef.current;
            if (img && img.complete && img.naturalWidth > 0) {
                setLoaded(true);
            }
        });
        return () => cancelAnimationFrame(frameId);
    }, [src]);

    return (
        <>
            {!loaded && (
                <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none ${skeletonClassName}`}
                />
            )}
            <Image
                ref={imgRef}
                src={src}
                alt={alt}
                fill={fill}
                width={fill ? undefined : width}
                height={fill ? undefined : height}
                sizes={sizes}
                priority={priority}
                loading={priority ? undefined : 'lazy'}
                quality={quality}
                decoding="async"
                onLoad={() => setLoaded(true)}
                className={`${className} transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
        </>
    );
}
