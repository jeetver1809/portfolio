import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Terminal, Code2, AlertCircle, Play, X } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const CodeTerminal = () => {
    const [mood, setMood] = useState('focused');
    const [roleIndex, setRoleIndex] = useState(0);
    const [projectIndex, setProjectIndex] = useState(0);

    const handleMoodClick = () => {
        if (mood === 'focused') {
            setMood('party');
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#60A5FA', '#34D399', '#FBBF24', '#F87171']
            });
            setTimeout(() => setMood('focused'), 5000);
        }
    };

    const handleRoleClick = () => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
    };

    const handleProjectClick = () => {
        setProjectIndex((prev) => (prev + 1) % projects.length);
    };

    const codeLines = [
        {
            line: 1,
            content: (
                <span>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">developer</span>{' '}
                    <span className="text-white">=</span>{' '}
                    <span className="text-orange-300">"Jeet Verma"</span>;
                </span>
            )
        },
        {
            line: 2,
            content: (
                <span>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">role</span>{' '}
                    <span className="text-white">=</span>{' '}
                    <span
                        className="text-green-400 cursor-pointer hover:underline hover:text-green-300 transition-colors bg-white/5 py-0.5 px-1 rounded select-none"
                        onClick={handleRoleClick}
                        title="Click to cycle roles"
                    >
                        "{roles[roleIndex]}"
                    </span>;
                </span>
            )
        },
        {
            line: 3,
            content: (
                <span>
                    <span className="text-purple-400">let</span>{' '}
                    <span className="text-blue-400">mood</span>{' '}
                    <span className="text-white">=</span>{' '}
                    <span
                        className={`cursor-pointer underline decoration-dashed transition-colors bg-white/5 py-0.5 px-1 rounded select-none ${mood === 'party' ? 'text-pink-400 hover:text-pink-300' : 'text-yellow-300 hover:text-yellow-100'}`}
                        onClick={handleMoodClick}
                        title="Click to toggle mood!"
                    >
                        "{mood}"
                    </span>;
                </span>
            )
        },
        {
            line: 4,
            content: (
                <span>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">currentFocus</span>{' '}
                    <span className="text-white">=</span>{' '}
                    <span
                        className="text-cyan-300 cursor-pointer hover:underline hover:text-cyan-200 transition-colors bg-white/5 py-0.5 px-1 rounded select-none"
                        onClick={handleProjectClick}
                        title="Click to see what else I'm working on"
                    >
                        "{projects[projectIndex]}"
                    </span>;
                </span>
            )
        },
        {
            line: 5,
            content: (
                <span>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">skills</span>{' '}
                    <span className="text-white">=</span>{' '}
                    <span className="text-blue-300">[</span>
                    {["React", "Node", "Native"].map((skill, i, arr) => (
                        <span key={skill} className="group relative cursor-default">
                            <span className="text-orange-300 hover:text-orange-200 transition-colors">{`"${skill}"`}</span>
                            {i < arr.length - 1 && <span className="text-white">, </span>}
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-gray-600 z-20 shadow-lg">
                                {skill === "Native" ? "React Native" : `${skill}.js`}
                            </span>
                        </span>
                    ))}
                    <span className="text-blue-300">]</span>;
                </span>
            )
        },
        {
            line: 6,
            content: (
                <span>
                    <span className="text-blue-400">console</span>.<span className="text-yellow-300">log</span>(<span className="text-orange-300">"Ready to collaborate!"</span>);
                </span>
            )
        },
    ];

    return (
        <Tilt
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            perspective={1000}
            scale={1.02}
            transitionSpeed={1500}
            glareEnable={true}
            glareMaxOpacity={0.1}
            glareColor="#ffffff"
            glarePosition="all"
            className="w-full max-w-2xl mx-auto z-10 rounded-3xl overflow-hidden"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full bg-[#1e1e1e] rounded-3xl overflow-hidden shadow-2xl border border-gray-800 font-mono text-sm md:text-base relative group/terminal"
            >
                {/* Terminal Header */}
                <div className="bg-[#2a2a2a] px-4 py-2 flex items-center justify-between border-b border-gray-700">
                    <div className="flex gap-2 group-hover/terminal:gap-3 transition-all duration-300">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff4b41] transition-colors shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffb016] transition-colors shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#1ebf35] transition-colors shadow-sm" />
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-xs select-none opacity-80 font-sans">
                        <Terminal size={12} />
                        <span>developer_profile.js</span>
                    </div>
                    <div className="flex items-center gap-2 opacity-50">
                        <Play size={10} className="fill-gray-400 text-gray-400" />
                    </div>
                </div>

                {/* Terminal Body */}
                <div className="p-4 md:p-6 text-gray-300 leading-relaxed overflow-x-auto">
                    <div className="flex flex-col gap-1 min-w-[300px]">
                        {codeLines.map((item, i) => (
                            <motion.div
                                key={item.line}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.1, duration: 0.3 }}
                                className="flex hover:bg-white/5 rounded px-2 -mx-2 transition-colors relative"
                            >
                                <span className="text-gray-600 select-none mr-4 w-6 text-right font-light text-xs py-[3px]">{item.line}</span>
                                <div className="whitespace-nowrap relative z-10">
                                    {item.content}
                                </div>
                            </motion.div>
                        ))}

                        {/* Blinking Cursor line */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="flex px-2 -mx-2 mt-1"
                        >
                            <span className="text-gray-600 select-none mr-4 w-6 text-right font-light text-xs py-[3px]">{codeLines.length + 1}</span>
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 1, repeat: Infinity, ease: "steps(2)" }}
                                className="inline-block w-2.5 h-5 bg-blue-400 translate-y-0.5"
                            />
                        </motion.div>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="bg-[#007acc] text-white/90 text-xs py-1.5 px-3 flex justify-between items-center select-none">
                    <div className="flex gap-4">
                        <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><Code2 size={12} /> master*</span>
                        <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><AlertCircle size={12} /> 0 problems</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="hidden sm:inline">Ln {codeLines.length + 1}, Col 1</span>
                        <span>UTF-8</span>
                        <span>JavaScript</span>
                    </div>
                </div>

                {/* Background Glow Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/10 blur-[90px] -z-10 rounded-full animate-pulse" />
            </motion.div>
        </Tilt>
    );
};

const roles = ["Full Stack Developer", "UI/UX Designer", "React Native Expert", "Problem Solver"];
const projects = ["Portfolio ", "E-commerce App", "AI Dashboard", "Coffee ☕"];

export default CodeTerminal;
