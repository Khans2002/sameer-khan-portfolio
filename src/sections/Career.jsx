import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ExternalLink, Code2, Database, Brain, Terminal } from 'lucide-react';

const SkillCard = ({ icon: Icon, title, skills, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
    >
        <div className="mb-4 p-3 rounded-xl bg-blue-500/20 w-fit text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-all duration-300">
            <Icon size={24} />
        </div>
        <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
        <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
                <span key={skill} className="px-3 py-1 text-sm rounded-full bg-white/5 text-gray-300 border border-white/5">
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const ProjectCard = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/20 to-black border border-blue-500/30 p-8 md:p-12"
    >
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
                <div className="inline-block px-4 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-bold mb-4">
                    FEATURED PROJECT
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Healthcare Bot <br />
                    <span className="text-blue-400">Voice Assistant</span>
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                    A Python-based AI assistant that predicts diseases using a Random Forest model.
                    Features voice interaction for symptom collection and provides precautionary recommendations.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                    {['Python', 'Machine Learning', 'Random Forest', 'Speech Recognition'].map(tag => (
                        <span key={tag} className="px-3 py-1 text-xs font-bold tracking-wider text-blue-300 bg-blue-900/30 rounded-md uppercase">
                            {tag}
                        </span>
                    ))}
                </div>
                <a
                    href="https://github.com/Khans2002/Health-Care-Voice-Bot-Assistant-using-Machine-learning.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all"
                >
                    <Github size={20} />
                    View Code
                </a>
            </div>

            {/* Abstract Representation of the Bot */}
            <div className="relative h-64 w-full flex items-center justify-center bg-black/40 rounded-2xl border border-white/10 overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="relative z-10 p-6 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                    <Code2 size={48} className="text-blue-400 mx-auto mb-2" />
                    <p className="text-center text-gray-300 font-mono text-sm">System.predict(symptoms)</p>
                </div>
            </div>
        </div>
    </motion.div>
);

const Career = () => {
    return (
        <section id="career" className="py-24 bg-black relative overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Engineering <span className="text-blue-500">The Future</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        B.Tech Graduate & Full Stack Developer passionate about building scalable solutions with Java, Python, and AI.
                    </p>

                    <div className="flex justify-center gap-4 mt-8">
                        <a href="https://github.com/Khans2002" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all">
                            <Github size={24} />
                        </a>
                        <a href="https://www.linkedin.com/in/sameer-khan-9144a6293/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-[#0077b5]/20 hover:bg-[#0077b5]/40 text-[#0077b5] transition-all">
                            <Linkedin size={24} />
                        </a>
                    </div>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    <SkillCard
                        icon={Code2}
                        title="Languages"
                        skills={['Java Core', 'Python', 'HTML/CSS', 'JavaScript']}
                        delay={0.1}
                    />
                    <SkillCard
                        icon={Terminal}
                        title="Backend"
                        skills={['FastAPI', 'REST APIs', 'PostgreSQL', 'MySQL']}
                        delay={0.2}
                    />
                    <SkillCard
                        icon={Brain}
                        title="AI & ML"
                        skills={['Machine Learning', 'Prompt Engineering', 'Generative AI']}
                        delay={0.3}
                    />
                    <SkillCard
                        icon={Database}
                        title="Tools"
                        skills={['Git/GitHub', 'VS Code', 'Postman', 'Android Studio']}
                        delay={0.4}
                    />
                </div>

                {/* Featured Project */}
                <ProjectCard />

            </div>
        </section>
    );
};

export default Career;
