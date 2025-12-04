import Image from 'next/image';
import React from 'react';

interface StyleItem {
  name: string;
  imageUrl: string;
  alt: string;
}

const DressStyleSection: React.FC = () => {
  const styles: StyleItem[] = [
    { name: 'Casual', imageUrl: '/Frame 61.png', alt: 'Повседневный стиль' },
    { name: 'Formal', imageUrl: '/Frame 62.png', alt: 'Формальный стиль' },
    { name: 'Party', imageUrl: '/Frame 64.png', alt: 'Вечерний стиль' },
    { name: 'Gym', imageUrl: '/Frame 63.png', alt: 'Спортивный стиль' },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white ">
      <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-gray-200">

        <h2 className="text-3xl font-bold text-center text-black mb-8 tracking-wider">
          BROWSE BY DRESS STYLE
        </h2>
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px]"> 
          
          <div className="relative overflow-hidden rounded-xl shadow-md cursor-pointer transition hover:scale-[1.01] hover:shadow-lg bg-gray-200 row-span-1">
            <Image
              src={styles[0].imageUrl}
              alt={styles[0].alt}
              fill
              style={{ objectFit: 'cover' }}
              className="opacity-95"
              sizes="(max-width: 768px) 50vw, 400px"
            />
            <div className="absolute top-0 left-0 p-4">
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl shadow-md cursor-pointer transition hover:scale-[1.01] hover:shadow-lg bg-gray-200 row-span-1">
            <Image
              src={styles[1].imageUrl}
              alt={styles[1].alt}
              fill
              style={{ objectFit: 'cover' }}
              className="opacity-95"
              sizes="(max-width: 768px) 50vw, 400px"
            />
            <div className="absolute top-0 left-0 p-4">
              <p className="text-xl font-bold text-black bg-white/70 dark:bg-black/70 px-3 py-1 rounded-md">
                {styles[1].name}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl shadow-md cursor-pointer transition hover:scale-[1.01] hover:shadow-lg bg-gray-200 row-span-1">
            <Image
              src={styles[2].imageUrl}
              alt={styles[2].alt}
              fill
              style={{ objectFit: 'cover' }}
              className="opacity-95"
              sizes="(max-width: 768px) 50vw, 400px"
            />
            <div className="absolute top-0 left-0 p-4">
              <p className="text-xl font-bold text-black bg-white/70 dark:bg-black/70 px-3 py-1 rounded-md">
                {styles[2].name}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl shadow-md cursor-pointer transition hover:scale-[1.01] hover:shadow-lg bg-gray-200 row-span-1">
            <Image
              src={styles[3].imageUrl}
              alt={styles[3].alt}
              fill
              style={{ objectFit: 'cover' }}
              className="opacity-95"
              sizes="(max-width: 768px) 50vw, 400px"
            />
            <div className="absolute top-0 left-0 p-4">
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DressStyleSection;