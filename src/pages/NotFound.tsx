import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useMarket } from '@/hooks/use-market';

const NotFound = () => {
  const location = useLocation();
  const { marketPath } = useMarket();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark text-white px-4">
      <div className="text-center glass-card p-8 md:p-12 rounded-xl max-w-md w-full">
        <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">Error 404</p>
        <h1 className="text-4xl font-extrabold mb-4">Page Not Found</h1>
        <p className="text-gray-300 mb-6">
          The page you requested could not be found. Explore our services or return to the homepage.
        </p>
        <Button asChild className="bg-blue-700 hover:bg-blue-600 text-white">
          <Link to={marketPath}>Return to Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
