import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

// Import Images - Using exact filenames from directory
import ss1 from '../images/studystreak-1.jpeg';
import ss2 from '../images/studystreak-2.jpeg';
import ss3 from '../images/sstudystreak-3.jpeg'; // Maintained typo from file system

import fin1 from '../images/finlogy-1.png';
import fin2 from '../images/finlogy-2.png';
import fin3 from '../images/finlogy-3.png';

import auto1 from '../images/autotimetable-1.png';
import auto2 from '../images/autotimetable-2.png';
import auto3 from '../images/autotimetablee-3.png'; // Maintained typo from file system

import music1 from '../images/musicjam-1.jpeg';
import music2 from '../images/musicjam-2.jpeg';
import music3 from '../images/musicjam-3.jpeg';

const projects = [
    {
        title: 'Study Streak App',
        description: 'A productivity app designed to help students track their study habits and maintain consistency through gamification.',
        features: ['Habit tracking with daily streaks', 'Study timer & analytics', 'User progress dashboard'],
        tech: ['React Native', 'Firebase', 'Redux', 'Expo'],
        demo: 'https://expo.dev/accounts/jeetver1809/projects/studystreak/builds/5c08eed5-01f3-4874-95ff-7f6329ab4fa2',
        github: 'https://github.com/jeetver1809/studystreak',
        images: [
            { url: ss1, caption: 'Home Screen: Daily Goals & Streaks' },
            { url: ss2, caption: 'Study Timer with subjects' },
            { url: ss3, caption: 'neural network based timer' }
        ]
    },
    {
        title: 'Finlogy (Finance Tracker)',
        description: 'Personal finance management application enabling users to track expenses/incomes and visualize their spending habits.',
        features: ['Real-time expense logging', 'Visual data analytics charts', 'Budget planning tools'],
        tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
        demo: 'https://finlogy2-frontend.onrender.com',
        github: 'https://github.com/jeetver1809/finlogy-2',
        images: [
            { url: fin1, caption: 'Dashboard Overview' },
            { url: fin2, caption: 'Expense Categorization' },
            { url: fin3, caption: 'Monthly Spending Reports' }
        ]
    },
    {
        title: 'AutoTimeTable',
        description: 'An intelligent algorithm-based timetable generator for educational institutions to minimize scheduling conflicts.',
        features: ['Conflict-free schedule generation', 'Teacher availability management', 'PDF export functionality'],
        tech: ['Python', 'Django', 'React', 'PostgreSQL'],
        demo: null,
        github: 'https://github.com/jeetver1809/autotimetable',
        images: [
            { url: auto1, caption: 'time table creation' },
            { url: auto2, caption: 'manage teachers' },
            { url: auto3, caption: 'manage subjects' }
        ]
    },
    {
        title: 'Sync Music Player',
        description: 'A real-time shared music listening experience allowing users to stream and listen to music together synchronously.',
        features: ['Real-time audio synchronization', 'Chat functionality', 'Playlist collaboration'],
        tech: ['Socket.io', 'Node.js', 'React', 'WebRTC'],
        demo: null,
        github: 'https://github.com/jeetver1809/music-jam',
        images: [
            { url: music1, caption: 'Live Music Room' },
            { url: music2, caption: 'make your party and invite friends' },
            { url: music3, caption: 'manage playlist and songs from youtube' }
        ]
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-surface dark:bg-appDark-bg transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">Selected Work</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">Featured Projects</h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl">
                        Here are a few projects I've worked on recently. Each one presented unique challenges and learning opportunities.
                    </p>
                </div>

                <div className="grid gap-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a href="https://github.com/jeetver1809" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                        View more on GitHub <ArrowUpRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
}
