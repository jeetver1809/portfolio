import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-white dark:bg-appDark-bg transition-colors duration-300 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 dark:from-blue-900/10 to-transparent -z-10 transition-colors duration-300"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">Get in Touch</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 text-gray-900 dark:text-white leading-tight">
                        Ready to start your next project?
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
                        I'm currently available for freelance projects and open to full-time opportunities.
                        Let's build something amazing together.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="mailto:jeetver1809@gmail.com"
                            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 dark:shadow-blue-900/20 flex items-center gap-3 text-lg"
                        >
                            <Mail size={22} />
                            Send me an email
                        </a>
                        <a
                            href="https://www.linkedin.com/in/jeetverma18/"
                            target="_blank"
                            rel="noreferrer"
                            className="px-8 py-4 bg-white dark:bg-appDark-surface text-gray-800 dark:text-gray-200 border-2 border-gray-100 dark:border-appDark-border rounded-xl font-medium hover:border-blue-200 dark:hover:border-blue-800 hover:text-blue-600 dark:hover:text-blue-400 transition-all flex items-center gap-3 text-lg"
                        >
                            Let's connect
                            <ArrowRight size={22} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
