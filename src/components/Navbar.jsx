import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { Menu, X } from 'lucide-react';

const translations = {
    en: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        certifications: 'Certifications',
        projects: 'Projects',
        blog: 'Blog',
        contact: 'Contact',
        langToggle: 'عربي',
    },
    ar: {
        home: 'الرئيسية',
        about: 'من أنا',
        skills: 'المهارات',
        certifications: 'الشهادات',
        projects: 'المشاريع',
        blog: 'المدونة',
        contact: 'تواصل معي',
        langToggle: 'EN',
    },
};

const Navbar = () => {
    const { lang, toggleLang } = useContext(LanguageContext);
    const [isOpen, setIsOpen] = useState(false);
    const t = translations[lang];

    const handleLinkClick = () => setIsOpen(false);

    return (
        <nav className="navbar">
            <div className="logo">Abdulaziz.</div>
            <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                <li><Link to="/#hero" onClick={handleLinkClick}>{t.home}</Link></li>
                <li><Link to="/#about" onClick={handleLinkClick}>{t.about}</Link></li>
                <li><Link to="/#skills" onClick={handleLinkClick}>{t.skills}</Link></li>
                <li><Link to="/#certifications" onClick={handleLinkClick}>{t.certifications}</Link></li>
                <li><Link to="/#projects" onClick={handleLinkClick}>{t.projects}</Link></li>
                <li><Link to="/blog" onClick={handleLinkClick}>{t.blog}</Link></li>
                <li><Link to="/#contact" onClick={handleLinkClick}>{t.contact}</Link></li>
                <li>
                    <button className="btn secondary" onClick={toggleLang} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                        {t.langToggle}
                    </button>
                </li>
            </ul>
            <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={28} color="#e2e8f0" /> : <Menu size={28} color="#e2e8f0" />}
            </div>
        </nav>
    );
};

export default Navbar;
