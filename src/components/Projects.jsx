import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowRight, HiX } from 'react-icons/hi';

const initialProjects = [
    {
        title: "AI-Powered Adaptive Learning Platform (GradeNext)",
        category: "EdTech System Architecture & AI",
        description: "An AI-driven learning platform that personalizes practice, revision, and testing for students, improving learning outcomes and engagement across grades.",
        details: "We designed and engineered GradeNext, a full-scale adaptive learning platform for school students. The system uses AI-driven logic to generate structured practice questions, weekly tests, and targeted revisions based on student performance. By integrating OpenAI-powered question generation with a Django backend, the platform analyzes success criteria, ratings (red/amber/green), and test history to dynamically adapt difficulty and topic focus. Automated workflows reduce manual content creation efforts by educators while helping students improve accuracy and confidence. A Redis-backed queue system ensures smooth performance during peak test hours, enabling real-time analytics, timers, and progress tracking without latency.",
        tech: ["React", "Django", "OpenAI API", "Redis"],
        image: "https://gradenext.com/_next/image?url=%2Fdashboard.png&w=1920&q=75"
    },
    {
        title: "Nexus – Intelligent Tutoring & Class Management System",
        category: "EdTech Platform Architecture & Automation",
        description: "A role-based tutoring management system that streamlines live classes, student tracking, and tutor operations, reducing administrative overhead and improving learning continuity.",
        details: "We architected Nexus as the operational backbone of the GradeNext ecosystem to manage tutors, students, classes, and academic workflows at scale. Built with a Django-based backend and a modern React frontend, Nexus enables superadmins and admins to schedule classes, assign tutors, track attendance, and monitor student performance across grades and subjects. Advanced filtering, pagination, and role-based access control ensure that each stakeholder—superadmin, admin, tutor, or student—interacts only with relevant data. Automated workflows reduce manual coordination, while Redis-backed caching and background processing handle peak-hour traffic during live sessions and assessments without performance degradation.",
        tech: ["React", "Django", "PostgreSQL", "Redis"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
        title: "Automated Content Ecosystem",
        category: "Automation System",
        description: "A headless CMS architecture that generates and distributes marketing content across 5 platforms automatically using AI agents.",
        details: "For a digital media agency, we built an 'Autonomous Content Engine'. It scrapes trending topics, generates articles using fine-tuned LLMs, and schedules posts via social media APIs. The system includes a human-in-the-loop approval interface built with React. This automation replaced the work equivalent of 3 full-time junior editors, allowing the team to focus on high-level strategy.",
        tech: ["Python", "FastAPI", "React", "Celery"],
        image: "https://static.semrush.com/blog/uploads/media/5a/79/5a79a0ebeb4881cf08678958226d765a/d3c6f74b3373027e36cf32a38989d43a/AD_4nXd4qtslMPgaQW0KkJ3bg888y-lFDdj2Q2SJUwVWt2aDqae0sGIecJvhipUY9-vuSDEPMauLVdpzqzxmJGxpIGHh3FsV7fXTiOGjo7ZEinznMhHKr2_9Ej1ehD_8LLXQVm744ywgmTz105vyJbypxbCQbKs.webp"
    }
];

const extraProjects = [
    {
        title: "FinTech Data Pipeline",
        category: "Data Engineering",
        description: "High-throughput financial data pipeline processing market ticks in real-time for algorithmic trading adjustments.",
        details: "Designed a fault-tolerant pipeline using Apache Kafka and Rust microservices. The system ingests 50k+ events/second, normalizing data for downstream analytics. Resulted in a 200ms reduction in trade execution latency.",
        tech: ["Rust", "Kafka", "PostgreSQL", "Docker"],
        image: "https://broscorp.net/wp-content/uploads/2024/05/financial-analytics-solutions-1024x491.jpg"
    },
    {
        title: "Telehealth Consultation Platform",
        category: "Web Platform",
        description: "Secure, HIPAA-compliant video consultation platform connecting patients with specialists worldwide.",
        details: "Built a WebRTC-based video solution with end-to-end encryption. Features include integrated scheduling, electronic health record (EHR) syncing, and automated billing. Scaled to support 500 concurrent sessions during peak hours.",
        tech: ["React", "WebRTC", "Node.js", "MongoDB"],
        image: "https://smartclinix.net/wp-content/uploads/2025/04/case-management-dashboard.jpg"
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [showAll, setShowAll] = useState(false);

    const displayedProjects = showAll ? [...initialProjects, ...extraProjects] : initialProjects;

    return (
        <section id="projects" className="py-24 bg-dark relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h2 className="text-base text-primary font-semibold tracking-wider uppercase mb-3">Selected Work</h2>
                        <h3 className="text-3xl md:text-5xl font-bold text-white">Engineered for Impact</h3>
                    </div>
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="hidden md:inline-flex items-center text-white border-b border-primary pb-1 hover:text-primary transition-colors cursor-pointer"
                    >
                        {showAll ? "Show Less" : "View All Projects"} <HiArrowRight className="ml-2" />
                    </button>
                </div>

                <div className="space-y-20">
                    {displayedProjects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group"
                        >
                            <div className={`relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-primary/20 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 z-10" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-80 md:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <div className="space-y-6">
                                <span className="text-primary font-medium tracking-wide text-sm uppercase">{project.category}</span>
                                <h4 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h4>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="px-3 py-1 bg-[#1a1a1a] border border-white/5 rounded-full text-xs md:text-sm text-gray-300">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div className="pt-4">
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="inline-flex items-center px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-primary/25"
                                    >
                                        View Case Study
                                        <HiArrowRight className="ml-2" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12 md:hidden">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="inline-block text-white border-b border-primary pb-1 hover:text-primary transition-colors cursor-pointer"
                    >
                        {showAll ? "Show Less" : "View All Projects"}
                    </button>
                </div>
            </div>

            {/* Case Study Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#111] max-w-3xl w-full rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-red-500 transition-colors z-50"
                            >
                                <HiX size={20} />
                            </button>

                            <div className="h-48 md:h-64 overflow-hidden relative">
                                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
                                <div className="absolute bottom-6 left-6 md:left-10">
                                    <span className="text-primary text-sm font-bold uppercase mb-2 block">{selectedProject.category}</span>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">{selectedProject.title}</h3>
                                </div>
                            </div>

                            <div className="p-6 md:p-10 space-y-6">
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-2">The Challenge & Solution</h4>
                                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                                        {selectedProject.details}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-white/5">
                                    <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Technologies Used</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.tech.map((t, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/5 text-primary border border-primary/20 rounded-md text-sm">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <a href="#contact" onClick={() => setSelectedProject(null)} className="inline-flex items-center px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20">
                                        Discuss Similar Project
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
