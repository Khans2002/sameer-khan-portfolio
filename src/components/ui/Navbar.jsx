import React from 'react';
import { motion } from 'framer-motion';
import { Home, User, Briefcase, PenTool, BookOpen, Youtube, Mail } from 'lucide-react';

const NavItem = ({ icon: Icon, label, targetId }) => (
    <motion.button
        whileHover={{ scale: 1.2, y: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })}
        className="relative group p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/5 transition-all"
    >
        <Icon size={20} className="text-gray-300 group-hover:text-white" />
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {label}
        </span>
    </motion.button>
);

const Navbar = () => {
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="flex items-center gap-2 p-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 shadow-2xl"
            >
                <NavItem icon={Home} label="Home" targetId="hero" />
                <NavItem icon={User} label="About" targetId="about" />
                <NavItem icon={Briefcase} label="Career" targetId="career" />
                <NavItem icon={PenTool} label="Creative" targetId="creative" />
                <NavItem icon={BookOpen} label="Books" targetId="books" />
                <NavItem icon={Youtube} label="YouTube" targetId="youtube" />
                <NavItem icon={Mail} label="Contact" targetId="contact" />
            </motion.div>
        </div>
    );
};

export default Navbar;
