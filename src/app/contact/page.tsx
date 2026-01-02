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
    MessageSquare,
    Github,
    Linkedin,
    Twitter,
    Clock,
    Globe,
    Sparkles
} from 'lucide-react';

const contactMethods = [
    {
        icon: Mail,
        title: 'Email',
        value: 'arahman.contact1@gmail.com',
        href: 'mailto:arahman.contact1@gmail.com',
        color: 'emerald'
    },
    {
        icon: Phone,
        title: 'Phone',
        value: '+91 7810091290',
        href: 'tel:+917810091290',
        color: 'purple'
    },
    {
        icon: MapPin,
        title: 'Location',
        value: 'Chennai and Kumbakonam',
        href: null,
        color: 'blue'
    },
    {
        icon: Clock,
        title: 'Response Time',
        value: 'Within 2 hours',
        href: null,
        color: 'amber'
    }
];

const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub', color: 'hover:text-foreground' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-500' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter', color: 'hover:text-sky-500' },
];

const colorVariants: Record<string, string> = {
    emerald: 'from-emerald-500/20 to-emerald-500/5 text-emerald-500',
    purple: 'from-purple-500/20 to-purple-500/5 text-purple-500',
    blue: 'from-blue-500/20 to-blue-500/5 text-blue-500',
    amber: 'from-amber-500/20 to-amber-500/5 text-amber-500',
};

const faqs = [
    {
        question: 'What services do you offer?',
        answer: 'I offer full-stack web development, mobile app development (React Native), API development, admin panel creation, and payment gateway integration.'
    },
    {
        question: 'How long does a typical project take?',
        answer: 'Project timelines vary based on complexity. A simple website takes 2-4 weeks, while a complete mobile app with backend can take 2-3 months.'
    },
    {
        question: 'Do you provide ongoing support?',
        answer: 'Yes! I offer post-launch support and maintenance packages to ensure your application runs smoothly.'
    },
    {
        question: 'What is your payment structure?',
        answer: 'I typically work with 30-40% upfront, milestone-based payments during development, and final payment upon delivery.'
    }
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        budget: '',
        projectDetails: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
            setFormData({ name: '', email: '', company: '', budget: '', projectDetails: '' });
        }, 3000);
    };

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section */}
            <section className="py-16 relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-30" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

                <div className="container-custom relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                            <MessageSquare className="w-4 h-4 text-emerald-500" />
                            <span className="text-sm font-medium text-muted-foreground">
                                Get In Touch
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Let's{' '}
                            <span className="gradient-text">Build Your Idea</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Have a project in mind? I'd love to hear about it.
                            Fill out the form below or reach out directly.
                        </p>
                    </motion.div>

                    {/* Contact Methods Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                        {contactMethods.map((method, index) => (
                            <motion.div
                                key={method.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {method.href ? (
                                    <a href={method.href} className="block h-full">
                                        <div className="glass rounded-2xl p-6 card-hover h-full text-center group">
                                            <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${colorVariants[method.color]} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                                <method.icon className="w-6 h-6" />
                                            </div>
                                            <p className="text-sm text-muted-foreground">{method.title}</p>
                                            <p className="font-medium">{method.value}</p>
                                        </div>
                                    </a>
                                ) : (
                                    <div className="glass rounded-2xl p-6 h-full text-center">
                                        <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${colorVariants[method.color]} flex items-center justify-center`}>
                                            <method.icon className="w-6 h-6" />
                                        </div>
                                        <p className="text-sm text-muted-foreground">{method.title}</p>
                                        <p className="font-medium">{method.value}</p>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="pb-16">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Left Column - Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="glass rounded-3xl p-8">
                                <h2 className="text-2xl font-bold mb-2">Start a Project</h2>
                                <p className="text-muted-foreground mb-8">
                                    Fill out the form and I'll get back to you within 24 hours.
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium mb-2">
                                                Your Name *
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

                                        {/* Email */}
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium mb-2">
                                                Email Address *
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
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        {/* Company */}
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-medium mb-2">
                                                Company / Organization
                                            </label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                                placeholder="Your Company"
                                            />
                                        </div>

                                        {/* Budget */}
                                        <div>
                                            <label htmlFor="budget" className="block text-sm font-medium mb-2">
                                                Estimated Budget
                                            </label>
                                            <select
                                                id="budget"
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                                            >
                                                <option value="">Select Budget Range</option>
                                                <option value="<5k">Less than $5,000</option>
                                                <option value="5k-10k">$5,000 - $10,000</option>
                                                <option value="10k-25k">$10,000 - $25,000</option>
                                                <option value="25k-50k">$25,000 - $50,000</option>
                                                <option value="50k+">$50,000+</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Project Details */}
                                    <div>
                                        <label htmlFor="projectDetails" className="block text-sm font-medium mb-2">
                                            Project Details *
                                        </label>
                                        <textarea
                                            id="projectDetails"
                                            name="projectDetails"
                                            value={formData.projectDetails}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all resize-none"
                                            placeholder="Tell me about your project: What is it? What problem does it solve? What features do you need?"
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
                                                Message Sent Successfully!
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5" />
                                                Send Message
                                            </>
                                        )}
                                    </motion.button>
                                </form>
                            </div>
                        </motion.div>

                        {/* Right Column - Info & FAQs */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            {/* Availability Card */}
                            <div className="glass rounded-3xl p-8">
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="relative flex h-4 w-4">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500" />
                                    </span>
                                    <h3 className="font-bold text-xl">Currently Available</h3>
                                </div>
                                <p className="text-muted-foreground mb-6">
                                    I'm open to new projects and collaborations. Whether you need a complete
                                    application or just consulting, let's talk!
                                </p>
                                <div className="flex items-center gap-4">
                                    <Globe className="w-5 h-5 text-muted-foreground" />
                                    <span className="text-muted-foreground">
                                        Working with clients worldwide
                                    </span>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="glass rounded-3xl p-8">
                                <h3 className="font-bold text-xl mb-4">Connect With Me</h3>
                                <div className="flex gap-4">
                                    {socialLinks.map((social) => (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className={`w-12 h-12 rounded-xl glass flex items-center justify-center text-muted-foreground ${social.color} transition-colors`}
                                        >
                                            <social.icon className="w-5 h-5" />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>

                            {/* FAQs */}
                            <div className="glass rounded-3xl p-8">
                                <h3 className="font-bold text-xl mb-6">Frequently Asked Questions</h3>
                                <div className="space-y-4">
                                    {faqs.map((faq, index) => (
                                        <div key={index} className="border-b border-border/50 last:border-b-0 pb-4 last:pb-0">
                                            <button
                                                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                                className="w-full text-left flex items-center justify-between gap-4"
                                            >
                                                <span className="font-medium">{faq.question}</span>
                                                <motion.span
                                                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                                                    className="text-muted-foreground shrink-0"
                                                >
                                                    ↓
                                                </motion.span>
                                            </button>
                                            <motion.div
                                                initial={false}
                                                animate={{
                                                    height: expandedFaq === index ? 'auto' : 0,
                                                    opacity: expandedFaq === index ? 1 : 0
                                                }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-muted-foreground mt-3 text-sm">
                                                    {faq.answer}
                                                </p>
                                            </motion.div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
