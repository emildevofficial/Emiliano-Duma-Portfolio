import { motion } from 'framer-motion';

const AnimatedBackground = () => {
    return (
        <div className="bg-canvas-v2">
            <motion.div
                className="carbon-shape shape-a"
                animate={{
                    x: [0, 30, -30, 0],
                    y: [0, -40, 40, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="carbon-shape shape-b"
                animate={{
                    x: [0, -20, 20, 0],
                    y: [0, 50, -50, 0],
                }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            />

            {/* Optimized Noise Texture */}
            <div className="noise-overlay"></div>

            <style jsx>{`
                .bg-canvas-v2 {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: -1;
                    overflow: hidden;
                    background: #050505;
                }
                .carbon-shape {
                    position: absolute;
                    width: 50vw;
                    height: 50vw;
                    border-radius: 50%;
                    filter: blur(80px); /* Reduced from 180px for performance */
                    opacity: 0.03;
                    will-change: transform;
                }
                .shape-a {
                    top: -5%;
                    right: -5%;
                    background: #d4af37;
                }
                .shape-b {
                    bottom: -10%;
                    left: -5%;
                    background: #ffffff;
                }
                .noise-overlay {
                    position: absolute;
                    inset: 0;
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
                    opacity: 0.015;
                    pointer-events: none;
                }
            `}</style>
        </div>
    );
};

export default AnimatedBackground;
