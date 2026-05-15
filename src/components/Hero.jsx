import React, { useEffect, useRef, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import HexagonGrid from './HexagonGrid';

const Hero = () => {
    const canvasRef = useRef(null);
    const { lang } = useContext(LanguageContext);

    const t = {
        en: {
            greeting: "Hello, I'm ",
            name: "Abdulaziz Althubaiti",
            roles: ["Computer Science Student", "Web Developer", "Java Developer", "Problem Solver"],
            viewWork: "View My Work",
            contactMe: "Contact Me"
        },
        ar: {
            greeting: "مرحباً، أنا ",
            name: "عبدالعزيز الثبيتي",
            roles: ["طالب علوم حاسب", "مطور ويب", "مطور جافا", "مُحلل مشكلات"],
            viewWork: "شاهد أعمالي",
            contactMe: "تواصل معي"
        }
    }[lang];

    useEffect(() => {
        // Particle Animation Logic
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const setDimensions = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        setDimensions();

        let particlesArray = [];
        let mouse = {
            x: null,
            y: null,
            radius: (canvas.height / 80) * (canvas.width / 80)
        };

        const handleMouseMove = (event) => {
            mouse.x = event.clientX; // Use clientX instead of x
            mouse.y = event.clientY;
        };

        const handleResize = () => {
            setDimensions();
            mouse.radius = ((canvas.height / 80) * (canvas.height / 80));
            init();
        };

        const handleMouseOut = () => {
            mouse.x = undefined;
            mouse.y = undefined;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);
        window.addEventListener('mouseout', handleMouseOut);

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
            update() {
                if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
                if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;

                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius + this.size) {
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    const force = (mouse.radius - distance) / mouse.radius;
                    const directionX = forceDirectionX * force * 3;
                    const directionY = forceDirectionY * force * 3;

                    if (distance < mouse.radius) {
                        this.x -= directionX;
                        this.y -= directionY;
                    }
                }
                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        function init() {
            particlesArray = [];
            let numberOfParticles = (canvas.height * canvas.width) / 9000;
            for (let i = 0; i < numberOfParticles * 2; i++) {
                let size = (Math.random() * 2) + 0.5;
                let x = (Math.random() * ((window.innerWidth - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((window.innerHeight - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 0.4) - 0.2;
                let directionY = (Math.random() * 0.4) - 0.2;
                let color = 'rgba(56, 189, 248, 0.4)';

                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        let animationFrameId;
        function animate() {
            animationFrameId = requestAnimationFrame(animate);
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
        }

        init();
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mouseout', handleMouseOut);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    // Simple typing effect with standard React state
    const [currentRoleIndex, setCurrentRoleIndex] = React.useState(0);
    const [currentText, setCurrentText] = React.useState('');
    const [isDeleting, setIsDeleting] = React.useState(false);

    useEffect(() => {
        const roles = t.roles;
        let timeout;

        if (isDeleting) {
            if (currentText === '') {
                setIsDeleting(false);
                setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
                timeout = setTimeout(() => { }, 500);
            } else {
                timeout = setTimeout(() => {
                    setCurrentText(currentText.slice(0, -1));
                }, 50);
            }
        } else {
            if (currentText === roles[currentRoleIndex]) {
                timeout = setTimeout(() => setIsDeleting(true), 2000);
            } else {
                timeout = setTimeout(() => {
                    setCurrentText(roles[currentRoleIndex].slice(0, currentText.length + 1));
                }, 100);
            }
        }

        return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentRoleIndex, t.roles]);


    return (
        <>
            <canvas id="canvas1" ref={canvasRef}></canvas>
            <section id="hero" className="hero-section">
                <div className="hero-content">
                    <h1>{t.greeting} <span className="highlight">{t.name}</span></h1>
                    <p className="typing-text">{lang === 'ar' ? 'أنا' : 'I am a'} <span className="dynamic-role">{currentText}</span><span className="cursor" style={{ borderRight: '2px solid var(--primary-color)' }}></span></p>
                    <div className="cta-buttons">
                        <a href="#projects" className="btn primary">{t.viewWork}</a>
                        <a href="#contact" className="btn secondary">{t.contactMe}</a>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="glow-circle"></div>
                    <HexagonGrid />
                </div>
            </section>
        </>
    );
};

export default Hero;
