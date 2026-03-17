import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Cpu, Coffee, Zap, Database, Layout, Server, Terminal, Briefcase, Users, Clock } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import aboutAvatar from '../images/about_avtaar.png';
import resumePDF from '../resume/jeetPortfolio.pdf';

const TechItem = ({ icon: Icon, label }) => (
    <div className="flex flex-col items-center justify-center p-2 bg-white/5 rounded-lg border border-white/10 hover:border-blue-500/50 transition-colors">
        <Icon size={20} className="text-blue-400 mb-1" />
        <span className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</span>
    </div>
);

export default function About() {
    return (
        <section id="about" className="py-24 bg-surface dark:bg-appDark-bg transition-colors duration-300 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Narrative */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <span className="h-px w-8 bg-blue-500"></span>
                            <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">Identity & Stats</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
                            More Than Just <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Syntax & Logic</span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-lg">
                            I'm Jeet Verma, a <span className="text-blue-500 font-semibold">Level 2 Full Stack & Android Developer</span> based in the digital realm.
                            My passion lies in crafting digital experiences that live on the intersection of beautiful design and robust engineering.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                            When I'm not debugging race conditions or optimizing render cycles, you can find me exploring new tech stacks,
                            contributing to open source, or refueling my mana bar with high-quality caffeine.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href={resumePDF}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2"
                            >
                                <Terminal size={18} />
                                View Resume
                            </a>

                        </div>
                    </motion.div>

                    {/* Right Column: Bento Grid */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4 auto-rows-[120px]">

                            {/* Card 1: Main Stats - Spans 2 cols */}
                            <Tilt
                                tiltMaxAngleX={5}
                                tiltMaxAngleY={5}
                                scale={1.02}
                                className="col-span-2 row-span-2 rounded-3xl overflow-hidden"
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="h-full bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-800 p-6 flex flex-col justify-between relative group"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex gap-4 items-center">
                                            <div className="w-32 h-32 rounded-full bg-amber-500/10 border-2 border-amber-500/30 overflow-hidden relative shadow-lg shadow-amber-500/20">
                                                <img
                                                    src={aboutAvatar}
                                                    alt="Avatar"
                                                    className="w-full h-full object-cover object-[50%_25%]"
                                                />
                                            </div>
                                            <div>
                                                <h3 className="text-gray-500 text-sm font-mono uppercase tracking-wider mb-1">Character Class</h3>
                                                <div className="text-2xl font-bold text-gray-900 dark:text-white">Full Stack & Android Architect</div>
                                            </div>
                                        </div>
                                        <div className="p-2 bg-blue-500/10 rounded-lg">
                                            <Cpu className="text-blue-500 animate-pulse" size={24} />
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <div className="mt-2 text-sm text-blue-500 font-mono flex justify-between">
                                            <span>Lvl. 2</span>
                                            <span>3,450 XP</span>
                                        </div>

                                        {/* XP Bar */}
                                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mt-2 overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '65%' }}
                                                transition={{ duration: 1.5, delay: 0.5 }}
                                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                                            />
                                        </div>
                                        <div className="text-xs text-gray-400 mt-1 text-right">65% to Lvl. 3</div>
                                    </div>
                                </motion.div>
                            </Tilt>

                            {/* Card 2: Stats Vertical List */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                viewport={{ once: true }}
                                className="col-span-1 row-span-2 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-800 rounded-3xl p-5"
                            >
                                <div className="h-full flex flex-col justify-between">
                                    <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors group cursor-default">
                                        <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                            <Briefcase size={22} />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold dark:text-white group-hover:text-blue-400 transition-colors">10+</div>
                                            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Projects Completed</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors group cursor-default">
                                        <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                                            <Users size={22} />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold dark:text-white group-hover:text-purple-400 transition-colors">3+</div>
                                            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Happy Clients</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors group cursor-default">
                                        <div className="p-3 bg-green-500/10 text-green-500 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                                            <Clock size={22} />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold dark:text-white group-hover:text-green-400 transition-colors">2+</div>
                                            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Years Experience</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Card 3: Mana Source */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                viewport={{ once: true }}
                                className="col-span-1 row-span-1 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-5 text-white flex flex-col justify-between relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 p-2 opacity-30">
                                    <Coffee size={40} />
                                </div>
                                <div className="text-xs font-medium opacity-90 uppercase tracking-widest">Mana Content</div>
                                <div>
                                    <div className="text-2xl font-bold">100%</div>
                                    <div className="text-xs opacity-80 mt-1 group-hover:translate-x-1 transition-transform">Caffeine Powered →</div>
                                </div>
                            </motion.div>

                            {/* Card 4: Location/Status */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                viewport={{ once: true }}
                                className="col-span-1 row-span-1 bg-gray-900 dark:bg-black border border-gray-800 rounded-3xl p-5 flex flex-col justify-center items-center text-center relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-blue-500/10 animate-pulse pointer-events-none"></div>
                                <Zap className="text-yellow-400 mb-2 relative z-10" size={24} />
                                <div className="text-gray-400 text-xs font-mono relative z-10">Status</div>
                                <div className="text-white font-bold text-sm bg-green-500/20 text-green-400 px-3 py-1.5 rounded-full mt-1 cursor-pointer hover:bg-green-500 hover:text-white hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-105 transition-all duration-300 relative z-10">
                                    Open to Work
                                </div>
                            </motion.div>

                        </div>

                        {/* Background Decor */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/10 blur-3xl opacity-50 rounded-full" />
                    </div>
                </div>
            </div>
        </section>
    );
}
