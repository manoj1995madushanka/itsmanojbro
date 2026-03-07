import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const toolsBackup = [
    {
        id: 1,
        name: "Customer Data Ingestion Tool",
        description: "High-throughput Java 21 application for processing large customer data files for CAKE Loyalty platform.",
        tags: ["Java 21", "Spring Boot", "Multi-threading"],
        link: "#"
    },
    {
        id: 2,
        name: "Email Marketing Campaign Service",
        description: "End-to-end implementation with microservices backend and React frontend including image processing.",
        tags: ["React", "NoSQL", "Microservices", "SendGrid"],
        link: "#"
    },
    {
        id: 3,
        name: "POS Data Integration Pipeline",
        description: "Apache Camel based pipeline for transforming and standardizing third-party travel provider data.",
        tags: ["Apache Camel", "XML/JSON", "Enterprise Integration"],
        link: "#"
    },
    {
        id: 4,
        name: "FedEx Logistics Dashboard",
        description: "Internal logistics tool features and Power BI dashboards key metrics.",
        tags: ["Angular", "Power BI", "REST APIs"],
        link: "#"
    }
];

const tools = [];

const Tools = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-slate-100">Tools & Projects</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tools.map((tool, index) => (
                    <motion.div
                        key={tool.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
                                <FaCode size={24} />
                            </div>
                            <a href={tool.link} className="text-slate-400 hover:text-white transition-colors">
                                <FaExternalLinkAlt />
                            </a>
                        </div>

                        <h3 className="text-xl font-bold text-slate-100 mb-2">{tool.name}</h3>
                        <p className="text-slate-400 mb-6 min-h-[48px]">{tool.description}</p>

                        <div className="flex flex-wrap gap-2">
                            {tool.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 bg-slate-900 rounded-full text-xs text-slate-300 border border-slate-800">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Tools;
