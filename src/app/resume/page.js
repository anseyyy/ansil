import React from 'react'
import { FiDownload, FiArrowUpRight } from 'react-icons/fi'
import LazyImage from '@/components/common/image/LazyImage'
import GridLines from '@/components/common/grid/GridLines'

export const metadata = {
    title: 'Resume | Ahamed Ansil P A',
    description: 'Full Stack Developer Resume for Ahamed Ansil P A (React.js, Next.js, Node.js, Express.js, MongoDB).',
}

export default function ResumePage() {
    return (
        <div className="w-full min-h-screen bg-[#0a0a0a] text-white relative overflow-x-hidden">
            {/* Grid lines background spanning the entire scrolling layout height */}
            <div className="absolute inset-y-0 left-0 right-0 pointer-events-none z-0">
                <GridLines columns={4} borderColor="rgba(255, 255, 255, 0.05)" />
            </div>

            {/* Main scrollable content container */}
            <div className="relative z-10 container-padding-x pt-36 pb-32">

                <div className="w-full grid grid-cols-4 gap-8 md:gap-12">

                    {/* Column 1: Profile Photo, Name, Contact, and Resume Download */}
                    <div className="col-span-4 md:col-span-1 flex flex-col gap-6 select-none">
                        {/* Neat Profile Image */}
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#121212] shadow-2xl">
                            <LazyImage
                                src="/images/ansilheaderimage.png"
                                alt="Ahamed Ansil P A"
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 25vw"
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>

                        <div>
                            <h1 className="text-xl md:text-2xl font-black uppercase tracking-tighter text-white leading-tight">
                                Ahamed Ansil P A
                            </h1>
                            <p className="text-[#ff4b36] font-mono text-xs uppercase tracking-widest mt-2 font-bold">
                                Full Stack Developer
                            </p>
                        </div>

                        {/* Download PDF Button */}
                        <a
                            href="/Ahamed_Ansil_PA_Resume.pdf"
                            download="Ahamed_Ansil_PA_Resume.pdf"
                            className="w-full py-3.5 px-5 rounded-full bg-[#ff4b36] hover:bg-[#e53e2a] text-white text-[11px] font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <FiDownload className="w-4 h-4 shrink-0" />
                            <span>Download Resume PDF</span>
                        </a>

                        <div className="flex flex-col gap-4 text-[10px] md:text-xs tracking-wider">
                            <div>
                                <h4 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono mb-1">Email</h4>
                                <a href="mailto:ahamedansilpa@gmail.com" className="text-white hover:text-[#ff4b36] transition-colors font-medium">
                                    ahamedansilpa@gmail.com
                                </a>
                            </div>
                            <div>
                                <h4 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono mb-1">Phone</h4>
                                <a href="tel:+918589957733" className="text-white hover:text-[#ff4b36] transition-colors font-medium">
                                    +91 85899 57733
                                </a>
                            </div>
                            <div>
                                <h4 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono mb-1">Location</h4>
                                <p className="text-white/80 font-medium">Kozhikode / Malappuram, Kerala, India</p>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Technical Skills */}
                    <div className="col-span-4 md:col-span-1 flex flex-col gap-6 select-none">
                        <div>
                            <h4 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono mb-3">Technical Skills</h4>
                            <div className="flex flex-col gap-5 text-[10px] md:text-xs text-white/80 font-bold uppercase tracking-wider">
                                <div>
                                    <span className="text-[8px] text-[#ff4b36] font-mono block mb-1">/ Frontend</span>
                                    <p className="leading-relaxed">React.js, Next.js, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3</p>
                                </div>
                                <div>
                                    <span className="text-[8px] text-[#ff4b36] font-mono block mb-1">/ Backend & DB</span>
                                    <p className="leading-relaxed">Node.js, Express.js, REST APIs, JWT Auth, MongoDB, PostgreSQL, Socket.IO, BullMQ & Redis</p>
                                </div>
                                <div>
                                    <span className="text-[8px] text-[#ff4b36] font-mono block mb-1">/ Tools & Architecture</span>
                                    <p className="leading-relaxed">Clean Architecture, Git, GitHub, Postman, Figma, VS Code</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: Summary & Detailed Work Experience */}
                    <div className="col-span-4 md:col-span-1 flex flex-col gap-8">
                        {/* Summary */}
                        <div className="select-none">
                            <h4 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono mb-2">Professional Summary</h4>
                            <p className="text-xs md:text-sm font-extrabold text-white uppercase tracking-wider leading-relaxed">
                                Frontend / Full-Stack Developer specializing in React.js, Next.js, and the MERN stack, with hands-on experience building scalable web applications and responsive websites.
                            </p>
                        </div>

                        {/* Work Experience */}
                        <div className="flex flex-col gap-6 select-none">
                            <h3 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono">Work Experience</h3>
                            <div className="flex flex-col gap-6">
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-wider text-white">Web Developer</h4>
                                    <p className="text-[9px] text-[#ff4b36] uppercase tracking-widest font-mono font-bold mt-0.5">Feb 2026 to Present / Phew Interactive LLP</p>
                                    <p className="text-[9px] text-white/40 uppercase tracking-widest font-mono mt-0.5">Kozhikode, Kerala</p>
                                    <ul className="text-[10px] text-white/60 lowercase font-medium tracking-wide mt-2.5 flex flex-col gap-1.5 list-disc pl-3">
                                        <li>develop scalable and responsive web applications using React.js, JavaScript, Next.js, and Tailwind CSS.</li>
                                        <li>build reusable components and maintain clean, modular frontend code.</li>
                                        <li>convert Figma designs into pixel-accurate responsive interfaces for desktop and mobile.</li>
                                        <li>integrate REST APIs and backend services to build dynamic web functionality.</li>
                                        <li>optimize application performance and resolve cross-device UI responsiveness issues.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: Education & Links */}
                    <div className="col-span-4 md:col-span-1 flex flex-col justify-between h-full gap-8 select-none">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-5">
                                <h3 className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-mono">Education & Training</h3>
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-wider text-white">University of Calicut</h4>
                                    <p className="text-[9px] text-[#ff4b36] uppercase tracking-widest font-mono font-bold mt-0.5">2022 to 2025</p>
                                    <p className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold mt-1.5 leading-relaxed">
                                        Bachelor of Science (B.Sc.) in Computer Science
                                    </p>
                                </div>
                                <div className="border-t border-white/5 pt-4">
                                    <h4 className="text-xs font-black uppercase tracking-wider text-white font-mono">Luminar Technolab</h4>
                                    <p className="text-[9px] text-[#ff4b36] uppercase tracking-widest font-mono font-bold mt-0.5">May 2025 to Dec 2025</p>
                                    <p className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold leading-relaxed mt-1">
                                        Full Stack Development (MERN Stack)
                                    </p>
                                    <ul className="text-[10px] text-white/60 lowercase font-medium tracking-wide mt-2 flex flex-col gap-1.5 list-disc pl-3">
                                        <li>built full-stack applications using Node.js, Express.js, React, and MongoDB.</li>
                                        <li>implemented authentication, RBAC, real-time Socket.IO communication, and third-party APIs.</li>
                                        <li>practiced Clean Architecture, Dependency Injection, Git collaboration, and code optimization.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2.5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/80 mt-12">
                            <a href="https://linkedin.com/in/ahamedansil" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff4b36] transition-colors inline-flex items-center gap-1.5">
                                <span>/ LinkedIn Profile</span>
                                <FiArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                            <a href="https://github.com/anseyyy" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff4b36] transition-colors inline-flex items-center gap-1.5">
                                <span>/ GitHub Repository</span>
                                <FiArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
