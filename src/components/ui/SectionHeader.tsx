import React from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  hasTimer?: boolean;
  hasNavigation?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  isPrevDisabled?: boolean;
  isNextDisabled?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  subtitle, 
  title, 
  hasTimer, 
  hasNavigation,
  onPrev,
  onNext,
  isPrevDisabled,
  isNextDisabled
}) => {
  return (
    <div className="flex flex-col gap-4">
      {/* Subtitle / Pill */}
      <div className="flex items-center gap-3">
        <div className="w-5 h-8 md:h-10 bg-secondary-red rounded-sm"></div>
        <span className="text-secondary-red font-bold text-sm md:text-base">{subtitle}</span>
      </div>

      {/* Main Title Area (Responsive Wrapper) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-0">
        
        {/* Left Side: Title & Timer */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-primary-dark">
            {title}
          </h2>
          
          {/* Timer: Shown on all screens now, but scales down */}
          {hasTimer && (
            <div className="flex items-end gap-2 sm:gap-4 text-primary-dark">
              <div className="flex flex-col items-center"><span className="text-[10px] sm:text-xs font-medium">Days</span><span className="text-xl sm:text-3xl font-bold">03</span></div>
              <span className="text-secondary-red text-lg sm:text-2xl font-bold mb-0 sm:mb-1">:</span>
              <div className="flex flex-col items-center"><span className="text-[10px] sm:text-xs font-medium">Hours</span><span className="text-xl sm:text-3xl font-bold">23</span></div>
              <span className="text-secondary-red text-lg sm:text-2xl font-bold mb-0 sm:mb-1">:</span>
              <div className="flex flex-col items-center"><span className="text-[10px] sm:text-xs font-medium">Minutes</span><span className="text-xl sm:text-3xl font-bold">19</span></div>
              <span className="text-secondary-red text-lg sm:text-2xl font-bold mb-0 sm:mb-1">:</span>
              <div className="flex flex-col items-center"><span className="text-[10px] sm:text-xs font-medium">Seconds</span><span className="text-xl sm:text-3xl font-bold">56</span></div>
            </div>
          )}
        </div>

        {/* Right Side: Navigation Arrows */}
        {hasNavigation && (
          <div className="flex gap-2 self-end md:self-auto">
            <button 
              onClick={onPrev}
              disabled={isPrevDisabled}
              className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
                isPrevDisabled 
                  ? 'bg-bg-input/50 opacity-50 cursor-not-allowed text-text-2' 
                  : 'bg-bg-input hover:bg-line cursor-pointer text-primary-dark'
              }`}
            >
              <ArrowLeftIcon className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <button 
              onClick={onNext}
              disabled={isNextDisabled}
              className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
                isNextDisabled 
                  ? 'bg-bg-input/50 opacity-50 cursor-not-allowed text-text-2' 
                  : 'bg-bg-input hover:bg-line cursor-pointer text-primary-dark'
              }`}
            >
              <ArrowRightIcon className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};