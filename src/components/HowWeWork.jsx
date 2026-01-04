import React from 'react';
import { motion } from 'framer-motion';
import { HiSearch, HiTemplate, HiCode, HiRefresh } from 'react-icons/hi';

const steps = [
    {
        icon: <HiSearch className="w-6 h-6" />,
        title: "Discovery & Strategy",
        description: "We dive deep into your operations to identify bottlenecks. We don't just ask 'what to build', but 'what business problem are we solving?"
    },
    {
        icon: <HiTemplate className="w-6 h-6" />,
        title: "System Architecture",
        description: "We design a scalable blueprint, selecting the right tech stack and identifying where AI agents can automate your manual workflows."
    },
    {
        icon: <HiCode className="w-6 h-6" />,
        title: "Build & Scale",
        description: "We deploy iterative updates with a focus on stability, ensuring every module is rigorously tested before it touches production."
    },
    {
        icon: <HiRefresh className="w-6 h-6" />,
        title: "Evolution & Support",
        description: "Software is living. We monitor health, optimize performance, and continuously integrate new features as your business grows."
    }
];

const HowWeWork = () => {
    return (
        <section id="process" className="py-24 bg-dark relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-24">
                    <h2 className="text-base text-primary font-semibold tracking-wider uppercase mb-3">Our Process</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-white">How We Deliver Results</h3>
                </div>

                <div className="relative">
                    {/* Main Connecting Line - Visible and prominent */}
                    <div className="absolute top-[2.5rem] left-0 w-full h-1 bg-white/10 hidden lg:block">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            viewport={{ once: true }}
                            className="h-full bg-gradient-to-r from-primary via-secondary to-green-400"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-0">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.3, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="relative flex flex-col items-center text-center group"
                            >
                                {/* Circle Node on the line */}
                                <div className="relative z-10 mb-8">
                                    <div className="w-20 h-20 rounded-full bg-dark border-4 border-dark flex items-center justify-center relative shadow-2xl">
                                        {/* Glow behind circle */}
                                        <div className={`absolute inset-0 rounded-full blur-lg opacity-40 ${index === 0 ? 'bg-primary' :
                                                index === 1 ? 'bg-secondary' :
                                                    index === 2 ? 'bg-blue-400' : 'bg-green-400'
                                            }`} />

                                        {/* Step Number Bubble */}
                                        <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-sm shadow-lg z-20 ${index === 0 ? 'bg-primary' :
                                                index === 1 ? 'bg-secondary' :
                                                    index === 2 ? 'bg-blue-500' : 'bg-green-500'
                                            }`}>
                                            {index + 1}
                                        </div>

                                        {/* Icon Container */}
                                        <div className="w-full h-full rounded-full bg-[#151515] border border-white/10 flex items-center justify-center group-hover:bg-[#222] transition-colors duration-300">
                                            <div className={`${index === 0 ? 'text-primary' :
                                                    index === 1 ? 'text-secondary' :
                                                        index === 2 ? 'text-blue-400' : 'text-green-400'
                                                } transition-transform duration-300 group-hover:scale-110`}>
                                                {step.icon}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-4">
                                    <h4 className="text-xl font-bold text-white mb-4">{step.title}</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;
