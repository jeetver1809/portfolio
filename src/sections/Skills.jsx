import React from 'react';
import { motion } from 'framer-motion';
import {
    Code, Layout, Smartphone, Server, Database, Cloud, Terminal, GitBranch, Globe,
    Monitor, Layers, AppWindow, Lock, HardDrive, Network, Cpu, Command, Settings
} from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';

const skillsData = [
    {
        category: 'Frontend',
        items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'React Native', 'Framer Motion', 'Redux'],
        icons: [
            { Icon: Code, delay: 0, x: 20, y: 20, size: 40 },
            { Icon: Layout, delay: 2, x: 220, y: 40, size: 30 },
            { Icon: Smartphone, delay: 4, x: 50, y: 140, size: 35 },
            { Icon: Monitor, delay: 1, x: 140, y: 20, size: 32 },
            { Icon: Layers, delay: 3, x: 240, y: 120, size: 38 },
            { Icon: AppWindow, delay: 5, x: 20, y: 100, size: 28 }
        ]
    },
    {
        category: 'Backend',
        items: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'REST APIs', 'Java', 'Python', 'C'],
        icons: [
            { Icon: Server, delay: 1, x: 30, y: 20, size: 40 },
            { Icon: Database, delay: 3, x: 200, y: 80, size: 35 },
            { Icon: Cloud, delay: 5, x: 50, y: 130, size: 30 },
            { Icon: Lock, delay: 0.5, x: 150, y: 30, size: 32 },
            { Icon: HardDrive, delay: 2.5, x: 250, y: 140, size: 36 },
            { Icon: Network, delay: 4.5, x: 10, y: 90, size: 28 }
        ]
    },
    {
        category: 'Tools & DevOps',
        items: ['Git', 'GitHub', 'Vite', 'Expo', 'VS Code','npm'],
        icons: [
            { Icon: Terminal, delay: 0.5, x: 180, y: 20, size: 35 },
            { Icon: GitBranch, delay: 2.5, x: 30, y: 110, size: 40 },
            { Icon: Globe, delay: 4.5, x: 120, y: 140, size: 30 },
            { Icon: Cpu, delay: 1.5, x: 50, y: 30, size: 34 },
            { Icon: Command, delay: 3.5, x: 240, y: 80, size: 28 },
            { Icon: Settings, delay: 5.5, x: 20, y: 180, size: 32 }
        ]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-white dark:bg-appDark-bg transition-colors duration-300">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">Expertise</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">Technical Skills</h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillsData.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <SpotlightCard
                                className="h-full bg-white dark:bg-appDark-surface p-8 rounded-2xl border border-gray-200 dark:border-appDark-border shadow-md hover:shadow-xl dark:hover:shadow-black/50 transition-all duration-300 group"
                                spotlightColor="rgba(59, 130, 246, 0.15)" // Blue glow
                            >
                                {/* Flying Background Icons */}
                                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                                    {skillGroup.icons.map(({ Icon, delay, x, y, size }, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute text-gray-300 dark:text-gray-700 opacity-70 dark:opacity-25"
                                            style={{ left: x, top: y }}
                                            animate={{
                                                y: [0, -15, 0],
                                                rotate: [0, 5, -5, 0],
                                                scale: [1, 1.1, 1]
                                            }}
                                            transition={{
                                                duration: 5,
                                                delay: delay,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                        >
                                            <Icon size={size} />
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white border-b border-gray-200 dark:border-appDark-border pb-2 inline-block">
                                        {skillGroup.category}
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {skillGroup.items.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-4 py-2 bg-white/80 dark:bg-appDark-bg/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg border border-gray-100 dark:border-appDark-border shadow-sm group-hover:border-blue-200 dark:group-hover:border-blue-900/50 transition-colors"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
