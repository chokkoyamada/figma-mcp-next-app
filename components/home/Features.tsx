import React from 'react';

const Features = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-medium text-[#486284] mb-4">Lorem ipsum dolor sit</h2>
          <p className="text-lg text-[#1A202C] max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore e
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-6 rounded-lg">
            <div className="bg-[#C4C4C4] w-16 h-16 rounded-lg flex items-center justify-center mb-6 mx-auto md:mx-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-center md:text-left">Customer Support</h3>
            <p className="text-[#1A202C] text-base leading-relaxed text-center md:text-left">
              Aliquam erat volutpat. Integer malesuada turpis id fringilla suscipit. Maecenas ultrices.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-6 rounded-lg">
            <div className="bg-[#C4C4C4] w-16 h-16 rounded-lg flex items-center justify-center mb-6 mx-auto md:mx-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-center md:text-left">Best Price Guarantted</h3>
            <p className="text-[#1A202C] text-base leading-relaxed text-center md:text-left">
              Aliquam erat volutpat. Integer malesuada turpis id fringilla suscipit. Maecenas ultrices.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-6 rounded-lg">
            <div className="bg-[#C4C4C4] w-16 h-16 rounded-lg flex items-center justify-center mb-6 mx-auto md:mx-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-center md:text-left">Many Location</h3>
            <p className="text-[#1A202C] text-base leading-relaxed text-center md:text-left">
              Aliquam erat volutpat. Integer malesuada turpis id fringilla suscipit. Maecenas ultrices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
