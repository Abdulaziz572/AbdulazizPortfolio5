import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Phone, Mail, MapPin } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const Contact = () => {
    const { lang } = useContext(LanguageContext);

    const t = {
        en: { title: "Get In Touch" },
        ar: { title: "تواصل معي" }
    }[lang];

    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="section-title">{t.title}</h2>
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <div className="item">
                            <Phone size={24} className="contact-icon" />
                            <span>0550783444</span>
                        </div>
                        <div className="item">
                            <Mail size={24} className="contact-icon" />
                           <a href="mailto:abdulaziz.mufaq@gmail.com" className="contact-email">
  abdulaziz.mufaq@gmail.com
</a>
                        </div>
                        <div className="item">
                            <MapPin size={24} className="contact-icon" />
                            <span>Makkah, Saudi Arabia</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
