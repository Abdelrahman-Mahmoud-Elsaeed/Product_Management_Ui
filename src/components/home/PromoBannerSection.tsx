import type { FC } from "react";
import promo from "../../assets/3cc943ca7e210f637fc0504b7d93cd207df744c2.png"


export const PromoBannerSection: FC = () => {
  return (
    <section className="mb-20 bg-black rounded-sm flex flex-col md:flex-row items-center p-8 md:p-12 lg:p-16 relative overflow-hidden">
      <div className="w-full md:w-1/2 flex flex-col items-start gap-6 lg:gap-8 z-10">
        <span className="text-[#00FF66] font-semibold text-sm md:text-base">
          Categories
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-text-1 leading-tight md:max-w-md">
          Enhance Your Music Experience
        </h2>

        <div className="flex gap-4 lg:gap-6 mt-2">
          <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 rounded-full bg-text-1 flex flex-col items-center justify-center text-primary-dark">
            <span className="font-bold text-sm lg:text-base leading-none">
              23
            </span>
            <span className="text-[10px] lg:text-xs">Hours</span>
          </div>
          <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 rounded-full bg-text-1 flex flex-col items-center justify-center text-primary-dark">
            <span className="font-bold text-sm lg:text-base leading-none">
              05
            </span>
            <span className="text-[10px] lg:text-xs">Days</span>
          </div>
          <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 rounded-full bg-text-1 flex flex-col items-center justify-center text-primary-dark">
            <span className="font-bold text-sm lg:text-base leading-none">
              59
            </span>
            <span className="text-[10px] lg:text-xs">Minutes</span>
          </div>
          <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 rounded-full bg-text-1 flex flex-col items-center justify-center text-primary-dark">
            <span className="font-bold text-sm lg:text-base leading-none">
              35
            </span>
            <span className="text-[10px] lg:text-xs">Seconds</span>
          </div>
        </div>

        <button className="bg-[#00FF66] hover:bg-[#00e65c] text-text-1 px-10 py-4 rounded-sm font-medium transition-colors mt-4">
          Buy Now!
        </button>
      </div>

      <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 z-10 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-62.5 h-62.5 md:w-100 md:h-100 bg-[#D9D9D9] blur-[100px] opacity-30 rounded-full z-0"></div>

        <img
          src={promo}
          alt="Promo Speaker"
          className="relative z-10 w-full max-w-75 md:max-w-full object-contain drop-shadow-2xl"
        />
      </div>
    </section>
  );
};
