import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/useI18n';

const NotFound = () => {
  const location = useLocation();
  const { t } = useI18n();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-abyss text-white px-4">
      <div className="text-center glass-card p-8 md:p-12 rounded-2xl max-w-md w-full">
        <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">{t('notFound.eyebrow')}</p>
        <h1 className="text-4xl font-extrabold mb-4">{t('notFound.title')}</h1>
        <p className="text-brand-mist mb-6">
          {t('notFound.subtitle')}
        </p>
        <Button asChild className="rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold px-6">
          <Link to="/">{t('notFound.cta')}</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
