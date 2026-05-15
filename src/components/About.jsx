import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import SectionWrapper from './SectionWrapper';

const About = () => {
    const { lang } = useContext(LanguageContext);

    const t = {
        en: {
            title: "About Me",
            bio: "Computer Science student at Umm Al-Qura University with a strong interest in software development, networking, and IT support. Focused on understanding how systems work end-to-end, from applications to infrastructure, and motivated to continuously expand technical knowledge through hands-on experience.",
            timeline: [
                {
                    date: "Cooperative Training",
                    title: "Technical Support",
                    org: "Saudi Red Crescent Authority - IT Dept",
                    desc: "Provided technical support and maintenance for IT systems and resolved hardware/software issues."
                },
                {
                    date: "Expected 2027",
                    title: "B.Sc. Computer Science",
                    org: "Umm Al-Qura University - Makkah",
                    desc: "Focusing on Software Development and Databases."
                },
                {
                    date: "2024 (Hajj Season)",
                    title: "Seasonal Worker",
                    org: "Ministry of Hajj",
                    desc: "Supported logistics and crowd management. Developed strong teamwork and communication skills under pressure."
                }
            ]
        },
        ar: {
            title: "عني",
            bio: "طالب علوم حاسب في جامعة أم القرى بشغف كبير نحو تطوير البرمجيات، الشبكات، والدعم الفني. أركز على فهم استراتيجيات عمل الأنظمة البرمجية من البداية للنهاية وأسعى لتنمية مهاراتي التقنية من خلال الممارسة العملية.",
            timeline: [
                {
                    date: "تدريب تعاوني",
                    title: "دعم فني",
                    org: "هيئة الهلال الأحمر السعودي - قسم تقنية المعلومات",
                    desc: "تقديم الدعم الفني وصيانة أنظمة تقنية المعلومات وحل مشاكل الأجهزة والبرامج."
                },
                {
                    date: "متوقع 2027",
                    title: "بكالوريوس علوم حاسب",
                    org: "جامعة أم القرى - مكة المكرمة",
                    desc: "التركيز على تطوير البرمجيات وقواعد البيانات."
                },
                {
                    date: "2024 (موسم الحج)",
                    title: "موظف موسمي",
                    org: "وزارة الحج والعمرة",
                    desc: "دعم العمليات اللوجستية وإدارة الحشود. تطوير مهارات العمل الجماعي والتواصل الفعال تحت الضغط."
                }
            ]
        }
    }[lang];


    return (
        <SectionWrapper id="about" className="section">
            <div className="container">
                <h2 className="section-title">{t.title}</h2>
                <div className="about-content">
                    <div className="bio">
                        <p>{t.bio}</p>
                    </div>
                    <div className="timeline">
                        {t.timeline.map((item, index) => (
                            <div className="timeline-item" key={index}>
                                <div className="timeline-dot"></div>
                                <span className="timeline-date">{item.date}</span>
                                <div className="timeline-content">
                                    <h3>{item.title}</h3>
                                    <p style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>{item.org}</p>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default About;
