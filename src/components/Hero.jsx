import React from 'react';
import { motion } from 'framer-motion';

import { memories } from '../data/memories';

const Hero = () => {
    // Use first 12 memories for the carousel, or fallback if not enough
    const carouselImages = memories.length > 0
        ? memories.slice(0, 12).map(m => m.imageUrl)
        : Array.from({ length: 12 }, (_, i) => `https://picsum.photos/seed/${i + 200}/300/400`);
    const radius = 500; // Increased radius for better spacing

    return (
        <section style={{
            padding: '4rem 2rem 12rem', // Increased bottom padding to prevent clipping
            textAlign: 'center',
            maxWidth: '100%',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '5rem',
            perspective: '2000px', // Increased perspective for better depth
            overflow: 'visible' // Allow 3D elements to extend
        }}>
            <div style={{ maxWidth: '800px', zIndex: 10, position: 'relative' }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                        fontSize: 'clamp(3rem, 6vw, 5rem)',
                        fontWeight: '800',
                        marginBottom: '1rem',
                        background: 'linear-gradient(to right, #ffffff, #ffd700)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        letterSpacing: '-0.02em',
                        textShadow: '0 10px 30px rgba(0,0,0,0.3)'
                    }}
                >
                    Ramesh Soo
                </motion.h1>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                        fontWeight: '600',
                        marginBottom: '1.5rem',
                        color: 'var(--text-secondary)',
                    }}
                >
                    My Life's Album
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-secondary)',
                        lineHeight: '1.6',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}
                >
                    A journey through time, capturing precious moments from birth to today.
                    <br />
                    Every picture tells a beautiful story.
                </motion.p>
            </div>

            {/* 3D Rotating Carousel Container */}
            <div style={{
                position: 'relative',
                width: '300px',
                height: '400px',
                transformStyle: 'preserve-3d',
                transform: 'rotateX(-10deg)', // Slight tilt for better 3D view
            }}>
                <motion.div
                    animate={{ rotateY: 360 }}
                    transition={{
                        duration: 30, // Slower for smoother feel
                        ease: "linear",
                        repeat: Infinity
                    }}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        transformStyle: 'preserve-3d',
                        willChange: 'transform' // Optimize performance
                    }}
                >
                    {carouselImages.map((img, index) => {
                        const angle = (index / carouselImages.length) * 360;

                        return (
                            <div
                                key={index}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                                    backfaceVisibility: 'hidden',
                                }}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.1, y: -20 }}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '20px',
                                        overflow: 'hidden',
                                        border: '2px solid rgba(255,255,255,0.1)',
                                        boxShadow: '0 15px 40px rgba(0,0,0,0.6)',
                                        background: 'rgba(0,0,0,0.8)',
                                        position: 'relative'
                                    }}>
                                    <img
                                        src={img}
                                        alt={`Memory ${index}`}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            opacity: 0.95
                                        }}
                                    />
                                    {/* Reflection effect */}
                                    <div style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        background: 'linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, transparent 40%)',
                                        pointerEvents: 'none'
                                    }} />
                                </motion.div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
