import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Play, ArrowRight } from 'lucide-react';

const VideoCard = ({ title, views, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="group relative aspect-video bg-zinc-800 rounded-xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all cursor-pointer"
    >
        {/* Placeholder Thumbnail Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-20 group-hover:opacity-30 transition-opacity`}></div>

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play fill="white" className="text-white ml-1" size={20} />
            </div>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 to-transparent">
            <h4 className="text-white font-semibold line-clamp-1 mb-1">{title}</h4>
            <p className="text-xs text-gray-400">{views} views</p>
        </div>
    </motion.div>
);

const YouTube = () => {
    return (
        <section id="youtube" className="py-24 bg-black relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-center md:text-left"
                    >
                        <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                            <Youtube className="text-red-500" size={32} />
                            <h2 className="text-3xl md:text-4xl font-bold text-white">Tech Geography</h2>
                        </div>
                        <p className="text-gray-400">Exploring technology across the globe.</p>
                    </motion.div>

                    <motion.a
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        href="https://www.youtube.com/@techgeographybygootykhans2002/videos"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-colors"
                    >
                        Visit Channel <ArrowRight size={18} />
                    </motion.a>
                </div>

                {/* Video Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <VideoCard
                        title="The Future of AI in 2025"
                        views="1.2K"
                        color="from-blue-600 to-purple-600"
                        delay={0.1}
                    />
                    <VideoCard
                        title="Top 5 Tech Gadgets for Students"
                        views="850"
                        color="from-green-500 to-emerald-700"
                        delay={0.2}
                    />
                    <VideoCard
                        title="History of Computing"
                        views="2.1K"
                        color="from-orange-500 to-red-600"
                        delay={0.3}
                    />
                </div>
            </div>
        </section>
    );
};

export default YouTube;
