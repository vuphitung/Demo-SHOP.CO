import React, { useState } from 'react';
import { Minus, Plus, ChevronDown } from 'lucide-react';

export default function ProductDetailPage() {
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedSize, setSelectedSize] = useState('Large');
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const colors = [
        { name: 'Olive', hex: '#4A5D3F' },
        { name: 'Dark Green', hex: '#2D4A3E' },
        { name: 'Navy', hex: '#1F2937' }
    ];

    const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

    const images = [
        '/img1.jpeg',
        '/img2.jpeg',
        '/img3.jpeg'
    ];

    const reviews = [
        {
            name: 'Samantha D.',
            rating: 4.5,
            date: 'August 14, 2023',
            text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt."
        },
        {
            name: 'Alex M.',
            rating: 4,
            date: 'August 15, 2023',
            text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."
        },
        {
            name: 'Ethan R.',
            rating: 3.5,
            date: 'August 16, 2023',
            text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt."
        },
        {
            name: 'Olivia P.',
            rating: 4,
            date: 'August 17, 2023',
            text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out."
        },
        {
            name: 'Liam K.',
            rating: 4,
            date: 'August 18, 2023',
            text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion."
        },
        {
            name: 'Ava H.',
            rating: 4.5,
            date: 'August 19, 2023',
            text: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter."
        }
    ];

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        return (
            <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">
                        {i < fullStars ? '★' : i === fullStars && hasHalfStar ? '★' : '☆'}
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Breadcrumb */}
            <div className="bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <a href="#" className="hover:text-black">Home</a>
                        <span>›</span>
                        <a href="#" className="hover:text-black">Shop</a>
                        <span>›</span>
                        <a href="#" className="hover:text-black">Men</a>
                        <span>›</span>
                        <span className="text-black">T-shirts</span>
                    </div>
                </div>
            </div>

            {/* Product Section */}
            <section className="bg-white py-8 lg:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* Left - Images */}
                        <div className="flex flex-col-reverse lg:flex-row gap-4">
                            {/* Thumbnails */}
                            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`shrink-0 w-20 h-20 lg:w-24 lg:h-24 rounded-lg border-2 overflow-hidden ${selectedImage === idx ? 'border-black' : 'border-gray-100'
                                            }`}
                                    >
                                        <img src={img} alt={`Product ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>

                            {/* Main Image */}
                            <div className="flex-1 bg-gray-100 rounded-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-[500px]">
                                <img
                                    src={images[selectedImage]}
                                    alt="Product"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right - Product Info */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="font-['Integral_CF'] text-3xl lg:text-4xl font-black mb-3">
                                    ONE LIFE GRAPHIC T-SHIRT
                                </h1>

                                {/* Rating */}
                                <div className="flex items-center gap-2 mb-4">
                                    {renderStars(4.5)}
                                    <span className="text-sm text-gray-600">4.5/5</span>
                                </div>

                                {/* Price */}
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-3xl font-bold">$260</span>
                                    <span className="text-2xl text-gray-400 line-through">$300</span>
                                    <span className="bg-red-100 text-red-600 text-sm font-medium px-3 py-1 rounded-full">-40%</span>
                                </div>

                                <p className="text-gray-600 text-sm leading-relaxed">
                                    This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.
                                </p>
                            </div>

                            <hr className="border-gray-200" />

                            {/* Select Colors */}
                            <div>
                                <h3 className="text-gray-600 text-sm mb-3">Select Colors</h3>
                                <div className="flex gap-3">
                                    {colors.map((color, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedColor(idx)}
                                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${selectedColor === idx ? 'border-black' : 'border-gray-200'
                                                }`}
                                            style={{ backgroundColor: color.hex }}
                                        >
                                            {selectedColor === idx && (
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                                    <path d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <hr className="border-gray-200" />

                            {/* Choose Size */}
                            <div>
                                <h3 className="text-gray-600 text-sm mb-3">Choose Size</h3>
                                <div className="flex flex-wrap gap-3">
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${selectedSize === size
                                                    ? 'bg-black text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <hr className="border-gray-200" />

                            {/* Quantity & Add to Cart */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                {/* Quantity */}
                                <div className="flex items-center bg-gray-100 rounded-full px-5 py-3 w-full sm:w-auto">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="hover:opacity-70"
                                    >
                                        <Minus size={20} />
                                    </button>
                                    <span className="mx-6 font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="hover:opacity-70"
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>

                                {/* Add to Cart Button */}
                                <button className="flex-1 bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-colors">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs Section */}
            <section className="bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    {/* Tab Headers */}
                    <div className="flex  overflow-x-auto">
                        <button className="px-6 py-4 text-sm font-medium border-b-2 border-transparent hover:border-gray-300 whitespace-nowrap">
                            Product Details
                        </button>
                        <button className="px-6 py-4 text-sm font-medium border-b-2 border-black whitespace-nowrap">
                            Rating & Reviews
                        </button>
                        <button className="px-6 py-4 text-sm font-medium border-b-2 border-transparent hover:border-gray-300 whitespace-nowrap">
                            FAQs
                        </button>
                    </div>

                    {/* Reviews Section */}
                    <div className="py-8">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                            <h2 className="text-xl font-bold">
                                All Reviews <span className="text-gray-500 font-normal">(451)</span>
                            </h2>

                            <div className="flex items-center gap-3">
                                {/* Filter Icon */}
                                <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="4" y1="6" x2="20" y2="6" />
                                        <line x1="4" y1="12" x2="20" y2="12" />
                                        <line x1="4" y1="18" x2="20" y2="18" />
                                    </svg>
                                </button>

                                {/* Sort Dropdown */}
                                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200">
                                    Latest
                                    <ChevronDown size={16} />
                                </button>

                                {/* Write Review Button */}
                                <button className="px-6 py-2.5 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800">
                                    Write a Review
                                </button>
                            </div>
                        </div>

                        {/* Reviews Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                            {reviews.map((review, idx) => (
                                <div key={idx} className="border border-gray-200 rounded-2xl p-6">
                                    {/* Stars */}
                                    {renderStars(review.rating)}

                                    {/* Name */}
                                    <div className="flex items-center gap-2 mt-3 mb-3">
                                        <h3 className="font-bold text-lg">{review.name}</h3>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <circle cx="10" cy="10" r="10" fill="#22c55e" />
                                            <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" />
                                        </svg>
                                    </div>

                                    {/* Review Text */}
                                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                        "{review.text}"
                                    </p>

                                    {/* Date */}
                                    <p className="text-gray-500 text-xs">Posted on {review.date}</p>

                                    {/* Menu Icon */}
                                    <button className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <circle cx="12" cy="5" r="2" />
                                            <circle cx="12" cy="12" r="2" />
                                            <circle cx="12" cy="19" r="2" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Load More Button */}
                        <div className="flex justify-center">
                            <button className="px-12 py-3 border-2 border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50">
                                Load More Reviews
                            </button>
                        </div>
                    </div>
                </div>
            </section>


            {/* You Might Also Like Section */}
            <section className="bg-white py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <h2 className="font-['Integral_CF'] text-3xl lg:text-4xl font-black text-center mb-10">
                        YOU MIGHT ALSO LIKE
                    </h2>

                    {/* Products Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {/* Product 1 - Polo with Contrast Trims */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 aspect-square">
                                <img
                                    src="/Frame2-32.png"
                                    alt="Polo with Contrast Trims"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-base mb-2">Polo with Contrast Trims</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm">☆</span>
                                </div>
                                <span className="text-xs text-gray-600">4.0/5</span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-lg lg:text-xl font-bold">$212</span>
                                <span className="text-sm lg:text-base text-gray-400 line-through">$242</span>
                                <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">-20%</span>
                            </div>
                        </div>

                        {/* Product 2 - Gradient Graphic T-shirt */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 aspect-square">
                                <img
                                    src="/Frame2-33.png"
                                    alt="Gradient Graphic T-shirt"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-base mb-2">Gradient Graphic T-shirt</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(3)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm">☆</span>
                                    <span className="text-yellow-400 text-sm">☆</span>
                                </div>
                                <span className="text-xs text-gray-600">3.5/5</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-xl font-bold">$145</span>
                            </div>
                        </div>

                        {/* Product 3 - Polo with Tipping Details */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 aspect-square">
                                <img
                                    src="/Frame2-34.png"
                                    alt="Polo with Tipping Details"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-base mb-2">Polo with Tipping Details</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm">☆</span>
                                </div>
                                <span className="text-xs text-gray-600">4.5/5</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-xl font-bold">$180</span>
                            </div>
                        </div>

                        {/* Product 4 - Black Striped T-shirt */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 aspect-square">
                                <img
                                    src="/Frame2-38.png"
                                    alt="Black Striped T-shirt"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-base mb-2">Black Striped T-shirt</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm">★</span>
                                    ))}
                                </div>
                                <span className="text-xs text-gray-600">5.0/5</span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-lg lg:text-xl font-bold">$120</span>
                                <span className="text-sm lg:text-base text-gray-400 line-through">$150</span>
                                <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">-30%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}