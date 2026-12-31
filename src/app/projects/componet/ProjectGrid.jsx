import React from 'react'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '@/data/projects'

export default function ProjectGrid({ limit = null, showViewAll = false }) {
    const visibleProjects = typeof limit === 'number' ? PROJECTS.slice(0, limit) : PROJECTS

    return (
        <div
            className="w-full container-padding-x"
            style={{ fontFamily: 'var(--font-inter), var(--font-geist-sans), sans-serif' }}
        >
            {/* Editorial section heading aligned to the site's 4-column grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-0 items-end mb-10 md:mb-12">
                <div className="md:col-span-2">
                    <p className="text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#ff4b36] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#ff4b36] inline-block" />
                        Selected work
                    </p>
                    <h2
                        className="mt-3 text-3xl sm:text-4xl md:text-[44px] font-semibold tracking-[-0.035em] leading-[1.1] text-white"
                        style={{ fontFamily: 'var(--font-instrument-sans), var(--font-geist-sans), sans-serif' }}
                    >
                        Recent case studies.
                    </h2>
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <p className="max-w-[420px] text-sm sm:text-base leading-[1.65] text-white/50">
                        Full-stack systems, product interfaces, and web platforms built for teams and everyday users.
                    </p>
                    <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-white/40 shrink-0">
                        {String(visibleProjects.length).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')} Projects
                    </span>
                </div>
            </div>

            {/* Single-column full-width showcase stack */}
            <div className="flex flex-col gap-6 md:gap-8">
                {visibleProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>

            {/* View all projects CTA on home preview */}
            {showViewAll && (
                <div className="mt-10 md:mt-12 flex justify-center">
                    <Link
                        href="/projects"
                        className="min-h-[48px] px-8 py-3 rounded-full bg-[#ff4b36] hover:bg-[#e53e2a] text-white text-xs sm:text-sm font-bold uppercase tracking-widest inline-flex items-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <span>View all projects</span>
                        <FiArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                </div>
            )}
        </div>
    )
}
