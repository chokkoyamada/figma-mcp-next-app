import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-white py-10 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#1A202C] uppercase mb-4">
                Lorem Ipsum Neque porro qui dolorem
              </h1>
              <p className="text-lg text-[#1A202C] mb-6 opacity-45">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#486284] text-white font-semibold py-3 px-6 rounded">
                  Booking Now
                </button>
                <button className="text-[#1A202C] font-semibold py-3 px-6">
                  See all cars
                </button>
              </div>
            </div>
          </div>

          {/* Right Content - Car Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="bg-[#F6F7F9] rounded-lg p-4 h-[300px] md:h-[400px] flex items-center justify-center">
              {/* Placeholder for car image */}
              <div className="text-center text-gray-500">
                Car Image Placeholder
              </div>
            </div>
          </div>
        </div>

        {/* Booking Forms */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pick-Up Form */}
          <div className="bg-[#DEE1E4] rounded-lg p-6 shadow">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-[rgba(98,98,98,0.3)] flex items-center justify-center mr-3">
                <div className="w-6 h-6 rounded-full bg-white"></div>
              </div>
              <h3 className="text-xl font-semibold">Pick - Up</h3>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block font-bold text-sm mb-2">Locations</label>
                <div className="flex items-center justify-between border-b border-[#486284] pb-2">
                  <span className="text-sm">Select your city</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">Date</label>
                <div className="flex items-center justify-between border-b border-[#486284] pb-2">
                  <span className="text-sm">Select your date</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">Time</label>
                <div className="flex items-center justify-between border-b border-[#486284] pb-2">
                  <span className="text-sm">Select your time</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Drop-Off Form */}
          <div className="bg-[#DEE1E4] rounded-lg p-6 shadow">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-[#C4C4C4] flex items-center justify-center mr-3">
                <div className="w-6 h-6 rounded-full bg-white"></div>
              </div>
              <h3 className="text-xl font-semibold">Drop - Off</h3>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block font-bold text-sm mb-2">Locations</label>
                <div className="flex items-center justify-between border-b border-[#486284] pb-2">
                  <span className="text-sm">Select your city</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">Date</label>
                <div className="flex items-center justify-between border-b border-[#486284] pb-2">
                  <span className="text-sm">Select your date</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">Time</label>
                <div className="flex items-center justify-between border-b border-[#486284] pb-2">
                  <span className="text-sm">Select your time</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <div className="mt-6 flex justify-end">
          <button className="bg-[#486284] text-white font-semibold py-3 px-6 rounded">
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
