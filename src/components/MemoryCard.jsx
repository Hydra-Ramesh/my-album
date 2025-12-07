import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart, ZoomIn, ArrowRight, Download } from 'lucide-react';

const MemoryCard = ({ memory, onClick, style, hasNext }) => {
    const handleDownload = async (e) => {
        e.stopPropagation(); // Prevent card click
        try {
            const response = await fetch(memory.imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `memory-${memory.id}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            // Fallback for same-origin or if fetch fails (though fetch is better for cross-origin)
            const link = document.createElement('a');
            link.href = memory.imageUrl;
            link.download = `memory-${memory.id}.jpg`;
            link.target = "_blank"; // Open in new tab if download fails
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div style={{ ...style, padding: '15px', position: 'relative' }}>
            <motion.div
                className="memory-card"
                whileHover={{
                    y: -10,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                    borderColor: 'var(--accent)'
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onClick(memory)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    backdropFilter: 'blur(20px)',
                    position: 'relative',
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                }}
            >
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                    <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        src={memory.imageUrl}
                        alt={memory.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        loading="lazy"
                    />
                    <div style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'rgba(0,0,0,0.6)',
                        padding: '6px 12px',
                        borderRadius: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        backdropFilter: 'blur(4px)',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        <Calendar size={14} color="var(--accent)" />
                        <span style={{ fontWeight: 600 }}>{memory.year}</span>
                    </div>

                    {/* Hover Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(0,0,0,0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <div style={{
                            background: 'rgba(255,255,255,0.2)',
                            padding: '12px',
                            borderRadius: '50%',
                            backdropFilter: 'blur(5px)'
                        }}>
                            <ZoomIn size={24} color="white" />
                        </div>
                    </motion.div>
                </div>

                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                    {/* Decorative gradient line */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: '1.5rem',
                        right: '1.5rem',
                        height: '1px',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
                    }} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span style={{
                            fontSize: '0.8rem',
                            color: 'var(--accent)',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            {memory.date}
                        </span>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <motion.div
                                whileHover={{ scale: 1.2, color: 'var(--accent)' }}
                                onClick={handleDownload}
                                style={{ zIndex: 5 }}
                                title="Download Image"
                            >
                                <Download size={18} color="rgba(255,255,255,0.6)" />
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.2, color: '#ff4b4b' }}>
                                <Heart size={18} color="rgba(255,255,255,0.4)" />
                            </motion.div>
                        </div>
                    </div>

                    <h3 style={{
                        fontSize: '1.4rem',
                        marginBottom: '0.75rem',
                        fontWeight: '700',
                        lineHeight: '1.3',
                        background: 'linear-gradient(to right, #fff, #ccc)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        {memory.title}
                    </h3>

                    <p style={{
                        fontSize: '0.95rem',
                        color: 'var(--text-secondary)',
                        lineHeight: '1.6',
                        flex: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}>
                        {memory.description}
                    </p>
                </div>
            </motion.div>

            {/* Animated Sequence Arrow */}
            {hasNext && (
                <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        bottom: '25px',
                        right: '-10px',
                        zIndex: 10,
                        background: 'var(--accent)',
                        borderRadius: '50%',
                        padding: '8px',
                        boxShadow: '0 4px 12px rgba(255, 215, 0, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <ArrowRight size={16} color="#0f0c29" strokeWidth={3} />
                </motion.div>
            )}
        </div>
    );
};

export default MemoryCard;
