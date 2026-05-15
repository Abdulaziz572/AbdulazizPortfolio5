import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SpaceScene = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            // Calculate mouse position relative to the center of the screen
            // Range from -1 to 1
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            setMousePosition({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Parallax logic: Astronaut moves more than Black Hole to create depth (z-index illusion)
    const astronautParallaxX = mousePosition.x * -40;
    const astronautParallaxY = mousePosition.y * -40;

    const blackHoleParallaxX = mousePosition.x * -15;
    const blackHoleParallaxY = mousePosition.y * -15;

    return (
        <div className="space-scene-container" dir="ltr">
            {/* Black Hole / Vortex Layer */}
            <motion.div
                className="black-hole-wrapper"
                animate={{ x: blackHoleParallaxX, y: blackHoleParallaxY }}
                transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
                <motion.div
                    className="black-hole"
                    animate={{ rotate: [0, -360] }}
                    transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                >
                    <div className="vortex-core"></div>
                </motion.div>
            </motion.div>

            {/* Astronaut Layer */}
            <motion.div
                className="astronaut-wrapper"
                animate={{ x: astronautParallaxX, y: astronautParallaxY }}
                transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            >
                {/* Floating physics within its parallax wrapper */}
                <motion.div
                    className="astronaut"
                    animate={{ y: [0, -20, 0], rotate: [-2, 3, -2] }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/1126/1126012.png"
                        alt="Floating Astronaut"
                    />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default SpaceScene;
