import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cvData } from '../data/cvData';
import { FaBriefcase, FaGraduationCap, FaCode, FaAward, FaBook, FaExternalLinkAlt, FaSearchPlus, FaTimes } from 'react-icons/fa';

const TabButton = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${active
            ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
    >
        {icon}
        {label}
    </button>
);

const Resume = () => {
    const [activeTab, setActiveTab] = useState('experience');
    const [selectedCert, setSelectedCert] = useState(null);

    const variants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-slate-100">My Professional Journey</h1>

            {/* Tabs */}
            <div className="flex flex-wrap gap-4 mb-12 border-b border-slate-800 pb-4">
                <TabButton
                    active={activeTab === 'experience'}
                    onClick={() => setActiveTab('experience')}
                    icon={<FaBriefcase />}
                    label="Experience"
                />
                <TabButton
                    active={activeTab === 'education'}
                    onClick={() => setActiveTab('education')}
                    icon={<FaGraduationCap />}
                    label="Education"
                />
                <TabButton
                    active={activeTab === 'skills'}
                    onClick={() => setActiveTab('skills')}
                    icon={<FaCode />}
                    label="Tech Stack"
                />
                <TabButton
                    active={activeTab === 'awards'}
                    onClick={() => setActiveTab('awards')}
                    icon={<FaAward />}
                    label="Awards & Certs"
                />
                <TabButton
                    active={activeTab === 'publications'}
                    onClick={() => setActiveTab('publications')}
                    icon={<FaBook />}
                    label="Publications"
                />
            </div>

            {/* Content */}
            <div className="min-h-[500px]">
                <AnimatePresence mode="wait">
                    {activeTab === 'experience' && (
                        <motion.div
                            key="experience"
                            variants={variants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="space-y-8"
                        >
                            {cvData.experience.map((job, index) => (
                                <div key={index} className="relative pl-8 border-l-2 border-slate-800">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                                    <h3 className="text-xl font-bold text-slate-100">{job.role}</h3>
                                    <div className="flex justify-between items-center text-sm text-slate-400 mt-1 mb-3">
                                        <span className="font-semibold text-cyan-400">{job.company}</span>
                                        <span>{job.period}</span>
                                    </div>
                                    <p className="text-slate-300 mb-4">{job.description}</p>
                                    <ul className="list-disc list-outside ml-4 space-y-2 text-slate-400 text-sm">
                                        {job.achievements.map((achievement, i) => (
                                            <li key={i}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'education' && (
                        <motion.div
                            key="education"
                            variants={variants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {cvData.education.map((edu, index) => (
                                <div key={index} className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-colors">
                                    <FaGraduationCap className="text-3xl text-cyan-500 mb-4" />
                                    <h3 className="text-xl font-bold text-slate-100">{edu.degree}</h3>
                                    <p className="text-slate-400 mt-2">{edu.institution}</p>
                                    <p className="text-sm text-slate-500 mt-4">{edu.period}</p>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'skills' && (
                        <motion.div
                            key="skills"
                            variants={variants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="space-y-8"
                        >
                            {Object.entries(cvData.skills).map(([category, items]) => (
                                <div key={category}>
                                    <h3 className="text-lg font-semibold text-slate-100 capitalize mb-4">
                                        {category.replace(/([A-Z])/g, ' $1').trim()}
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {items.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-4 py-2 bg-slate-800 rounded-lg text-slate-300 text-sm border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'awards' && (
                        <motion.div
                            key="awards"
                            variants={variants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="space-y-8"
                        >
                            {/* Professional Certifications */}
                            <div>
                                <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                                    <FaAward className="text-cyan-500" /> Professional Certifications
                                </h3>
                                <div className="space-y-3">
                                    {cvData.certifications.professional.map((cert, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-800 hover:bg-slate-800/50 hover:border-cyan-500/50 transition-colors group"
                                        >
                                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700 group-hover:border-cyan-500/50 transition-colors flex-shrink-0">
                                                <FaAward className="text-cyan-500 text-xl" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-slate-200 group-hover:text-cyan-400 transition-colors font-medium">{cert.title}</h4>
                                            </div>
                                            {cert.image && (
                                                <button
                                                    onClick={() => setSelectedCert(cert)}
                                                    className="p-2 text-slate-500 hover:text-cyan-400 hover:bg-slate-700/50 rounded-lg transition-all"
                                                    title="View Certificate"
                                                >
                                                    <FaSearchPlus className="text-lg" />
                                                </button>
                                            )}
                                            {cert.link && (
                                                <a
                                                    href={cert.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 text-slate-500 hover:text-cyan-400 hover:bg-slate-700/50 rounded-lg transition-all"
                                                    title="External Link"
                                                >
                                                    <FaExternalLinkAlt className="text-lg" />
                                                </a>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hackathons */}
                            <div>
                                <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                                    <FaAward className="text-purple-500" /> Hackathons
                                </h3>
                                <div className="space-y-3">
                                    {cvData.certifications.hackathons.map((cert, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-800 hover:bg-slate-800/50 hover:border-purple-500/50 transition-colors group"
                                        >
                                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700 group-hover:border-purple-500/50 transition-colors flex-shrink-0">
                                                <FaAward className="text-purple-500 text-xl" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-slate-200 group-hover:text-purple-400 transition-colors font-medium">{cert.title}</h4>
                                            </div>
                                            {cert.image && (
                                                <button
                                                    onClick={() => setSelectedCert(cert)}
                                                    className="p-2 text-slate-500 hover:text-purple-400 hover:bg-slate-700/50 rounded-lg transition-all"
                                                    title="View Certificate"
                                                >
                                                    <FaSearchPlus className="text-lg" />
                                                </button>
                                            )}
                                            {cert.link && (
                                                <a
                                                    href={cert.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 text-slate-500 hover:text-purple-400 hover:bg-slate-700/50 rounded-lg transition-all"
                                                    title="External Link"
                                                >
                                                    <FaExternalLinkAlt className="text-lg" />
                                                </a>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Udemy Courses */}
                            {cvData.certifications.udemy && cvData.certifications.udemy.length > 0 && (
                                <div>
                                    <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                                        <FaAward className="text-green-500" /> Udemy Courses
                                    </h3>
                                    <div className="space-y-3">
                                        {cvData.certifications.udemy.map((cert, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-800 hover:bg-slate-800/50 hover:border-green-500/50 transition-colors group"
                                            >
                                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700 group-hover:border-green-500/50 transition-colors flex-shrink-0">
                                                    <FaAward className="text-green-500 text-xl" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-slate-200 group-hover:text-green-400 transition-colors font-medium">{cert.title}</h4>
                                                </div>
                                                {cert.image && (
                                                    <button
                                                        onClick={() => setSelectedCert(cert)}
                                                        className="p-2 text-slate-500 hover:text-green-400 hover:bg-slate-700/50 rounded-lg transition-all"
                                                        title="View Certificate"
                                                    >
                                                        <FaSearchPlus className="text-lg" />
                                                    </button>
                                                )}
                                                {cert.link && (
                                                    <a
                                                        href={cert.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 text-slate-500 hover:text-green-400 hover:bg-slate-700/50 rounded-lg transition-all"
                                                        title="External Link"
                                                    >
                                                        <FaExternalLinkAlt className="text-lg" />
                                                    </a>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'publications' && (
                        <motion.div
                            key="publications"
                            variants={variants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {cvData.publications.map((pub, index) => (
                                <a
                                    key={index}
                                    href={pub.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all group"
                                >
                                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors mb-2">{pub.title}</h3>
                                    <p className="text-sm font-medium text-cyan-500/80 flex items-center gap-2">
                                        Read Article <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </p>
                                </a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Certificate Modal Overlay */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCert(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur top-0 z-10">
                                <h3 className="text-xl font-bold text-slate-100 pr-8 line-clamp-1">{selectedCert.title}</h3>
                                <button
                                    onClick={() => setSelectedCert(null)}
                                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
                                >
                                    <FaTimes className="text-xl" />
                                </button>
                            </div>

                            {/* Modal Image Body */}
                            <div className="p-4 overflow-auto flex items-center justify-center bg-slate-950">
                                <img
                                    src={selectedCert.image}
                                    alt={selectedCert.title}
                                    className="max-w-full h-auto rounded-lg shadow-lg"
                                    style={{ maxHeight: '70vh' }}
                                />
                            </div>

                            {/* Modal Footer */}
                            {selectedCert.link && (
                                <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end">
                                    <a
                                        href={selectedCert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg transition-colors"
                                    >
                                        Verify Certificate <FaExternalLinkAlt />
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Resume;
