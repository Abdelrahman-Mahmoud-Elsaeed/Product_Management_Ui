import { type FC } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

export const Contact: FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm mb-12">
        <Link to="/" className="text-primary-dark/50 hover:text-primary-dark transition-colors">
          Home
        </Link>
        <span className="text-primary-dark/50">/</span>
        <span className="text-primary-dark font-medium">Contact</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar */}
        <div className="w-full lg:w-1/3 bg-white shadow-sm border border-gray-100 rounded py-10 px-8">
          {/* Call To Us */}
          <div className="flex flex-col gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-secondary-red rounded-full flex items-center justify-center text-white">
                <Phone size={20} />
              </div>
              <h3 className="text-primary-dark font-medium text-lg">Call To Us</h3>
            </div>
            <p className="text-sm text-primary-dark">We are available 24/7, 7 days a week.</p>
            <p className="text-sm text-primary-dark">Phone: +8801611112222</p>
          </div>

          <hr className="border-gray-300 mb-8" />

          {/* Write To Us */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-secondary-red rounded-full flex items-center justify-center text-white">
                <Mail size={20} />
              </div>
              <h3 className="text-primary-dark font-medium text-lg">Write To US</h3>
            </div>
            <p className="text-sm text-primary-dark">Fill out our form and we will contact you within 24 hours.</p>
            <p className="text-sm text-primary-dark">Emails: customer@exclusive.com</p>
            <p className="text-sm text-primary-dark">Emails: support@exclusive.com</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="w-full lg:w-2/3 bg-white shadow-sm border border-gray-100 rounded py-10 px-8">
          <form className="flex flex-col gap-6 h-full" onSubmit={(e) => e.preventDefault()}>
            {/* Top Row Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input 
                type="text" 
                placeholder="Your Name *" 
                required
                className="bg-secondary-light rounded px-4 py-3 outline-none text-primary-dark placeholder:text-primary-dark/50"
              />
              <input 
                type="email" 
                placeholder="Your Email *" 
                required
                className="bg-secondary-light rounded px-4 py-3 outline-none text-primary-dark placeholder:text-primary-dark/50"
              />
              <input 
                type="tel" 
                placeholder="Your Phone *" 
                required
                className="bg-secondary-light-light rounded px-4 py-3 outline-none text-primary-dark placeholder:text-primary-dark/50"
              />
            </div>

            {/* Message Textarea */}
            <textarea 
              placeholder="Your Message" 
              className="bg-secondary-light rounded px-4 py-4 outline-none text-primary-dark placeholder:text-primary-dark/50 grow min-h-50 resize-none"
            ></textarea>

            {/* Submit Button */}
            <div className="flex justify-end mt-4">
              <button 
                type="submit" 
                className="bg-secondary-red text-white font-medium py-3 px-10 rounded hover:bg-red-600 transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};