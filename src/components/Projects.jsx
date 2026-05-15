import React, { useContext, useState } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Github, ExternalLink, X } from 'lucide-react';

const projects = [
    {
        id: 1,
        titleEn: 'Online Laundry Service',
        titleAr: 'خدمة المغسلة الإلكترونية',
        descEn: 'Web-based laundry management system.',
        descAr: 'نظام إدارة مغاسل يعتمد على الويب لتسهيل العمليات.',
        tech: ['Java', 'MySQL', 'Bootstrap'],
        fullDescEn: 'A comprehensive web application designed to manage laundry shop operations including order tracking, customer management, and billing, built robustly with Java Servlets and MySQL.',
        fullDescAr: 'تطبيق ويب شامل مصمم لإدارة عمليات محلات غسيل الملابس بما في ذلك تتبع الطلبات، إدارة العملاء، والفوترة، مبني بشكل متين باستخدام Java Servlets و MySQL.'
    },
    {
        id: 2,
        titleEn: 'Inventory Management',
        titleAr: 'إدارة المخزون',
        descEn: 'Designed system behavior and interactions using UML diagrams.',
        descAr: 'تصميم سلوكيات وتفاعلات النظام باستخدام مخططات UML.',
        tech: ['UML', 'System Design', 'Software Engineering'],
        fullDescEn: 'Planned and architected a robust inventory management system, creating detailed use-case, sequence, and class diagrams to ensure a flawless development phase.',
        fullDescAr: 'تخطيط وهندسة نظام قوي لإدارة المخزون، مع إنشاء مخططات تفصيلية لحالات الاستخدام، التسلسل، والفئات لضمان مرحلة تطوير خالية من العيوب.'
    },
    {
        id: 3,
        titleEn: 'Deep Learning Project',
        titleAr: 'مشروع التعلم العميق',
        descEn: 'Neural network for image classification built with Keras and TensorFlow.',
        descAr: 'شبكة عصبية لتصنيف الصور مبنية باستخدام Keras و TensorFlow.',
        tech: ['Python', 'TensorFlow', 'Keras'],
        fullDescEn: 'Developed a convolutional neural network (CNN) capable of accurately classifying images into multiple categories, trained on a large custom dataset.',
        fullDescAr: 'تطوير شبكة عصبية تلافيفية (CNN) قادرة على تصنيف الصور بدقة إلى فئات متعددة، وتم تدريبها على مجموعة بيانات ضخمة مخصصة.'
    }
];

const ProjectModal = ({ project, onClose, lang }) => {
    if (!project) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>
                <h2>{lang === 'ar' ? project.titleAr : project.titleEn}</h2>

                <div className="tech-stack">
                    {project.tech.map((t, i) => (
                        <span key={i} className="tech-tag">{t}</span>
                    ))}
                </div>

                <p className="modal-desc">
                    {lang === 'ar' ? project.fullDescAr : project.fullDescEn}
                </p>

                <div className="modal-actions">
                    {/* Placeholder buttons for demo */}
                    <button className="btn primary" onClick={onClose}>
                        {lang === 'ar' ? 'رؤية مشاريع أخرى' : 'See other projects'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const Projects = () => {
    const { lang } = useContext(LanguageContext);
    const [selectedProject, setSelectedProject] = useState(null);

    const t = {
        en: { title: "Featured Projects" },
        ar: { title: "أبرز المشاريع" }
    }[lang];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">{t.title}</h2>
                <div className="projects-grid">
                    {projects.map((p) => (
                        <div
                            className="project-card"
                            key={p.id}
                            onClick={() => setSelectedProject(p)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="card-image">
                                {/* Fallback pattern graphic, since we don't have images yet */}
                                <div style={{ fontSize: '3rem', opacity: 0.5 }}>📁</div>
                            </div>
                            <div className="card-content">
                                <h3>{lang === 'ar' ? p.titleAr : p.titleEn}</h3>
                                <p>{lang === 'ar' ? p.descAr : p.descEn}</p>
                                <div className="card-links" onClick={(e) => e.stopPropagation()}>
                                    <a href="#github"><Github size={20} /></a>
                                    <a href="#external"><ExternalLink size={20} /></a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Project Details Feature */}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                    lang={lang}
                />
            )}
        </section>
    );
};

export default Projects;
