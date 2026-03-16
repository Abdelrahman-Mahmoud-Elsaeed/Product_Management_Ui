import type { FC } from 'react';

import { 
  RocketIcon, 
  ChatBubbleIcon, 
  LockClosedIcon
} from '@radix-ui/react-icons';

const featuresData = [
  { 
    id: 1, 
    icon: <RocketIcon className="w-6 h-6 text-text-1" />, 
    title: "FREE AND FAST DELIVERY", 
    desc: "Free delivery for all orders over $140" 
  },
  { 
    id: 2, 
    icon: <ChatBubbleIcon className="w-6 h-6 text-text-1" />, 
    title: "24/7 CUSTOMER SERVICE", 
    desc: "Friendly 24/7 customer support" 
  },
  { 
    id: 3, 
    icon: <LockClosedIcon className="w-6 h-6 text-text-1" />, 
    title: "MONEY BACK GUARANTEE", 
    desc: "We return money within 30 days" 
  },
];


export const FeaturesSection: FC = () => {
  return (
            <section className="my-24 flex flex-col md:flex-row justify-center items-center gap-12 md:gap-16 lg:gap-24">
          {featuresData.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-bg-input flex items-center justify-center mb-6">
                <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>
              <h4 className="font-semibold text-xl mb-2 text-primary-dark">{feature.title}</h4>
              <p className="text-sm text-text-2">{feature.desc}</p>
            </div>
          ))}
        </section>
  );
};
