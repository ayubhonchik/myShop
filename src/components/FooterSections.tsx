import React from 'react';

interface Review {
    name: string;
    reviewText: string;
    rating: number;
}

interface FooterLink {
    label: string;
    href: string;
}

const reviews: Review[] = [
    {
        name: 'Sarah M.',
        reviewText: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
        rating: 5,
    },
    {
        name: 'Alex K.',
        reviewText: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
        rating: 5,
    },
    {
        name: 'James L.',
        reviewText: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
        rating: 5,
    },
];


const footerLinks: { title: string; links: FooterLink[] }[] = [
    {
        title: 'COMPANY',
        links: [
            { label: 'About', href: '#' },
            { label: 'Features', href: '#' },
            { label: 'Works', href: '#' },
            { label: 'Career', href: '#' },
        ],
    },
    {
        title: 'HELP',
        links: [
            { label: 'Customer Support', href: '#' },
            { label: 'Delivery Details', href: '#' },
            { label: 'Terms & Conditions', href: '#' },
            { label: 'Privacy Policy', href: '#' },
        ],
    },
    {
        title: 'FAQ',
        links: [
            { label: 'Account', href: '#' },
            { label: 'Manage Deliveries', href: '#' },
            { label: 'Orders', href: '#' },
            { label: 'Payments', href: '#' },
        ],
    },
    {
        title: 'RESOURCES',
        links: [
            { label: 'Free eBooks', href: '#' },
            { label: 'Development Tutorial', href: '#' },
            { label: 'How to - Blog', href: '#' },
            { label: 'Youtube Playlist', href: '#' },
        ],
    },
];


const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
        <div className="flex space-x-0.5 text-yellow-500 mb-2">
            {[...Array(5)].map((_, i) => (
                <svg
                    key={i}
                    className={`w-4 h-4 fill-current ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    viewBox="0 0 24 24"
                >
                    <path d="M12 .587l3.668 7.568 8.332 1.209-6.001 5.867 1.416 8.307L12 18.896l-7.415 3.842 1.416-8.307-6.001-5.867 8.332-1.209z" />
                </svg>
            ))}
        </div>
    );
};


const FooterSections: React.FC = () => {


    return (
        <>
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-4xl font-extrabold text-black tracking-tight">
                            OUR HAPPY CUSTOMERS
                        </h2>
                    </div>

                    <div className="flex overflow-x-auto space-x-6 pb-4">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className=" w-80 p-6 border rounded-xl bg-white dark:bg-gray-800 shadow-sm"
                            >
                                <StarRating rating={review.rating} />
                                <div className="flex items-center mb-3">
                                    <span className="text-lg font-bold text-black dark:text-white mr-2">
                                        {review.name}
                                    </span>
                                    <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 text-sm italic">
                                    {review.reviewText}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-gray-800 text-white p-6 rounded-lg">

                        <h3 className="text-4xl font-extrabold mb-6 md:mb-0 tracking-tight">
                            STAY UPTO DATE ABOUT <br className="hidden md:block" /> OUR LATEST OFFERS
                        </h3>

                        <div className="w-full md:w-auto flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full md:w-80 px-4 py-3 rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                            />
                            <button className="w-full md:w-80 bg-white text-black font-semibold py-3 rounded-full hover:bg-gray-200 transition">
                                Subscribe to Newsletter
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-gray-100 dark:bg-gray-900 pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-10 border-b pb-10 border-gray-300 dark:border-gray-700">

                        <div className="col-span-2 md:col-span-2">
                            <h4 className="text-2xl font-bold text-black dark:text-white mb-4">SHOP.CO</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300 mb-6 max-w-xs">
                                We have clothes that suits your style and which youre proud to wear. From women to men.
                            </p>
                            <div className="flex space-x-4">
                                <a href="#" className="text-black dark:text-white hover:text-gray-600 transition">
                                </a>
                                <a href="#" className="text-black dark:text-white hover:text-gray-600 transition">
                                </a>
                                <a href="#" className="text-black dark:text-white hover:text-gray-600 transition">
                                </a>
                                <a href="#" className="text-black dark:text-white hover:text-gray-600 transition">
                                </a>
                            </div>
                        </div>

                        {footerLinks.map((section) => (
                            <div key={section.title} className="col-span-1">
                                <h4 className="text-lg font-bold text-black dark:text-white mb-4">{section.title}</h4>
                                <ul className="space-y-3">
                                    {section.links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center pt-6">
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 md:mb-0">
                            Shop.co © 2000-2023, All Rights Reserved
                        </p>
                        <div className="flex space-x-2">
                            <span className="text-3xl"></span>
                            <span className="text-3xl"></span>
                            <span className="text-3xl"></span>
                            <span className="text-3xl"></span>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default FooterSections;