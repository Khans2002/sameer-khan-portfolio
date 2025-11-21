import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ShoppingCart } from 'lucide-react';

const Books = () => {
    return (
        <section id="books" className="py-24 bg-black relative overflow-hidden flex items-center justify-center">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                        Published <span className="text-gold">Works</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Exploring history and enlightenment through the written word.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                    {/* Book Cover Visualization (CSS 3D) */}
                    <motion.div
                        initial={{ opacity: 0, rotateY: 90 }}
                        whileInView={{ opacity: 1, rotateY: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative w-64 h-96 perspective-1000 group"
                    >
                        <div className="relative w-full h-full transition-transform duration-500 transform-style-3d group-hover:rotate-y-[-15deg]">
                            {/* Front Cover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-700 to-amber-900 rounded-r-lg shadow-2xl flex flex-col items-center justify-center p-6 text-center border-l-4 border-amber-950">
                                <div className="border-2 border-gold/30 w-full h-full p-4 flex flex-col items-center justify-center">
                                    <h3 className="text-2xl font-serif text-gold font-bold mb-2">The Islamic Golden Age</h3>
                                    <p className="text-xs text-amber-200 uppercase tracking-widest mb-8">Light from the Past for the Future</p>
                                    <div className="w-16 h-16 border border-gold/50 rounded-full flex items-center justify-center mb-8">
                                        <BookOpen className="text-gold" size={24} />
                                    </div>
                                    <p className="text-sm text-amber-100 font-serif">Gooty Mohammed Sameer Khan</p>
                                </div>
                            </div>
                            {/* Pages Effect */}
                            <div className="absolute top-2 right-2 w-4 h-[96%] bg-white rounded-r-sm shadow-inner z-[-1] transform translate-z-[-5px]"></div>
                        </div>
                    </motion.div>

                    {/* Book Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="max-w-lg text-center md:text-left"
                    >
                        <h3 className="text-3xl font-bold text-white mb-4">The Islamic Golden Age</h3>
                        <h4 className="text-xl text-gold mb-6 font-serif italic">Light from the Past for the Future</h4>
                        <p className="text-gray-300 mb-8 leading-relaxed">
                            A journey through the brilliant era of scientific, cultural, and philosophical advancements.
                            Discover how the past illuminates our path forward.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a
                                href="https://store.pothi.com/book/gooty-mohammed-sameer-khan-islamic-golden-age-–-light-past-future/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-3 bg-gold text-black font-bold rounded-full hover:bg-yellow-500 transition-all flex items-center justify-center gap-2"
                            >
                                <ShoppingCart size={20} />
                                Buy on Pothi
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Books;
