import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';

const testimonials = [
    {
        name: "Khushi Verma",
        role: "SBI Clerk",
        content: "Jeet is one of those rare developers who just 'gets it'. He not only delivered the code perfectly but improved the UX of our app significantly.",
        rating: 5
    },
    {
        name: "Sumit Kumar",
        role: "Student",
        content: "We needed a complex MVP built in record time, and Jeet delivered. His code is clean, scalable, and he communicates exceptionally well.",
        rating: 5
    },
    {
        name: "Shaily Singh",
        role: "Student",
        content: "Incredible attention to detail. Jeet transformed our outdated website into a modern, high-performance web app. Highly recommended!",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-surface dark:bg-appDark-bg transition-colors duration-300 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">What People Say</h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Feedback from clients and collaborators I've had the pleasure of working with.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <SpotlightCard className="h-full bg-white dark:bg-appDark-surface p-8 rounded-2xl border border-gray-100 dark:border-appDark-border shadow-md">
                                <Quote className="text-blue-500 mb-6 opacity-50" size={40} />

                                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                                    "{t.content}"
                                </p>

                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                <div className="mt-auto border-t border-gray-100 dark:border-gray-800 pt-6">
                                    <h4 className="font-bold text-gray-900 dark:text-white">{t.name}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
