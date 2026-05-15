import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const Footer = () => {
    const { lang } = useContext(LanguageContext);

    return (
        <footer>
            <p>
                &copy; {new Date().getFullYear()}{' '}
                {lang === 'ar'
                    ? 'المحفظة الإلكترونية. جميع الحقوق محفوظة.'
                    : 'Portfolio. All Rights Reserved.'}
            </p>
        </footer>
    );
};

export default Footer;
