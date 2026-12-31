import React from 'react'
import Link from 'next/link'
import LazyImage from '@/components/common/image/LazyImage'

export default function ProjectCard({ project }) {
    const { slug, title, shortTitle, year, listingScope, image, containImage, surfaceBg } = project

    return (
        <Link
            href={`/projects/${slug}`}
            className={`group relative block w-full aspect-[4/3] sm:aspect-[16/10] rounded-[20px] md:rounded-[28px] overflow-hidden border border-white/10 hover:border-[#ff4b36]/60 transition-colors duration-200 ${surfaceBg || 'bg-[#121212]'}`}
        >
            <div className={`relative w-full h-full ${containImage ? 'px-6 pt-6 pb-20 sm:pb-24' : ''}`}>
                <div className="relative w-full h-full">
                    <LazyImage
                        src={image}
                        alt={`${title} mockup`}
                        fill
                        sizes="(max-width: 768px) 100vw, 1200px"
                        skeletonClassName={containImage ? 'bg-black/[0.04]' : 'bg-[#161616]'}
                        className={`object-center ${containImage ? 'object-contain' : 'object-cover'}`}
                    />
                </div>
            </div>

            {/* Bottom darkening gradient for overlay contrast */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: containImage
                        ? 'linear-gradient(to bottom, transparent 70%, rgba(10, 10, 10, 0.2) 100%)'
                        : 'linear-gradient(to bottom, transparent 58%, rgba(0, 0, 0, 0.55) 100%)'
                }}
            />

            {/* Floating dark bottom bar */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-[16px] md:rounded-[20px] px-4 py-3 sm:px-6 sm:py-4 bg-[#0a0a0a]/90 border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                <h3
                    className="text-base sm:text-lg md:text-2xl font-semibold tracking-[-0.03em] leading-tight text-white group-hover:text-[#ff4b36] transition-colors"
                    style={{ fontFamily: 'var(--font-instrument-sans), var(--font-geist-sans), sans-serif' }}
                >
                    {shortTitle || title}
                </h3>

                <p className="text-[11px] sm:text-xs font-mono text-white/75 flex items-center gap-2 shrink-0">
                    <span>{year}</span>
                    <span className="text-[#ff4b36]">·</span>
                    <span>{listingScope}</span>
                </p>
            </div>
        </Link>
    )
}
