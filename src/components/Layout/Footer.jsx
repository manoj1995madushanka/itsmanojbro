import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { cvData } from '../../data/cvData';

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center bg-transparent">
                <div className="mb-4 md:mb-0 text-center md:text-left">
                    <h3 className="text-xl font-bold text-slate-100">{cvData.personalInfo.name}</h3>
                    <p className="text-sm mt-1">{cvData.personalInfo.title}</p>
                    <p className="text-xs mt-2 opacity-60">&copy; {new Date().getFullYear()} All rights reserved.</p>
                </div>

                <div className="flex space-x-6">
                    <a href={`https://${cvData.personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors text-2xl">
                        <FaGithub />
                    </a>
                    <a href={`https://${cvData.personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors text-2xl">
                        <FaLinkedin />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
