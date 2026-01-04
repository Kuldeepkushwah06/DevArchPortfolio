import React from 'react';
import { motion } from 'framer-motion';
import { HiLightningBolt, HiChip, HiViewGrid, HiServer } from 'react-icons/hi';

const services = [
    {
        icon: <HiChip className="w-8 h-8 text-primary" />,
        title: "AI-Powered Web Applications",
        description: "Intelligent applications that leverage machine learning to provide smart recommendations, automated content generation, and predictive analytics."
    },
    {
        icon: <HiViewGrid className="w-8 h-8 text-secondary" />,
        title: "Custom Business Systems",
        description: "Tailored dashboards and management platforms designed to streamline your specific internal operations and workflows, ensuring data accuracy."
    },
    {
        icon: <HiLightningBolt className="w-8 h-8 text-accent" />,
        title: "Automation & Workflow",
        description: "Replacing manual data entry and repetitive tasks with automated scripts and integrations that save hundreds of hours of team time."
    },
    {
        icon: <HiServer className="w-8 h-8 text-green-400" />,
        title: "SaaS & Platform Development",
        description: "End-to-end development of scalable Software-as-a-Service products, built to handle growth and global user bases from day one."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-[#0d0d0d] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-base text-primary font-semibold tracking-wider uppercase mb-3">Capabilities</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-white">Solutions, Not Just Services</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-primary/50 hover:to-secondary/50 transition-all duration-500"
                        >
                            <div className="bg-[#111] h-full rounded-xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-125 duration-700">
                                    {service.icon}
                                </div>

                                <div className="mb-6 p-4 bg-white/5 inline-block rounded-2xl border border-white/5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>

                                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                    {service.title}
                                </h4>

                                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
