import Image from 'next/image';
import React from 'react';

interface StatItem {
  value: string;
  label: string;
}

const HeroSection: React.FC = () => {
  const stats: StatItem[] = [
    { value: '200+', label: 'International Brands' },
    { value: '2,000+', label: 'High-Quality Products' },
    { value: '30,000+', label: 'Happy Customers' },
  ];

  const brands: string[] = [
    '/Group.png',
    '/zara-logo-1 1.png',
    '/gucci-logo-1 1.png',
    '/prada-logo-1 1.png',
    '/Lui.png',
  ];
  
  return (
    <section className="bg-white ">
      <div className="relative max-w-7xl mx-auto pt-16 pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        <div className="flex flex-col lg:flex-row items-center justify-between">
          
          <div className="lg:w-1/2 z-10 p-4 lg:p-0">
            <h1 className="text-2xl sm:text-2xl md:text-6xl font-extrabold text-black leading-none mb-6">
              FIND CLOTHES <br /> THAT MATCHES YOUR STYLE
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-md mb-8">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>
            <button className="bg-black text-white hover:bg-gray-800 font-semibold py-3 px-8 rounded-md transition duration-300">
              Shop Now
            </button>

            <div className="flex space-x-8 mt-12 mb-10 lg:mb-0 text-black ">
              {stats.map((stat) => (
                <div key={stat.value} className="text-center">
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative lg:w-1/2 w-full h-[500px] lg:h-[650px] mt-10 lg:mt-0">
            <Image
              src='/{7EECEC05-A0CE-4251-B4FE-3038FAB7A156}.png'
              alt="Стильная пара в одежде"
              fill
              style={{ objectFit: 'cover' }}
              priority 
              className="z-0"
            />
          </div>
          
        </div>
      </div>
      
      <div className="bg-black w-full py-6 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center filter grayscale opacity-75">
          {brands.map((brandSrc, index) => (
            <div key={index} className="flex-1 min-w-[100px] max-w-[150px] mx-4 my-2 h-8 relative">
              <Image
                src={brandSrc}
                alt={`Brand`}
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;