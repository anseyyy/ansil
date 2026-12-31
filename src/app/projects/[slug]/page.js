import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import LazyImage from '@/components/common/image/LazyImage'
import { PROJECTS, getProjectBySlug } from '@/data/projects'

export async function generateMetadata({ params }) {
    const slug = (await params).slug
    const project = getProjectBySlug(slug)
    if (!project) return {}
    return {
        title: project.metaTitle,
        description: project.metaDesc
    }
}

export async function generateStaticParams() {
    return PROJECTS.map((project) => ({
        slug: project.slug
    }))
}

export default async function ProjectSlugPage({ params }) {
    const slug = (await params).slug
    const projectIndex = PROJECTS.findIndex((p) => p.slug === slug)
    const project = PROJECTS[projectIndex]

    if (!project) {
        notFound()
    }

    const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

    return (
        <div
            className="w-full min-h-screen bg-[#0a0a0a] text-white pt-36 sm:pt-40"
            style={{ fontFamily: 'var(--font-inter), var(--font-geist-sans), sans-serif' }}
        >
            <article className="w-full container-padding-x pt-4 md:pt-8 pb-24 md:pb-28">
                {/* Back navigation */}
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#ff4b36] transition-colors mb-5"
                >
                    <FiArrowLeft className="w-4 h-4 shrink-0" />
                    <span>All projects</span>
                </Link>

                {/* Hero Title & Lead Summary */}
                <div className="max-w-[850px] mb-10 md:mb-14">
                    <h1
                        className="text-[clamp(2.5rem,6.5vw,5rem)] font-semibold tracking-[-0.045em] leading-[1.05] text-white mt-1 mb-5"
                        style={{ fontFamily: 'var(--font-instrument-sans), var(--font-geist-sans), sans-serif' }}
                    >
                        {project.title}
                    </h1>
                    <p className="max-w-[700px] text-base sm:text-lg md:text-[19px] leading-[1.6] text-white/60">
                        {project.summary}
                    </p>
                </div>

                {/* 4-Column Horizontal Metadata Strip */}
                <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 border-t border-white/10 pt-6">
                    <div>
                        <dt className="text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#ff4b36] mb-1.5">
                            Year
                        </dt>
                        <dd className="text-sm sm:text-base text-white">
                            {project.year}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#ff4b36] mb-1.5">
                            Role
                        </dt>
                        <dd className="text-sm sm:text-base text-white">
                            {project.role}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#ff4b36] mb-1.5">
                            Client
                        </dt>
                        <dd className="text-sm sm:text-base text-white">
                            {project.client}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#ff4b36] mb-1.5">
                            Stack
                        </dt>
                        <dd className="text-sm sm:text-base text-white">
                            {project.stack}
                        </dd>
                    </div>
                </dl>

                {/* Full-Width Hero Mockup Image (clean single-image fill) */}
                <div className={`relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[20px] md:rounded-[28px] overflow-hidden border border-white/10 shadow-2xl ${project.surfaceBg || 'bg-[#121212]'}`}>
                    <div className={`relative w-full h-full ${project.containImage ? 'p-4 sm:p-8' : ''}`}>
                        <div className="relative w-full h-full">
                            <LazyImage
                                key={project.image}
                                src={project.image}
                                alt={`${project.title} mockup`}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 1200px"
                                skeletonClassName={project.containImage ? 'bg-black/[0.04]' : 'bg-[#161616]'}
                                className={`object-center ${project.containImage ? 'object-contain' : 'object-cover'}`}
                            />
                        </div>
                    </div>
                </div>

                {/* Centered Editorial Body Sections */}
                <div className="max-w-[680px] mx-auto my-12 md:my-20 grid gap-12">
                    {project.sections.map((section) => (
                        <section key={section.heading}>
                            <h2
                                className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold tracking-[-0.035em] leading-[1.12] text-white"
                                style={{ fontFamily: 'var(--font-instrument-sans), var(--font-geist-sans), sans-serif' }}
                            >
                                {section.heading}
                            </h2>
                            <p className="mt-4 text-base leading-[1.7] text-white/75">
                                {section.body}
                            </p>
                        </section>
                    ))}

                    {/* Full-Width Pill Primary CTA Button in Brand Accent */}
                    <a
                        href="#contact"
                        className="w-full min-h-[48px] px-7 py-3 rounded-full bg-[#ff4b36] hover:bg-[#e53e2a] text-white text-xs sm:text-sm font-bold uppercase tracking-widest leading-normal inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <span>Discuss a project</span>
                        <FiArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                </div>

                {/* Next Case Study Navigation */}
                <div className="pt-12 border-t border-white/10">
                    <p className="text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#ff4b36]">
                        Next case study
                    </p>
                    <Link
                        href={`/projects/${nextProject.slug}`}
                        className="group inline-flex items-center gap-3 mt-4"
                    >
                        <h2
                            className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold tracking-[-0.035em] leading-[1.12] text-white group-hover:text-[#ff4b36] transition-colors"
                            style={{ fontFamily: 'var(--font-instrument-sans), var(--font-geist-sans), sans-serif' }}
                        >
                            {nextProject.title}
                        </h2>
                        <FiArrowUpRight className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 shrink-0 text-white group-hover:text-[#ff4b36] transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                </div>
            </article>
        </div>
    )
}
