import type { FC } from "react";
import { SectionHeader } from "../ui/SectionHeader";
import Perfume from "../../assets/15315cd15102562cf220504d288fa568eaa816dd.png";
import PS5 from "../../assets/1c360f790c1817d3afa266b3c9f8c81ff0ed4428.png";
import WomenCollection from "../../assets/455c8d6408463f7e8f57dd3048a2444dbfa0cb90.jpg";
import Speakers from "../../assets/e5659d572977438364a41d7e8c9d1e9a794d43ed.png";



export const NewArrivalsSection: FC = () => {
  return (
    <section className="mb-24">
      <SectionHeader subtitle="Featured" title="New Arrivals" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10 min-h-150">
        <div className="bg-black rounded-sm relative p-8 flex flex-col justify-end min-h-75 lg:min-h-full overflow-hidden group">
          <img
            src={PS5}
            alt="PS5"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] object-contain group-hover:scale-105 transition-transform duration-500"
          />
          <div className="relative z-10 w-full md:w-2/3">
            <h3 className="text-text-1 text-2xl font-semibold mb-3">
              PlayStation 5
            </h3>
            <p className="text-text-1/80 text-sm mb-4">
              Black and White version of the PS5 coming out on sale.
            </p>
            <a
              href="#"
              className="text-text-1 border-b border-text-1 pb-1 font-medium hover:text-secondary-light transition-colors w-max block"
            >
              Shop Now
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-[#0D0D0D] rounded-sm relative p-8 flex flex-col justify-end flex-1 min-h-70 overflow-hidden group">
            <img
              src={WomenCollection}
              alt="Women's Collection"
              className="absolute bottom-0 right-0 h-full object-cover -scale-x-100 group-hover:-scale-x-105 group-hover:scale-y-105 transition-transform duration-500"
            />
            <div className="relative z-10 w-full md:w-1/2">
              <h3 className="text-text-1 text-2xl font-semibold mb-3">
                Women's Collections
              </h3>
              <p className="text-text-1/80 text-sm mb-4">
                Featured woman collections that give you another vibe.
              </p>
              <a
                href="#"
                className="text-text-1 border-b border-text-1 pb-1 font-medium hover:text-secondary-light transition-colors w-max block"
              >
                Shop Now
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 flex-1">
            <div className="bg-[#212121] rounded-sm relative p-6 flex flex-col justify-end flex-1 min-h-70 overflow-hidden group flex-center items-center sm:items-start">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-37.5 h-37.5 bg-[#D9D9D9] blur-[60px] opacity-30 rounded-full z-0"></div>
              <img
                src={Speakers}
                alt="Speakers"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/5 object-contain group-hover:scale-110 transition-transform duration-500 z-10"
              />
              <div className="relative z-20 w-full text-center sm:text-left mt-auto">
                <h3 className="text-text-1 text-xl font-semibold mb-2">
                  Speakers
                </h3>
                <p className="text-text-1/80 text-sm mb-3">
                  Amazon wireless speakers.
                </p>
                <a
                  href="#"
                  className="text-text-1 border-b border-text-1 pb-1 font-medium hover:text-secondary-light transition-colors inline-block"
                >
                  Shop Now
                </a>
              </div>
            </div>

            <div className="bg-[#212121] rounded-sm relative p-6 flex flex-col justify-end flex-1 min-h-70 overflow-hidden group flex-center items-center sm:items-start">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-37.5 h-37.5 bg-[#D9D9D9] blur-[60px] opacity-30 rounded-full z-0"></div>
              <img
                src={Perfume}
                alt="Perfume"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/5 object-contain group-hover:scale-110 transition-transform duration-500 z-10"
              />
              <div className="relative z-20 w-full text-center sm:text-left mt-auto">
                <h3 className="text-text-1 text-xl font-semibold mb-2">
                  Perfume
                </h3>
                <p className="text-text-1/80 text-sm mb-3">
                  GUCCI INTENSE OUD EDP.
                </p>
                <a
                  href="#"
                  className="text-text-1 border-b border-text-1  pb-1 font-medium hover:text-secondary-light transition-colors inline-block"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
