'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Send,
    Mail,
    Phone,
    MapPin,
    Loader2,
    CheckCircle2,
    MessageSquare
} from 'lucide-react';

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectDetails: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);

        // Reset after showing success
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', projectDetails: '' });
        }, 3000);
    };

    return (
        <section className="section relative overflow-hidden bg-gradient-to-b from-transparent via-muted/30 to-transparent">
            {/* Background */}
            <div className="absolute inset-0 opacity-50">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                        <MessageSquare className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-muted-foreground">
                            Get In Touch
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Let's{' '}
                        <span className="gradient-text">Build Your Idea</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Have a project in mind? I'd love to hear about it. Send me a message and
                        let's discuss how we can work together.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <p className="text-muted-foreground mb-8">
                                Feel free to reach out through any of these channels.
                                I typically respond within 24 hours.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <a
                                href="mailto:hello@ashiqur.dev"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
                                    <Mail className="w-6 h-6 text-emerald-500" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Email</p>
                                    <p className="font-medium group-hover:text-emerald-500 transition-colors">
                                        hello@ashiqur.dev
                                    </p>
                                </div>
                            </a>

                            <a
                                href="tel:+919876543210"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
                                    <Phone className="w-6 h-6 text-purple-500" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Phone</p>
                                    <p className="font-medium group-hover:text-purple-500 transition-colors">
                                        +91 98765 43210
                                    </p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center">
                                    <MapPin className="w-6 h-6 text-blue-500" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Location</p>
                                    <p className="font-medium">India</p>
                                </div>
                            </div>
                        </div>

                        {/* Availability Badge */}
                        <div className="glass rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                                </span>
                                <span className="font-medium">Currently Available</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Open to new projects and collaborations. Let's build something amazing together!
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <form onSubmit={handleSubmit} className="glass rounded-3xl p-8">
                            <div className="space-y-6">
                                {/* Name Field */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                {/* Project Details */}
                                <div>
                                    <label htmlFor="projectDetails" className="block text-sm font-medium mb-2">
                                        Project Details
                                    </label>
                                    <textarea
                                        id="projectDetails"
                                        name="projectDetails"
                                        value={formData.projectDetails}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all resize-none"
                                        placeholder="Tell me about your project..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting || isSubmitted}
                                    whileHover={{ scale: isSubmitting || isSubmitted ? 1 : 1.02 }}
                                    whileTap={{ scale: isSubmitting || isSubmitted ? 1 : 0.98 }}
                                    className={`w-full btn-primary py-4 ${isSubmitted ? 'bg-emerald-500' : ''
                                        }`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : isSubmitted ? (
                                        <>
                                            <CheckCircle2 className="w-5 h-5" />
                                            Message Sent!
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Send Message
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
