import React from 'react';

// カードコンポーネント
const CarCard = () => {
  return (
    <div className="bg-[#DEE5ED] rounded-lg overflow-hidden">
      {/* Car Image */}
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">Car Image</span>
      </div>

      {/* Car Details */}
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold">All New Rush</h3>
          <button className="p-1 rounded-full border border-[#1A202C]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        <p className="text-xl font-bold mb-4">$72.00/ day</p>

        <button className="w-full bg-[#486284] text-white py-3 rounded font-semibold">
          Rent Now
        </button>
      </div>
    </div>
  );
};

const CarCatalogue = () => {
  return (
    <section className="py-16 bg-[#FAFBFD]">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-4xl font-medium text-[#486284] text-center">Lorem ipsum dolor sit amet</h2>
          <p className="text-lg text-[#1A202C] text-center mt-4 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center mb-12 border-b border-gray-300">
          <div className="relative px-4 py-2 mb-2">
            <button className="text-xl font-semibold text-[#1A202C] relative z-10">Popular</button>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#486284]"></div>
          </div>
          <div className="px-4 py-2 mb-2">
            <button className="text-xl font-medium text-[#1A202C] opacity-60">Large Car</button>
          </div>
          <div className="px-4 py-2 mb-2">
            <button className="text-xl font-medium text-[#1A202C] opacity-60">Small Car</button>
          </div>
          <div className="px-4 py-2 mb-2">
            <button className="text-xl font-medium text-[#1A202C] opacity-60">Exclusive Car</button>
          </div>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
        </div>

        {/* Show More */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center sm:justify-between items-center">
          <p className="text-sm text-[#1A202C] font-medium mb-4 sm:mb-0">120 Car</p>
          <button className="bg-[#486284] text-white font-semibold py-3 px-6 rounded">
            Show more car
          </button>
        </div>
      </div>
    </section>
  );
};

export default CarCatalogue;
