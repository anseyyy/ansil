"use client";
import React, { useEffect, useRef } from 'react'
import GridLines from '../grid/GridLines'

function Banner({
    bgImage,
    bgVideo,
    bgVideoMobile,
    children,
    className = '',
    style,
    fullHeight = false,
    height = null,
    columnWidths = null,
    borderColor = 'rgba(255,255,255,0.2)',
    bottomSlot,
}) {
    const sectionRef = useRef(null)
    const desktopVideoRef = useRef(null)
    const mobileVideoRef = useRef(null)

    useEffect(() => {
        if (!bgVideo && !bgVideoMobile) return
        const sectionEl = sectionRef.current
        if (!sectionEl) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                const videos = [desktopVideoRef.current, mobileVideoRef.current].filter(Boolean)
                videos.forEach((video) => {
                    if (entry.isIntersecting) {
                        video.play().catch(() => {})
                    } else {
                        video.pause()
                    }
                })
            },
            { threshold: 0.05 }
        )

        observer.observe(sectionEl)
        return () => observer.disconnect()
    }, [bgVideo, bgVideoMobile])

    const childArray = React.Children.toArray(children).slice(0, 4)

    const minHeight = fullHeight ? '100vh' : height || null

    const template = Array.isArray(columnWidths)
        ? columnWidths.join(' ')
        : 'repeat(4, minmax(0, 1fr))'

    return (
        <section
            ref={sectionRef}
            className={`relative w-full overflow-hidden site-banner container-padding-x ${className}`}
            style={{ ...(minHeight ? { minHeight, height: minHeight } : {}), boxSizing: 'border-box', ...style }}
        >
            {/* Background image */}
            {bgImage && (
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${bgImage})` }}
                    aria-hidden="true"
                />
            )}

            {/* Background video (pauses automatically when scrolled out of view) */}
            {bgVideo && (
                <video
                    ref={desktopVideoRef}
                    className={`banner-media ${bgVideoMobile ? 'hidden md:block' : ''}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                >
                    <source src={bgVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}

            {bgVideoMobile && (
                <video
                    ref={mobileVideoRef}
                    className="banner-media block md:hidden"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                >
                    <source src={bgVideoMobile} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}

            {/* Optional subtle overlay to make text/readability easier */}
            <div className="absolute inset-0 bg-black/10" aria-hidden="true" />

            {/* Reusable GridLines component overlay */}
            <GridLines className='hidden sm:block' columns={4} borderColor={borderColor} />

            {/* Content container (inside the image/video) */}
            <div className="relative z-10 h-full">
                <div
                    className="w-full h-full grid"
                    style={{ gridTemplateColumns: template }}
                >
                    {Array.from({ length: 4 }).map((_, idx) => {
                        const child = childArray[idx] ?? null

                        const contentWrapperStyle = {
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                            alignItems: 'stretch',
                            height: '100%',
                            paddingBottom: bottomSlot ? '5.5rem' : '3.5rem',
                            paddingTop: '2rem',
                            boxSizing: 'border-box',
                        }

                        return (
                            <div key={idx} className="px-4">
                                <div style={contentWrapperStyle}>
                                    {child}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Optional bottom slot anchored to the bottom of the banner */}
            {bottomSlot && (
                <div className="absolute left-0 right-0 bottom-0 container-padding-x z-20">
                    <div className="py-6">{bottomSlot}</div>
                </div>
            )}
        </section>
    )
}

export default Banner
