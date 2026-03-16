import { type FC } from 'react';
import { Link } from 'react-router-dom';

export const NotFound: FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-32">
      
      <div className="flex items-center gap-2 text-sm mb-20">
        <Link to="/" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
          Home
        </Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">404 Error</span>
      </div>

      <div className="flex flex-col items-center justify-center text-center py-10">
        <h1 className="text-7xl md:text-8xl lg:text-[110px] font-medium text-primary-dark mb-10 tracking-widest">
          404 Not Found
        </h1>
        
        <p className="text-primary-dark mb-16 text-lg">
          Your visited page not found. You may go home page.
        </p>
        
        <Link 
          to="/" 
          className="bg-secondary-red text-white py-4 px-12 rounded font-medium hover:bg-red-600 transition-colors"
        >
          Back to home page
        </Link>
      </div>

    </div>
  );
};