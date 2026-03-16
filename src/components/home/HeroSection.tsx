import { useEffect, useState, type FC } from "react";
import apple from "../../assets/1200px-Apple_gray_logo 1.png";
import phone from "../../assets/hero_endframe__cvklg0xk3w6e_large 2.png";

const heroBanners = [
  {
    id: 1,
    brandIcon: apple,
    brandName: "iPhone 14 Series",
    title: "Up to 10% \n off Voucher",
    link: "/shop/iphone",
    image: phone,
  },
  {
    id: 2,
    brandIcon: apple,
    brandName: "MacBook Pro",
    title: "Supercharged \n for pros.",
    link: "/shop/macbook",
    image: phone,
  },
  {
    id: 3,
    brandIcon: apple,
    brandName: "AirPods Max",
    title: "High-fidelity \n audio.",
    link: "/shop/airpods",
    image: phone,
  },
];

export const HeroSection: FC = () => {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex mt-10 mb-24">
      <aside className="w-1/4 border-r border-line pr-6 mr-10 hidden lg:block">
        <ul className="flex flex-col gap-4 text-primary-dark text-base font-medium">
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary-red">
            Woman's Fashion <span className="text-xl">›</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary-red">
            Men's Fashion <span className="text-xl">›</span>
          </li>
          <li className="cursor-pointer hover:text-secondary-red">Electronics</li>
          <li className="cursor-pointer hover:text-secondary-red">Home & Lifestyle</li>
          <li className="cursor-pointer hover:text-secondary-red">Medicine</li>
          <li className="cursor-pointer hover:text-secondary-red">Sports & Outdoor</li>
          <li className="cursor-pointer hover:text-secondary-red">Baby's & Toys</li>
          <li className="cursor-pointer hover:text-secondary-red">Groceries & Pets</li>
          <li className="cursor-pointer hover:text-secondary-red">Health & Beauty</li>
        </ul>
      </aside>
      <div className="w-full lg:w-3/4 bg-black text-text-1 rounded-sm relative overflow-hidden flex">
        <div 
          className="flex w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentBannerIndex * 100}%)` }}
        >
          {heroBanners.map((banner) => (
            <div 
              key={banner.id} 
              className="w-full shrink-0 flex flex-col md:flex-row items-center justify-between p-8 md:p-12 lg:p-16"
            >
              <div className="flex flex-col gap-4 md:gap-6 z-10 w-full md:w-auto mt-4 md:mt-0 text-center md:text-left items-center md:items-start">
                <div className="flex items-center gap-4">
                  <img
                    className="w-6 h-6 md:w-10 md:h-10 object-contain"
                    src={banner.brandIcon}
                    alt="Brand"
                  />
                  <span className="text-sm md:text-base">
                    {banner.brandName}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-text-1 leading-tight max-w-md whitespace-pre-line">
                  {banner.title}
                </h1>

                <a
                  href={banner.link}
                  className="flex items-center gap-2 border-b border-text-1 w-max pb-1 hover:text-secondary-light transition-colors mt-2 md:mt-4"
                >
                  Shop Now <span>→</span>
                </a>
              </div>

              <div className="z-10 flex-1 flex justify-center md:justify-end mt-8 md:mt-0 w-full pb-8 md:pb-0">
                <img
                  className="h-48 sm:h-56 md:h-64 lg:h-80 object-contain drop-shadow-2xl"
                  src={banner.image}
                  alt="Promo Product"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroBanners.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentBannerIndex(index)}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full cursor-pointer transition-all duration-300 ${
                currentBannerIndex === index
                  ? "bg-secondary-red border-2 border-text-1 scale-110"
                  : "bg-line/50 hover:bg-line"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};