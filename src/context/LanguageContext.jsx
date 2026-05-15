import React, { createContext, useState, useEffect } from 'react';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(localStorage.getItem('portfolio-lang') || 'en');

    const toggleLang = () => {
        setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
    };

    useEffect(() => {
        localStorage.setItem('portfolio-lang', lang);
        if (lang === 'ar') {
            document.body.classList.add('rtl');
            document.documentElement.dir = 'rtl';
            document.documentElement.lang = 'ar';
        } else {
            document.body.classList.remove('rtl');
            document.documentElement.dir = 'ltr';
            document.documentElement.lang = 'en';
        }
    }, [lang]);

    return (
        <LanguageContext.Provider value={{ lang, toggleLang }}>
            {children}
        </LanguageContext.Provider>
    );
};
