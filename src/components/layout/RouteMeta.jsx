import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const TITLES = {
  '/': ['PlayPass — All Access, Everywhere', 'PlayPass — اشتراكات وألعاب'],
  '/catalog': ['Store Catalog | PlayPass', 'المتجر | PlayPass'],
  '/cart': ['Your Cart | PlayPass', 'سلة المشتريات | PlayPass'],
  '/checkout': ['Checkout | PlayPass', 'إتمام الشراء | PlayPass'],
  '/auth': ['Sign In | PlayPass', 'تسجيل الدخول | PlayPass'],
  '/account': ['My Orders | PlayPass', 'طلباتي | PlayPass']
};

/** Updates the document title and scroll position on every navigation. */
export const RouteMeta = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const entry = TITLES[pathname];
    if (entry) document.title = language === 'ar' ? entry[1] : entry[0];
    else if (pathname.startsWith('/admin')) document.title = 'Dashboard | PlayPass';
    else document.title = 'PlayPass';
  }, [pathname, language]);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return null;
};
