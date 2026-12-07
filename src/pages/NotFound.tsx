import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-abyss text-white px-4">
      <div className="text-center glass-card p-8 md:p-12 rounded-2xl max-w-md w-full">
        <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">Error 404</p>
        <h1 className="text-4xl font-extrabold mb-4">Page not found</h1>
        <p className="text-brand-mist mb-6">
          The page you requested could not be found. Explore our services or return to the homepage.
        </p>
        <Button asChild className="rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold px-6">
          <Link to="/">Return to home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
