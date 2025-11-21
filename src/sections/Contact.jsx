import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Mail, ArrowUp } from 'lucide-react';

const SocialLink = ({ href, icon: Icon, label, color }) => (
    <motion.a
        whileHover={{ y: -5 }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex flex-col items-center gap-3 group`}
    >
        <div className={`w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:border-${color}-500/50 group-hover:bg-${color}-500/10 transition-all duration-300`}>
            <Icon size={28} className={`text-gray-400 group-hover:text-${color}-500 transition-colors`} />
        </div>
        <span className="text-sm text-gray-500 group-hover:text-white transition-colors">{label}</span>
    </motion.a>
);

const Contact = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer id="contact" className="bg-black pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Connect</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
                        Whether you want to discuss technology, history, or just say hello, I'm always open to new conversations.
                    </p>

                    <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                        <SocialLink
                            href="https://www.instagram.com/mohammedsameerkhans_?igsh=MXZlOTV6Y3N4bzAydQ%3D%3D&utm_source=qr"
                            icon={Instagram}
                            label="Instagram"
                            color="pink"
                        />
                        <SocialLink
                            href="https://x.com/drkhans_?s=21"
                            icon={Twitter}
                            label="Twitter / X"
                            color="blue"
                        />
                        <SocialLink
                            href="mailto:contact@example.com"
                            icon={Mail}
                            label="Email"
                            color="green"
                        />
                    </div>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 text-gray-600 text-sm">
                    <p>&copy; {new Date().getFullYear()} Gooty Mohammed Sameer Khan. All rights reserved.</p>

                    <button
                        onClick={scrollToTop}
                        className="mt-4 md:mt-0 flex items-center gap-2 hover:text-white transition-colors"
                    >
                        Back to Top <ArrowUp size={16} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Contact;
