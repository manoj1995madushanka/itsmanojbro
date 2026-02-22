import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaEnvelope, FaLinkedin } from 'react-icons/fa';
import { cvData } from '../../data/cvData';

const ContactSection = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        const formData = new FormData();
        formData.append('access_key', '5025ae5d-0beb-4a22-ae15-71962faf308d');
        formData.append('name', formState.name);
        formData.append('email', formState.email);
        formData.append('message', formState.message);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                setFormState({ name: '', email: '', message: '' });
                // Reset success message after 5 seconds
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                console.error('Submission failed', data);
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            }
        } catch (error) {
            console.error('Error submitting form', error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section className="py-20 border-t border-slate-800">
            <div className="flex flex-col md:flex-row gap-12">
                <div className="flex-1">
                    <h2 className="text-3xl font-bold text-slate-100 mb-6">Let's Work Together</h2>
                    <p className="text-slate-400 mb-8 leading-relaxed">
                        I'm currently available for freelance projects and full-time opportunities.
                        If you're looking for a developer who can build premium, agentic AI solutions,
                        let's get in touch.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-slate-300">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400">
                                <FaEnvelope />
                            </div>
                            <a href={`mailto:${cvData.personalInfo.email}`} className="hover:text-cyan-400 transition-colors">
                                {cvData.personalInfo.email}
                            </a>
                        </div>

                        <div className="flex items-center gap-4 text-slate-300">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400">
                                <FaLinkedin />
                            </div>
                            <a href={`https://${cvData.personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                                Connect on LinkedIn
                            </a>
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-slate-800/30 p-8 rounded-2xl border border-slate-700">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
                                value={formState.name}
                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
                                value={formState.email}
                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                            <textarea
                                required
                                rows="4"
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
                                value={formState.message}
                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className={`w-full font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${status === 'submitting'
                                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                                    : 'bg-cyan-500 hover:bg-cyan-600 text-slate-900'
                                }`}
                        >
                            <FaPaperPlane className={status === 'submitting' ? 'animate-pulse' : ''} />
                            {status === 'submitting' ? 'Sending...' : 'Send Message'}
                        </button>

                        {status === 'success' && (
                            <div className="p-3 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg text-sm text-center">
                                Message sent successfully! I'll get back to you soon.
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg text-sm text-center">
                                Oops! Something went wrong. Please try again.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
