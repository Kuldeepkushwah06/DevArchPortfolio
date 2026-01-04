import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPaperPlane, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Replace these with your actual Service ID, Template ID, and Public Key from EmailJS
        setTimeout(() => {
            setStatus('success');
        }, 2000);
    };

    const whatsappMessage = encodeURIComponent("Hi, we are interested in discussing a potential project.");
    const whatsappNumber = "+919340304586"; // Replace with your number

    return (
        <section id="contact" className="py-24 bg-[#050505] relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-900/10 rounded-full blur-[100px]" />

            <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-base text-primary font-semibold tracking-wider uppercase mb-3">Get in Touch</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Build Something Meaningful</h3>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Ready to transform your idea into an intelligent, scalable system? We are ready to partner with you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Info Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="p-8 bg-dark-card border border-white/5 rounded-2xl h-full flex flex-col justify-between shadow-xl">
                            <div className="space-y-8">
                                <h4 className="text-2xl font-bold text-white">Contact Info</h4>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white/5 rounded-lg text-primary mt-1">
                                        <FaWhatsapp size={20} />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm mb-1">Chat on WhatsApp</p>
                                        <a
                                            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block mt-1 px-4 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg font-bold text-sm transition-colors shadow-lg shadow-green-500/20"
                                        >
                                            Start Chat
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white/5 rounded-lg text-primary mt-1">
                                        <FaEnvelope size={20} />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm mb-1">Email Us</p>
                                        <a href="mailto:kuldeepkushwah0611@gmail.com" className="text-white font-semibold hover:text-primary transition-colors">kuldeepkushwah0611@gmail.com</a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white/5 rounded-lg text-primary mt-1">
                                        <FaMapMarkerAlt size={20} />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm mb-1">Global</p>
                                        <p className="text-white font-semibold">Remote / Worldwide</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-white/5">
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    "We don't just write code; we engineer outcomes."
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-dark-card border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
                            <form ref={form} onSubmit={sendEmail} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 ml-1">Name</label>
                                        <input type="text" name="user_name" required className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 ml-1">Email</label>
                                        <input type="email" name="user_email" required className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="john@company.com" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 ml-1">Interest</label>
                                    <select name="project_type" className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer">
                                        <option>Web Application Development</option>
                                        <option>System Architecture Design</option>
                                        <option>AI Integration</option>
                                        <option>Automation Solution</option>
                                        <option>Long-term Partnership</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 ml-1">Project Details</label>
                                    <textarea name="message" rows="5" required className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="Tell us about the problem you want to solve..."></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending' || status === 'success'}
                                    className={`w-full py-5 rounded-xl font-bold text-white text-lg transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1 ${status === 'success' ? 'bg-green-600' : 'bg-primary hover:bg-blue-600 shadow-xl shadow-primary/20'}`}
                                >
                                    {status === 'sending' ? 'Sending...' : status === 'success' ? 'Please Reach Out Through WhatsApp Chat' : (
                                        <>Send Message <FaPaperPlane size={16} /></>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
