import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

const AnimatedGlobe = () => {
    const sphereRef = useRef();
    useFrame(({ clock }) => {
        if (sphereRef.current) {
            sphereRef.current.rotation.y = clock.getElapsedTime() * 0.2;
            sphereRef.current.rotation.z = clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <Sphere ref={sphereRef} args={[1, 64, 64]} scale={2.5}>
            <MeshDistortMaterial
                color="#d4af37" // Gold
                attach="material"
                distort={0.4}
                speed={1.5}
                roughness={0.5}
                metalness={0.8}
                wireframe
            />
        </Sphere>
    );
};

const About = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section id="about" ref={ref} className="relative min-h-screen w-full bg-zinc-900 py-20 overflow-hidden flex items-center">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <AnimatedGlobe />
                </Canvas>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        style={{ y }}
                        className="relative"
                    >
                        <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl shadow-gold/10 mx-auto md:mx-0">
                            <img
                                src="/images/nature-portrait.jpg"
                                alt="Exploring Geography"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>
                        {/* Decorative Text */}
                        <div className="absolute -bottom-10 -right-10 text-9xl font-serif text-white/5 select-none z-[-1]">
                            HISTORY
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="text-left space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h3 className="text-gold text-lg tracking-[0.3em] uppercase mb-4">The Explorer</h3>
                            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                                Unraveling the <br />
                                <span className="italic text-gray-400">Threads of Time</span>
                            </h2>
                            <p className="text-xl text-gray-300 leading-relaxed font-light">
                                My journey isn't just about technology; it's about understanding where we came from.
                                I am deeply passionate about <span className="text-white font-semibold">History, Geography, and Ancient Civilizations</span>.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8"
                        >
                            <div>
                                <h4 className="text-2xl font-bold text-white mb-2">Civilizations</h4>
                                <p className="text-gray-400 text-sm">Studying the rise and fall of empires and their impact on the modern world.</p>
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold text-white mb-2">Geography</h4>
                                <p className="text-gray-400 text-sm">Mapping the physical and cultural landscapes that shape our lives.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
