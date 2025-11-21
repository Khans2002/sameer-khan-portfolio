import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';

const FloatingItem = ({ position, color }) => {
    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <mesh position={position}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={color} wireframe />
            </mesh>
        </Float>
    );
};

const Hero = () => {
    return (
        <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <FloatingItem position={[-4, 2, -5]} color="#3b82f6" /> {/* Tech Blue */}
                    <FloatingItem position={[4, -2, -5]} color="#d4af37" /> {/* History Gold */}
                    <FloatingItem position={[-3, -3, -2]} color="#ffffff" />
                </Canvas>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="text-left"
                >
                    <h2 className="text-xl md:text-2xl font-light tracking-widest text-gray-400 mb-4">
                        TECH • HISTORY • ART
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 font-sans">
                        Gooty Mohammed <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                            Sameer Khan
                        </span>
                    </h1>
                    <p className="text-lg text-gray-300 max-w-md mb-8 font-light">
                        Exploring the intersection of technology, ancient civilizations, and the art of words.
                    </p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => document.getElementById('career')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all"
                        >
                            View Work
                        </button>
                        <button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-3 border border-white text-white font-bold rounded-full hover:bg-white/10 transition-all"
                        >
                            Contact Me
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative h-[500px] w-full flex items-center justify-center"
                >
                    {/* Image Container with Antigravity feel */}
                    <div className="relative w-80 h-[28rem] rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-blue-500/20 animate-float">
                        <img
                            src="/images/casual-portrait.jpg"
                            alt="Gooty Mohammed Sameer Khan"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
