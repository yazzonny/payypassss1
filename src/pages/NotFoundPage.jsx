import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Home, Compass } from 'lucide-react';

export const NotFoundPage = () => {
  const { language } = useLanguage();
  const ar = language === 'ar';
  return (
    <div className="container" style={{ padding: '90px 20px', textAlign: 'center' }}>
      <div className="nf-code" aria-hidden="true">404</div>
      <h1 style={{ marginBottom: 10 }}>{ar ? 'الصفحة غير موجودة' : 'Page not found'}</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>
        {ar ? 'الرابط الذي فتحته غير صحيح أو تم نقله.' : 'The link you followed is broken or the page has moved.'}
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-primary"><Home size={16} /><span>{ar ? 'الرئيسية' : 'Home'}</span></Link>
        <Link to="/catalog" className="btn btn-outline"><Compass size={16} /><span>{ar ? 'تصفح المتجر' : 'Browse store'}</span></Link>
      </div>
    </div>
  );
};
