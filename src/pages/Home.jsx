import React from 'react';
import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { cvData } from '../data/cvData';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaGithub } from 'react-icons/fa';
import ContactSection from '../components/Home/ContactSection';
import headshot from '../assets/headshot.png';

const Home = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-24">
            {/* Hero Section */}
            <section className="flex flex-col-reverse md:flex-row items-center gap-12 pt-10">
                <div className="flex-1 space-y-6 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-cyan-400 font-medium tracking-wide">Hello, I'm</h2>
                        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mt-2">
                            {cvData.personalInfo.name.split(' ')[0]}
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mt-2">
                            {cvData.personalInfo.title}
                        </h2>
                        <p className="text-slate-400 mt-6 text-lg leading-relaxed max-w-lg">
                            Building intelligent, agentic workflows and premium enterprise solutions.
                            {cvData.personalInfo.about.split('.')[0]}.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="flex flex-wrap gap-4 justify-center md:justify-start pt-4"
                    >
                        <Link
                            to="/resume"
                            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all flex items-center gap-2"
                        >
                            My Journey <FaArrowRight />
                        </Link>
                        <Link
                            to="/tools"
                            className="px-8 py-3 border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 rounded-lg transition-all"
                        >
                            View My Work
                        </Link>
                    </motion.div>
                </div>

                {/* Hero Image / Avatar */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 p-2 relative">
                        <div className="absolute inset-0 rounded-full blur-xl bg-cyan-500/20 -z-10"></div>
                        <img
                            src={headshot}
                            alt="Manoj Madushanka"
                            className="w-full h-full object-cover rounded-full border-2 border-slate-700/50"
                        />
                    </div>
                </motion.div>
            </section>

            {/* GitHub Section */}
            <section className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                    <FaGithub className="text-4xl text-slate-300" />
                    <h2 className="text-3xl font-bold text-slate-100">Commit History</h2>
                </div>

                <div className="p-8 border border-slate-800 rounded-xl bg-slate-900/50 backdrop-blur-sm overflow-x-auto hover:border-slate-700 transition-colors">
                    <GitHubCalendar
                        username="manoj1995madushanka"
                        colorScheme="dark"
                        theme={{
                            dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                        }}
                    />
                    <p className="text-sm text-slate-500 mt-4 text-center">
                        * Data fetched from GitHub API.
                    </p>
                </div>
            </section>

            {/* Quick Tech Stack Preview */}
            <section className="pb-12">
                <h3 className="text-xl font-semibold mb-6 text-slate-300">Technologies I work with</h3>
                <div className="flex flex-wrap gap-3">
                    {cvData.skills.frameworks.slice(0, 10).map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-sm border border-slate-700">
                            {tech}
                        </span>
                    ))}
                    <span className="px-3 py-1 text-slate-500 text-sm italic">+ many more</span>
                </div>
            </section>

            {/* Contact Section */}
            <ContactSection />
        </div>
    );
};

export default Home;
