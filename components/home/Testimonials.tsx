import React from 'react';

// テスティモニアルカードコンポーネント
const TestimonialCard = ({ name, location, rating, text }: { name: string; location: string; rating: number; text: string }) => {
  return (
    <div className="bg-[#D3DCE7] rounded-lg p-6 shadow-lg relative">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
        <div>
          <h4 className="font-medium text-lg text-[#486284]">{name}</h4>
          <p className="text-sm text-[#486284]">{location}</p>
        </div>
        <div className="ml-auto flex items-center">
          <span className="font-medium text-[#486284] mr-2">{rating}</span>
          <div className="w-4 h-4 bg-[#DDE0E4] rounded-full"></div>
        </div>
      </div>
      <p className="text-[#486284] leading-relaxed">
        {text}
      </p>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Viezh Robert',
      location: 'Warsaw, Poland',
      rating: 4.5,
      text: '"Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best".'
    },
    {
      id: 2,
      name: 'Viezh Robert',
      location: 'Warsaw, Poland',
      rating: 4.5,
      text: '"Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best".'
    },
    {
      id: 3,
      name: 'Viezh Robert',
      location: 'Warsaw, Poland',
      rating: 4.5,
      text: '"Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best".'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-[#486284] mb-4">
            Trusted by Thousands of<br />Happy Customer
          </h2>
          <p className="text-lg text-[#1A202C] max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              location={testimonial.location}
              rating={testimonial.rating}
              text={testimonial.text}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-[#486284] rounded-full"></div>
            <div className="w-3 h-3 bg-[#DDE0E4] rounded-full"></div>
            <div className="w-3 h-3 bg-[#DDE0E4] rounded-full"></div>
          </div>
          <div className="ml-auto flex space-x-4">
            <button className="w-10 h-10 rounded-full border border-[#1A202C] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full border border-[#486284] flex items-center justify-center bg-white text-[#486284]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
