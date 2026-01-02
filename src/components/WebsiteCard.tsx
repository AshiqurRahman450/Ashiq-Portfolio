'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { FaGlobe, FaCode, FaRocket, FaStar } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import { BiCodeAlt } from 'react-icons/bi';
import { Website } from '@/data/projects';

interface WebsiteCardProps {
    website: Website;
    index?: number;
}

export default function WebsiteCard({ website, index = 0 }: WebsiteCardProps) {
    const [imageError, setImageError] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    // 3D Tilt Effect
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
    };

    // Get preview image URL
    const getPreviewImage = () => {
        if (website.previewImage) return website.previewImage;
        if (website.liveUrl) {
            // Using thum.io for auto-preview
            return `https://image.thum.io/get/width/1200/crop/630/noanimate/${website.liveUrl}`;
        }
        return null;
    };

    // Card animation variants  
    const cardVariants = {
        hidden: {
            opacity: 0,
            rotateX: 45,
            y: 50,
            scale: 0.9
        },
        visible: (i: number) => ({
            opacity: 1,
            rotateX: 0,
            y: 0,
            scale: 1,
            transition: {
                delay: i * 0.12,
                duration: 0.7,
                type: "spring",
                stiffness: 80,
                damping: 12
            }
        }),
        hover: {
            scale: 1.02,
            transition: { duration: 0.3 }
        }
    };

    const previewImage = getPreviewImage();

    return (
        <motion.div
            ref={cardRef}
            custom={index}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="group perspective-1000"
        >
            <motion.div
                className="glass rounded-3xl overflow-hidden h-full flex flex-col relative"
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Browser Frame with 3D Effect */}
                <div className="relative" style={{ transform: "translateZ(20px)" }}>
                    <div className="browser-frame m-4 mb-0">
                        {/* Browser Header */}
                        <div className="browser-header relative">
                            <div className="flex gap-2">
                                <motion.span
                                    className="browser-dot red"
                                    whileHover={{ scale: 1.3 }}
                                />
                                <motion.span
                                    className="browser-dot yellow"
                                    whileHover={{ scale: 1.3 }}
                                />
                                <motion.span
                                    className="browser-dot green"
                                    whileHover={{ scale: 1.3 }}
                                />
                            </div>
                            <div className="flex-1 mx-4">
                                <div className="max-w-xs mx-auto px-3 py-1.5 rounded-lg bg-background/50 text-xs text-muted-foreground truncate text-center flex items-center justify-center gap-2">
                                    <FaGlobe className="w-3 h-3" />
                                    {website.liveUrl?.replace(/^https?:\/\//, '').split('/')[0] || 'Preview'}
                                </div>
                            </div>

                            {/* Sparkle on hover */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={isHovered ? { opacity: 1, scale: 1, rotate: 360 } : { opacity: 0, scale: 0 }}
                                transition={{ duration: 0.5 }}
                                className="absolute right-3"
                            >
                                <HiSparkles className="w-4 h-4 text-yellow-400" />
                            </motion.div>
                        </div>

                        {/* Preview Area */}
                        <div className="relative aspect-video bg-gradient-to-br from-muted/50 to-muted overflow-hidden">
                            {previewImage && !imageError ? (
                                <Image
                                    src={previewImage}
                                    alt={`${website.name} preview`}
                                    fill
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                                    onError={() => setImageError(true)}
                                    unoptimized={previewImage.includes('thum.io')}
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-500/10 to-purple-500/10">
                                    <motion.div
                                        className="text-center"
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <FaGlobe className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                                        <p className="text-sm text-muted-foreground">Preview</p>
                                    </motion.div>
                                </div>
                            )}

                            {/* Hover Overlay with Glow */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center pb-6"
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {website.liveUrl && (
                                    <motion.a
                                        href={website.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary text-sm py-2.5 px-6 flex items-center gap-2"
                                        initial={{ y: 20, opacity: 0 }}
                                        whileHover={{ y: 0, opacity: 1, scale: 1.05 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Eye className="w-4 h-4" />
                                        Visit Live Site
                                        <FaRocket className="w-3 h-3" />
                                    </motion.a>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-4 flex-1 flex flex-col relative z-10">
                    {/* Title & Badge */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="font-semibold text-lg">{website.name}</h3>
                        <div className="flex items-center gap-2 shrink-0">
                            {website.featured && (
                                <motion.span
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.3, type: "spring" }}
                                >
                                    <FaStar className="w-3 h-3" />
                                    Featured
                                </motion.span>
                            )}
                            {website.category === 'admin' && (
                                <motion.span
                                    className="px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400 flex items-center gap-1"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.4, type: "spring" }}
                                >
                                    <FaCode className="w-3 h-3" />
                                    Admin
                                </motion.span>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">
                        {website.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {website.tech.slice(0, 4).map((tech, i) => (
                            <motion.span
                                key={tech}
                                className="tech-chip flex items-center gap-1"
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <BiCodeAlt className="w-3 h-3" />
                                {tech}
                            </motion.span>
                        ))}
                        {website.tech.length > 4 && (
                            <span className="tech-chip">+{website.tech.length - 4}</span>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                        {website.liveUrl && (
                            <motion.a
                                href={website.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(16, 185, 129, 0.2)" }}
                                whileTap={{ scale: 0.97 }}
                                className="flex-1 btn-primary text-sm py-2.5 flex items-center justify-center gap-2"
                            >
                                <ExternalLink className="w-4 h-4" />
                                View Live
                            </motion.a>
                        )}
                    </div>
                </div>

                {/* Animated Border Glow on Hover */}
                <motion.div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
                    style={{
                        background: "linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(139, 92, 246, 0.3) 100%)",
                        filter: "blur(20px)",
                        zIndex: -1
                    }}
                />
            </motion.div>
        </motion.div>
    );
}
