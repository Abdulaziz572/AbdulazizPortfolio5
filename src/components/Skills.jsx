import React, { useContext, useEffect, useRef, useState } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import SectionWrapper from './SectionWrapper';

const Skills = () => {
    const { lang } = useContext(LanguageContext);
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    // Replaces the window scroll event for performance
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const [entry] = entries;
            if (entry.isIntersecting) {
                setIsVisible(true);
            }
        }, {
            root: null,
            rootMargin: '0px',
            threshold: 0.3
        });

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    const t = {
        en: {
            title: "Technical Skills",
            softTitle: "Soft Skills & Tools",
            tags: ["Teamwork", "Problem Solving", "Adaptability", "Time Management", "Communication", "Git", "VS Code"]
        },
        ar: {
            title: "المهارات التقنية",
            softTitle: "المهارات الشخصية والأدوات",
            tags: ["العمل الجماعـي", "حل المشكلات", "التكيف", "إدارة الوقت", "التواصل", "Git", "VS Code"]
        }
    }[lang];

    const hardSkills = [
        { name: 'Java', value: 90 },
        { name: 'Web Dev (HTML/CSS/JS)', value: 85 },
        { name: 'SQL / MySQL', value: 80 },
        { name: 'PHP', value: 75 }
    ];

    return (
        <div ref={sectionRef}>
            <SectionWrapper id="skills" className="section">
                <div className="container">
                    <h2 className="section-title">{t.title}</h2>
                    <div className="skills-grid">
                        <div className="hard-skills">
                            {hardSkills.map((skill, index) => (
                                <div className="skill-bar" key={index}>
                                    <div className="info">
                                        <p>{skill.name}</p>
                                        <p>{skill.value}%</p>
                                    </div>
                                    <div className="bar">
                                        <span style={{ width: isVisible ? `${skill.value}%` : '0', transition: 'width 1.5s cubic-bezier(0.22, 1, 0.36, 1)' }}></span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="soft-skills">
                            <h3>{t.softTitle}</h3>
                            <div className="tags">
                                {t.tags.map((tag, index) => (
                                    <span className="tag" key={index}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Skills;
