import { motion } from 'framer-motion';
import { FiYoutube } from 'react-icons/fi';

const videos = [
    {
        id: 1,
        title: "My Journey in Software Engineering",
        videoId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
        description: "A quick look into how I started my career in tech."
    },
    {
        id: 2,
        title: "Building Scalable Microservices",
        videoId: "EngW7tCbLhU", // Replace with actual YouTube video ID
        description: "Deep dive into architecture and design patterns."
    },
    {
        id: 3,
        title: "React Performance Optimization",
        videoId: "1J0A10JmEIM", // Replace with actual YouTube video ID
        description: "Tips and tricks to make your React applications blazing fast."
    }
];

const WatchMe = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-slate-100 flex items-center gap-3">
                <FiYoutube className="text-red-500" /> Watch Me
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video, index) => (
                    <motion.div
                        key={video.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-colors flex flex-col"
                    >
                        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4 bg-slate-900 shadow-lg">
                            <iframe
                                className="absolute top-0 left-0 w-full h-full"
                                src={`https://www.youtube.com/embed/${video.videoId}`}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <h3 className="text-lg font-bold text-slate-100 mb-2 line-clamp-2">{video.title}</h3>
                        <p className="text-sm text-slate-400 mb-4 flex-grow">{video.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default WatchMe;
