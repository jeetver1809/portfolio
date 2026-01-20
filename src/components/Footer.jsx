import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-appDark-bg py-8 border-t border-gray-100 dark:border-appDark-border transition-colors duration-300">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <p className="text-text-secondary dark:text-gray-500 text-sm">
                    © {new Date().getFullYear()} Jeet Verma. Built with React & Tailwind.
                </p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="https://github.com/jeetver1809" target="_blank" rel="noreferrer" className="text-text-secondary dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/jeetverma18/" target="_blank" rel="noreferrer" className="text-text-secondary dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="mailto:jeetver1809@gmail.com" className="text-text-secondary dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
