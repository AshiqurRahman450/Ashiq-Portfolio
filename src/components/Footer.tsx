'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Github,
    Linkedin,
    Twitter,
    Mail,
    Phone,
    MapPin,
    Code2,
    Heart,
    ArrowUpRight
} from 'lucide-react';

const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

const services = [
    'Web Development',
    'Mobile App Development',
    'Admin Panel Development',
    'API Development',
    'Payment Integration',
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden">
            {/* Gradient Top Border */}
            <div className="h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

            <div className="relative bg-gradient-to-b from-muted/30 to-muted/60">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }} />
                </div>

                <div className="container-custom relative py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* Brand Section */}
                        <div className="lg:col-span-1">
                            <Link href="/" className="flex items-center gap-2 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-purple-600 flex items-center justify-center">
                                    <Code2 className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold">
                                    <span className="gradient-text">Ashiqur</span>
                                    <span> Rahman</span>
                                </span>
                            </Link>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                Full Stack & Mobile App Developer crafting premium digital experiences
                                that drive business growth.
                            </p>
                            <div className="flex gap-3">
                                {socialLinks.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:border-emerald-500/50 transition-colors group"
                                    >
                                        <social.icon className="w-4 h-4 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
                            <ul className="space-y-3">
                                {quickLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                                        >
                                            {link.label}
                                            <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h3 className="font-semibold text-lg mb-6">Services</h3>
                            <ul className="space-y-3">
                                {services.map((service) => (
                                    <li key={service} className="text-muted-foreground">
                                        {service}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h3 className="font-semibold text-lg mb-6">Get In Touch</h3>
                            <ul className="space-y-4">
                                <li>
                                    <a
                                        href="mailto:arahman.contact1@gmail.com"
                                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                                    >
                                        <span className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                                            <Mail className="w-4 h-4" />
                                        </span>
                                        arahman.contact1@gmail.com
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="tel:+917810091290"
                                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                                    >
                                        <span className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                                            <Phone className="w-4 h-4" />
                                        </span>
                                        +91 7810091290
                                    </a>
                                </li>
                                <li className="flex items-center gap-3 text-muted-foreground">
                                    <span className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                                        <MapPin className="w-4 h-4" />
                                    </span>
                                    Chennai and Kumbakonam, Tamil Nadu
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-border/50">
                    <div className="container-custom py-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            <p className="text-sm text-muted-foreground text-center md:text-left">
                                © {currentYear} Ashiqur Rahman Freelancer. All rights reserved.
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                                Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using Next.js & Tailwind
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
