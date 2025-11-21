import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Feather, ExternalLink } from 'lucide-react';

const Creative = () => {
    return (
        <section id="creative" className="py-24 bg-zinc-900 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                        The Art of <span className="text-gold italic">Expression</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                        Beyond code and technology, I find solace in the curves of Arabic Calligraphy and the depth of Urdu Poetry.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Calligraphy Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-gold to-yellow-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <div className="relative h-[500px] bg-black rounded-2xl border border-white/10 overflow-hidden flex flex-col items-center justify-center p-8 text-center">
                            <PenTool size={48} className="text-gold mb-6" />
                            <h3 className="text-3xl font-serif text-white mb-4">Arabic Calligraphy</h3>
                            <p className="text-gray-400 mb-8">
                                "The geometry of the spirit." <br />
                                Practicing the ancient art of Khat, bringing words to life through ink and patience.
                            </p>
                            {/* Calligraphy Work Showcase */}
                            <div className="w-full h-64 bg-zinc-900 rounded-lg flex flex-col items-center justify-center border border-white/10 p-6 group-hover:border-gold/30 transition-colors">
                                <p className="text-gray-500 italic mb-4">View my latest artwork on Instagram</p>
                                <a
                                    href="https://www.instagram.com/p/DLpDQDwz13Q/?igsh=dnZzOHQyZmw3bG1t"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                                >
                                    <ExternalLink size={16} />
                                    View Post
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Poetry Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <div className="relative h-[500px] bg-black rounded-2xl border border-white/10 overflow-hidden flex flex-col items-center justify-center p-8 text-center">
                            <Feather size={48} className="text-purple-400 mb-6" />
                            <h3 className="text-3xl font-serif text-white mb-4">Hindustani Urdu Rekhta</h3>
                            <p className="text-gray-400 mb-8">
                                Weaving emotions into words.
                            </p>

                            {/* Poetry Card */}
                            <div className="w-full bg-white/5 p-8 rounded-xl border border-white/5 relative">
                                <span className="absolute top-4 left-4 text-4xl text-white/10 font-serif">"</span>
                                <p className="text-xl md:text-2xl text-gray-200 font-serif leading-loose italic" dir="rtl">
                                    میں اور بھی دنیا میں قلم بردار بہت ہیں، <br />
                                    مگر رَایَلَسِیمَا کا، گتی محمد سمیر خان اپنی پہچان ہے، <br />
                                    جسے لوگ کہتے ہیں پختون قلم۔
                                </p>
                                <span className="absolute bottom-4 right-4 text-4xl text-white/10 font-serif">"</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Creative;
