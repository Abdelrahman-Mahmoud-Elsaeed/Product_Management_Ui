import { type FC } from 'react';

export const TopHeader: FC = () => {
  return (
    <div className="bg-black text-text-1 text-sm py-3 px-4 font-poppins">
      <div className="container mx-auto flex justify-between items-center max-w-7xl">
        <div className="flex-1 text-center">
          <p className='font-light'>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
            <a href="#" className="font-bold underline ml-2 hover:text-secondary-light">
              ShopNow
            </a>
          </p>
        </div>
        <div className="flex items-center gap-2 cursor-pointer text-text-1">
          <span>English</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
    </div>
  );
};