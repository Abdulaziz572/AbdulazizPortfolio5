import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import SectionWrapper from './SectionWrapper';

const Certifications = () => {
    const { lang } = useContext(LanguageContext);

    const t = {
        en: {
            title: "Certifications",
            certs: [
                { org: "SDAIA", name: "Fundamentals of Artificial Intelligence (2025)" },
                { org: "Tuwaiq Academy", name: "Deep Learning using Keras (2025)" },
                { org: "Satr Platform", name: "Web Development Track (2025)" },
                { org: "Satr Platform", name: "Java Programming Track (2025)" }
            ]
        },
        ar: {
            title: "الشهادات",
            certs: [
                { org: "سدايا - SDAIA", name: "أساسيات الذكاء الاصطناعي (2025)" },
                { org: "أكاديمية طويق", name: "التعلم العميق باستخدام Keras (2025)" },
                { org: "منصة سطر", name: "مسار تطوير الويب (2025)" },
                { org: "منصة سطر", name: "مسار برمجة جافا (2025)" }
            ]
        }
    }[lang];

    return (
        <section id="certifications" className="section">
            <div className="container">
                <h2 className="section-title">{t.title}</h2>
                <div className="projects-grid">
                    {t.certs.map((cert, index) => (
                        <div className="project-card certification-card" key={index}>
                            <div className="card-content">
                                <h3>{cert.org}</h3>
                                <p>{cert.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
