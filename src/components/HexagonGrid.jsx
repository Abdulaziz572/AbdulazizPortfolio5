import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiMysql, SiTypescript } from 'react-icons/si';

const skills = [
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
    { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'SQL', icon: SiMysql, color: '#4479A1' },
];

const MagneticHexagon = ({ skill }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);

        // Magnetic pull ratio
        setPosition({ x: middleX * 0.25, y: middleY * 0.25 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
            className="honeycomb-cell"
            style={{
                '--hover-color': skill.color,
            }}
        >
            <div className="honeycomb-inner">
                <skill.icon className="honeycomb-icon" style={{ color: skill.color }} />
                <span className="honeycomb-label">{skill.name}</span>
            </div>
        </motion.div>
    );
};

const HexagonGrid = () => {
    return (
        <div className="hexagon-container" dir="ltr">
            <div className="honeycomb">
                {skills.map((skill, index) => (
                    <MagneticHexagon key={index} skill={skill} />
                ))}
            </div>
        </div>
    );
};

export default HexagonGrid;
