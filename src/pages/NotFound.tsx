import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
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
        <p className="text-[var(--text-muted)] mb-6">
          {t('notFound.subtitle')}
        </p>
        <Button variant="shiny" tone="cyan" to="/">
          {t('notFound.cta')}
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
