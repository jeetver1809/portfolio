import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Download } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function ProjectCard({ project, index }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Auto-advance slides
    useEffect(() => {
        if (!project.images || project.images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
        }, 3000); // Change every 3 seconds

        return () => clearInterval(interval);
    }, [project.images]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="h-full"
        >
            <SpotlightCard
                className="group relative bg-white dark:bg-appDark-surface rounded-3xl overflow-hidden border border-gray-200 dark:border-appDark-border shadow-md hover:shadow-xl dark:hover:shadow-black/50 transition-all duration-500"
                spotlightColor="rgba(59, 130, 246, 0.1)"
            >
                <div className="grid md:grid-cols-2 gap-0">
                    <div className="bg-gray-50 dark:bg-gray-900/50 p-8 flex items-center justify-center group-hover:bg-blue-50/50 dark:group-hover:bg-blue-900/10 transition-colors">
                        {/* Placeholder for project image - In real implementation, use <img> */}
                        <div className="w-full aspect-video bg-gray-100 dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden relative transform group-hover:scale-105 transition-transform duration-500 border border-gray-100 dark:border-appDark-border group">

                            {/* Blurred Background Layer */}
                            <div
                                className="absolute inset-0 opacity-50 blur-xl scale-110 transition-opacity duration-500"
                                style={{
                                    backgroundImage: `url(${project.images && project.images.length > 0 ? project.images[currentImageIndex].url : ''})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            />

                            {/* Main Image (Contained) */}
                            <img
                                src={project.images && project.images.length > 0 ? project.images[currentImageIndex].url : ''}
                                alt={project.title}
                                className="w-full h-full object-contain relative z-10 transition-transform duration-500"
                            />

                            {/* Caption Overlay - Enhanced Contrast */}
                            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-30 transition-opacity duration-300">
                                <p className="text-white text-sm font-semibold text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] tracking-wide">
                                    {project.images && project.images.length > 0 ? project.images[currentImageIndex].caption : ''}
                                </p>
                            </div>

                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 pointer-events-none z-20" />
                        </div>
                    </div>

                    <div className="p-8 md:p-10 flex flex-col justify-center">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {project.title}
                            </h3>
                            <div className="flex gap-3">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="p-2 bg-gray-50 dark:bg-appDark-bg rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                                        title="View Code"
                                    >
                                        <Github size={20} />
                                    </a>
                                )}
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="p-2 bg-gray-50 dark:bg-appDark-bg rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                                        title={project.demo.includes('expo.dev') ? "Download App" : "Live Demo"}
                                    >
                                        {project.demo.includes('expo.dev') ? <Download size={20} /> : <ArrowUpRight size={20} />}
                                    </a>
                                )}
                            </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                            {project.description}
                        </p>

                        <div className="mb-6">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-200 mb-2">Key Features</h4>
                            <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                                {project.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tech.map((tech) => (
                                <span key={tech} className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-appDark-bg text-gray-600 dark:text-gray-300 rounded-full border border-gray-200 dark:border-appDark-border">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </SpotlightCard>
        </motion.div>
    );
}
