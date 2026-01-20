import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import About from './sections/About';
import Contact from './sections/Contact';

import NoiseBackground from './components/NoiseBackground';
import ScrollProgress from './components/ScrollProgress';
import GlobalSpotlight from './components/GlobalSpotlight';
import { ThemeProvider } from './hooks/useTheme';

import Testimonials from './sections/Testimonials';

function App() {
    return (
        <ThemeProvider>
            <ScrollProgress />
            <NoiseBackground />
            <GlobalSpotlight />

            {/* Fixed Background Layer */}
            <div className="fixed inset-0 -z-10 transition-colors duration-300 bg-gray-50 dark:bg-appDark-bg" />

            {/* Scrollable Content */}
            <div className="min-h-screen flex flex-col font-sans text-text-primary dark:text-appDark-text-primary relative z-10">
                <Navbar />
                <main className="flex-grow">
                    <Hero />
                    <Projects />
                    <Testimonials />
                    <Skills />
                    <About />
                    <Contact />
                </main>
                <Footer />
            </div>
        </ThemeProvider>
    );
}

export default App;
