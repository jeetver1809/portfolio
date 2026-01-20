import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import MagneticWrapper from '../components/MagneticWrapper';
import CodeTerminal from '../components/CodeTerminal';

const TypewriterText = ({ text }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % text.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [text.length]);

    return (
        <AnimatePresence mode="wait">
            <motion.span
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="block"
            >
                {text[index]}
            </motion.span>
        </AnimatePresence>
    );
};



export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 overflow-hidden relative dark:bg-appDark-bg transition-colors duration-300">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-blue-50 dark:bg-blue-900/10 rounded-bl-full opacity-50 blur-3xl transform translate-x-1/2 -translate-y-1/2 transition-colors duration-300"></div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-6">
                        👋 Welcome to my portfolio
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 dark:text-white">
                        I Build{' '}
                        <span className="text-blue-600 dark:text-blue-400 inline-block min-w-[280px]">
                            <TypewriterText text={["Fast Web Apps", "Mobile Applications", "Scalable Systems", "Secure APIs"]} />
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
                        Hi, I'm Jeet Verma. A Full-Stack & App Developer passionate about crafting clean, modern, and production-ready solutions for real-world problems.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <MagneticWrapper>
                            <a
                                href="#projects"
                                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 dark:shadow-blue-900/20 flex items-center justify-center gap-2 group"
                            >
                                View Projects
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </MagneticWrapper>

                        <MagneticWrapper>
                            <a
                                href="#contact"
                                className="px-8 py-4 bg-white dark:bg-appDark-surface text-gray-800 dark:text-gray-200 border-2 border-gray-100 dark:border-appDark-border rounded-xl font-medium hover:border-blue-200 dark:hover:border-blue-800 hover:text-blue-600 dark:hover:text-blue-400 transition-all flex items-center justify-center gap-2"
                            >
                                Hire Me
                            </a>
                        </MagneticWrapper>
                    </div>
                </motion.div>

                {/* Interactive Code Terminal */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden md:block z-10"
                >
                    <CodeTerminal />
                    {/* Background blob behind terminal */}
                    <div className="absolute top-10 -right-4 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
                </motion.div>
            </div>
        </section>
    );
}
