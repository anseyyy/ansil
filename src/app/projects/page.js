import React from 'react'
import ProjectGrid from '@/app/projects/componet/ProjectGrid'

export const metadata = {
    title: 'Projects | Ahamed Ansil P A',
    description: 'Selected full-stack projects and product case studies by Ahamed Ansil P A.',
}

export default function ProjectsPage() {
    return (
        <div className="w-full min-h-screen bg-[#0a0a0a] text-white pt-32 md:pt-40 pb-24">
            <ProjectGrid />
        </div>
    )
}
