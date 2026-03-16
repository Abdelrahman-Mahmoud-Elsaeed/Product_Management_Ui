import { type FC } from "react";
import { Link } from "react-router-dom";
import {
  Twitter,
  Instagram,
  Linkedin,
  Truck,
  Headphones,
  ShieldCheck,
  Store,
  DollarSign,
  ShoppingBasket,
  Banknote,
} from "lucide-react";
import man1 from "../assets/ede48f2b5df8103b281240ce5bafe5dd7d215ab8.png";
import man2 from "../assets/088149fd5afc043392ee3cbb529f429b3e2098d3.png";
import woman from "../assets/8438eab9a2fe88af0272adecd83422d0cb7e20d7.png";
import paner from "../assets/fcc89aaa7b85f8c1dcce81e71e2eb178be13bd4d.jpg";

export const About: FC = () => {
  const stats = [
    {
      id: 1,
      icon: <Store className="w-8 h-8" />,
      value: "10.5k",
      label: "Sellers active our site",
      isActive: false,
    },
    {
      id: 2,
      icon: <DollarSign className="w-8 h-8" />,
      value: "33k",
      label: "Monthly Product Sale",
      isActive: false,
    },
    {
      id: 3,
      icon: <ShoppingBasket className="w-8 h-8" />,
      value: "45.5k",
      label: "Customer active in our site",
      isActive: false,
    },
    {
      id: 4,
      icon: <Banknote className="w-8 h-8" />,
      value: "25k",
      label: "Annual gross sale in our site",
      isActive: false,
    },
  ];

  const team = [
    {
      id: 1,
      name: "Tom Cruise",
      role: "Founder & Chairman",
      image: man1,
      socials: { twitter: "#", instagram: "#", linkedin: "#" },
    },
    {
      id: 2,
      name: "Emma Watson",
      role: "Managing Director",
      image: woman,
      socials: { twitter: "#", instagram: "#", linkedin: "#" },
    },
    {
      id: 3,
      name: "Will Smith",
      role: "Product Designer",
      image: man2,
      socials: { twitter: "#", instagram: "#", linkedin: "#" },
    },
  ];

  const features = [
    {
      id: 1,
      icon: <Truck className="w-6 h-6 text-white" />,
      title: "FREE AND FAST DELIVERY",
      subtitle: "Free delivery for all orders over $140",
    },
    {
      id: 2,
      icon: <Headphones className="w-6 h-6 text-white" />,
      title: "24/7 CUSTOMER SERVICE",
      subtitle: "Friendly 24/7 customer support",
    },
    {
      id: 3,
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      title: "MONEY BACK GUARANTEE",
      subtitle: "We return money within 30 days",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20 overflow-hidden">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm mb-12">
        <Link
          to="/"
          className="text-primary-dark/50 hover:text-primary-dark transition-colors"
        >
          Home
        </Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">About</span>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 mb-32">
        <div className="w-full lg:w-1/2">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary-dark mb-10 tracking-wide">
            Our Story
          </h1>
          <p className="text-primary-dark mb-6 leading-relaxed">
            Launched in 2015, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sellers and 300 brands and serves 3 millions customers
            across the region.
          </p>
          <p className="text-primary-dark leading-relaxed">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assortment in categories
            ranging from consumer.
          </p>
        </div>
        <div className="w-full lg:w-1/2">
          <img
            src={paner}
            alt="Women shopping"
            className="w-full h-auto object-cover rounded"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`border border-black/30 rounded flex flex-col items-center justify-center py-8 px-4 group cursor-pointer transition-colors ${
              stat.isActive
                ? "bg-secondary-red text-white border-transparent shadow-lg"
                : "bg-transparent text-primary-dark hover:bg-secondary-red hover:text-white hover:border-transparent"
            }`}
          >
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors ${
                stat.isActive
                  ? "bg-white/30 text-white"
                  : "bg-black/30 text-black group-hover:bg-white/30 group-hover:text-white"
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                  stat.isActive
                    ? "bg-white text-secondary-red"
                    : "bg-black text-white group-hover:bg-white group-hover:text-secondary-red"
                }`}
              >
                {stat.icon}
              </div>
            </div>
            <h3
              className={`text-3xl font-bold mb-2 ${
                stat.isActive
                  ? " text-white"
                  : " text-black group-hover:text-white"
              }`}
            >
              {stat.value}
            </h3>
            <p className="text-sm text-center">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {team.map((member) => (
            <div key={member.id} className="flex flex-col">
              <div className="bg-bg-input rounded-sm pt-8 px-8 mb-6 h-107.5 flex items-end justify-center overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-3xl font-medium text-primary-dark mb-2 tracking-wide">
                {member.name}
              </h3>
              <p className="text-primary-dark mb-4">{member.role}</p>
              <div className="flex items-center gap-4 text-primary-dark">
                <a
                  href={member.socials.twitter}
                  className="hover:text-secondary-red transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href={member.socials.instagram}
                  className="hover:text-secondary-red transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={member.socials.linkedin}
                  className="hover:text-secondary-red transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-3">
          <button className="w-4 h-4 rounded-full bg-black/30 hover:bg-secondary-red transition-colors"></button>
          <button className="w-4 h-4 rounded-full bg-black/30 hover:bg-secondary-red transition-colors"></button>
          <button className="w-4 h-4 rounded-full border border-gray-500 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full  bg-secondary-red"></div>
          </button>
          <button className="w-4 h-4 rounded-full bg-black/30 hover:bg-secondary-red transition-colors"></button>
          <button className="w-4 h-4 rounded-full bg-black/30 hover:bg-secondary-red transition-colors"></button>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-20 h-20 bg-black/30 rounded-full flex items-center justify-center mb-6">
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center">
                {feature.icon}
              </div>
            </div>
            <h3 className="text-xl font-bold text-primary-dark mb-2 tracking-wide">
              {feature.title}
            </h3>
            <p className="text-sm text-primary-dark">{feature.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
