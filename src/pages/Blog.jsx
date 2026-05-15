import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
    {
        id: 1,
        date: 'March 15, 2026',
        titleEn: 'The Future of Web Development',
        titleAr: 'مستقبل تطوير الويب',
        excerptEn: 'Exploring the latest trends in React, Server Components, and the evolution of the modern web stack.',
        excerptAr: 'استكشاف أحدث الاتجاهات في React، مكونات الخادم، وتطور حزمة الويب الحديثة.'
    },
    {
        id: 2,
        date: 'February 28, 2026',
        titleEn: 'Mastering System Design',
        titleAr: 'احتراف تصميم الأنظمة',
        excerptEn: 'A deep dive into building scalable architectures and understanding UML diagrams for large scale applications.',
        excerptAr: 'غوص عميق في بناء هياكل قابلة للتوسع وفهم مخططات UML للتطبيقات واسعة النطاق.'
    },
    {
        id: 3,
        date: 'January 10, 2026',
        titleEn: 'Getting Started with Neural Networks',
        titleAr: 'البدء مع الشبكات العصبية',
        excerptEn: 'My journey learning Deep Learning using Keras and TensorFlow, with practical examples in Python.',
        excerptAr: 'رحلتي في تعلم التعلم العميق باستخدام Keras و TensorFlow، مع أمثلة عملية بلغة بايثون.'
    }
];

const Blog = () => {
    const { lang } = useContext(LanguageContext);

    const t = {
        en: {
            title: "Blog & Articles",
            subtitle: "Thoughts, tutorials, and insights on software development.",
            readMore: "Read More"
        },
        ar: {
            title: "المدونة والمقالات",
            subtitle: "أفكار، دروس، ورؤى حول تطوير البرمجيات.",
            readMore: "اقرأ المزيد"
        }
    }[lang];

    return (
        <>
            <div className="blog-header">
                <h1 className="section-title" style={{ marginBottom: '1rem' }}>{t.title}</h1>
                <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>{t.subtitle}</p>
            </div>

            <div className="blog-grid">
                {blogPosts.map((post) => (
                    <article className="blog-card" key={post.id}>
                        <div className="blog-image">
                            <div style={{ fontSize: '3rem', opacity: 0.5 }}>📰</div>
                        </div>
                        <div className="blog-content">
                            <span className="blog-date">{post.date}</span>
                            <h3>{lang === 'ar' ? post.titleAr : post.titleEn}</h3>
                            <p>{lang === 'ar' ? post.excerptAr : post.excerptEn}</p>

                            <a href="#" className="read-more">
                                {t.readMore} <ArrowRight size={16} />
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
};

export default Blog;
