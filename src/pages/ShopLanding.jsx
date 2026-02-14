import React, { useState } from 'react';
import { X, Search, ShoppingCart, User, ChevronDown, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ShopLanding() {
    const [showBanner, setShowBanner] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-[#f2f0f1] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    {/* MOBILE & TABLET LAYOUT (< 1024px) */}
                    <div className="lg:hidden py-6">
                        {/* Content First on Mobile */}
                        <div className="space-y-5">
                            <h2 className="font-['Integral_CF'] text-[32px] leading-[34px] font-black">
                                FIND CLOTHES<br />
                                THAT MATCHES<br />
                                YOUR STYLE
                            </h2>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                Browse through our diverse range of meticulously crafted garments, designed
                                to bring out your individuality and cater to your sense of style.
                            </p>

                            <button className="w-full bg-black text-white py-4 rounded-full text-base font-medium hover:bg-gray-800 transition-colors">
                                Shop Now
                            </button>

                            {/* Stats - Mobile Layout (Grid 2 columns) */}
                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <div>
                                    <div className="text-2xl font-bold">200+</div>
                                    <div className="text-gray-600 text-xs">International Brands</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold">2,000+</div>
                                    <div className="text-gray-600 text-xs">High-Quality Products</div>
                                </div>
                                <div className="col-span-2">
                                    <div className="w-full border-t border-gray-300 pt-4">
                                        <div className="text-2xl font-bold">30,000+</div>
                                        <div className="text-gray-600 text-xs">Happy Customers</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Image Below on Mobile */}
                        <div className="relative h-[450px] mt-6">
                            <img
                                src="/Rectangle2.jpg"
                                alt="Fashion Models"
                                className="w-full h-full object-cover rounded-lg"
                            />

                            {/* Decorative stars */}
                            <div className="absolute top-6 right-6 z-10">
                                <img
                                    src="/Vector.png"
                                    alt="star large"
                                    className="w-14 h-14 object-contain"
                                />
                            </div>

                            <div className="absolute bottom-50 left-2 z-10">
                                <img
                                    src="/Vector.png"
                                    alt="star small"
                                    className="w-9 h-9 object-contain"
                                />
                            </div>
                        </div>
                    </div>

                    {/* DESKTOP LAYOUT (>= 1024px) - GIỮ NGUYÊN CODE GỐC */}
                    <div className="hidden lg:grid grid-cols-2 gap-16 items-center">
                        {/* Left Content */}
                        <div className="space-y-8">
                            <div className="space-y-6">
                                <h2 className="font-['Integral_CF'] text-6xl font-black leading-tight">
                                    FIND CLOTHES<br />
                                    THAT MATCHES<br />
                                    YOUR STYLE
                                </h2>
                                <p className="text-gray-600 text-base max-w-lg">
                                    Browse through our diverse range of meticulously crafted garments, designed
                                    to bring out your individuality and cater to your sense of style.
                                </p>
                            </div>

                            <button className="bg-black text-white px-14 py-4 rounded-full text-base font-medium hover:bg-gray-800 transition-colors">
                                Shop Now
                            </button>

                            {/* Stats */}
                            <div className="flex items-start gap-8 pt-8">
                                <div className="border-r border-gray-300 pr-8">
                                    <div className="text-4xl font-bold">200+</div>
                                    <div className="text-gray-600 text-sm">International Brands</div>
                                </div>
                                <div className="border-r border-gray-300 pr-8">
                                    <div className="text-4xl font-bold">2,000+</div>
                                    <div className="text-gray-600 text-sm">High-Quality Products</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold">30,000+</div>
                                    <div className="text-gray-600 text-sm">Happy Customers</div>
                                </div>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="relative h-[600px]">
                            <img
                                src="/Rectangle2.jpg"
                                alt="Fashion Models"
                                className="w-full h-full object-cover rounded-lg"
                            />

                            {/* Decorative stars */}
                            <div className="absolute top-8 right-10 z-10">
                                <img
                                    src="/Vector.png"
                                    alt="star large"
                                    className="w-[80px] h-[80px] object-contain"
                                />
                            </div>

                            <div className="absolute bottom-70 left-4 z-10">
                                <img
                                    src="/Vector.png"
                                    alt="star small"
                                    className="w-[44px] h-[44px] object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Logos Section */}
            <section className="bg-black py-8 lg:py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="flex items-center justify-between gap-4">
                        <img src="/Group.png" alt="VERSACE" className="h-6 sm:h-8 object-contain" />
                        <img src="/zara-logo-1.png" alt="ZARA" className="h-6 sm:h-8 object-contain" />
                        <img src="/gucci-logo-1.png" alt="GUCCI" className="h-6 sm:h-8 object-contain" />
                        <img src="/prada-logo-1.png" alt="PRADA" className="h-6 sm:h-8 object-contain" />
                        <img src="/log-cv.png" alt="Calvin Klein" className="h-6 sm:h-8 object-contain" />
                    </div>
                </div>
            </section>

            {/* NEW ARRIVALS Section */}
            <section className="bg-white py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <h2 className="font-['Integral_CF'] text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-center mb-10 lg:mb-14">
                        NEW ARRIVALS
                    </h2>

                    {/* Products Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
                        {/* Product 1 */}
                        <Link to="/product" className="group cursor-pointer block">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame-32.png"
                                    alt="T-shirt with Tape Details"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            <h3 className="font-bold text-sm lg:text-lg mb-2">T-shirt with Tape Details</h3>

                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">4.5/5</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-2xl font-bold">$120</span>
                            </div>
                        </Link>

                        {/* Product 2 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame-33.png"
                                    alt="Skinny Fit Jeans"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Skinny Fit Jeans</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(3)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">3.5/5</span>
                            </div>
                            <div className="flex items-center gap-2 lg:gap-3 flex-wrap">
                                <span className="text-lg lg:text-2xl font-bold">$240</span>
                                <span className="text-sm lg:text-xl text-gray-400 line-through">$260</span>
                                <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">-20%</span>
                            </div>
                        </div>

                        {/* Product 3 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame-34.png"
                                    alt="Checkered Shirt"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Checkered Shirt</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">4.5/5</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-2xl font-bold">$180</span>
                            </div>
                        </div>

                        {/* Product 4 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame-38.png"
                                    alt="Sleeve Striped T-shirt"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Sleeve Striped T-shirt</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">4.5/5</span>
                            </div>
                            <div className="flex items-center gap-2 lg:gap-3 flex-wrap">
                                <span className="text-lg lg:text-2xl font-bold">$130</span>
                                <span className="text-sm lg:text-xl text-gray-400 line-through">$160</span>
                                <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">-30%</span>
                            </div>
                        </div>
                    </div>

                    {/* View All Button */}
                    <div className="flex justify-center mt-6 lg:mt-8">
                        <button className="border-2 border-gray-200 px-12 sm:px-16 py-3 rounded-full text-sm sm:text-base font-medium hover:bg-gray-50 transition-colors">
                            View All
                        </button>
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="w-full bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
                    <div className="w-full border-b border-[#D1D1D1]"></div>
                </div>
            </div>

            {/* TOP SELLING Section */}
            <section className="bg-white py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <h2 className="font-['Integral_CF'] text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-center mb-10 lg:mb-14">
                        TOP SELLING
                    </h2>

                    {/* Products Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
                        {/* Product 1 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame1-32.png"
                                    alt="Vertical Striped Shirt"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Vertical Striped Shirt</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">5.0/5</span>
                            </div>
                            <div className="flex items-center gap-2 lg:gap-3 flex-wrap">
                                <span className="text-lg lg:text-2xl font-bold">$212</span>
                                <span className="text-sm lg:text-xl text-gray-400 line-through">$232</span>
                                <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">-20%</span>
                            </div>
                        </div>

                        {/* Product 2 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame1-33.png"
                                    alt="Courage Graphic T-shirt"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Courage Graphic T-shirt</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">4.0/5</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-2xl font-bold">$145</span>
                            </div>
                        </div>

                        {/* Product 3 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame1-34.png"
                                    alt="Loose Fit Bermuda Shorts"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Loose Fit Bermuda Shorts</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(3)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">3.0/5</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-2xl font-bold">$80</span>
                            </div>
                        </div>

                        {/* Product 4 */}
                        <div className="group cursor-pointer">
                            <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 lg:mb-4 aspect-square">
                                <img
                                    src="/Frame1-38.png"
                                    alt="Faded Skinny Jeans"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg mb-2">Faded Skinny Jeans</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                    {[...Array(4)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm lg:text-lg">★</span>
                                    ))}
                                    <span className="text-yellow-400 text-sm lg:text-lg">☆</span>
                                </div>
                                <span className="text-xs lg:text-sm text-gray-600">4.5/5</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg lg:text-2xl font-bold">$210</span>
                            </div>
                        </div>
                    </div>

                    {/* View All Button */}
                    <div className="flex justify-center mt-6 lg:mt-8">
                        <button className="border-2 border-gray-200 px-12 sm:px-16 py-3 rounded-full text-sm sm:text-base font-medium hover:bg-gray-50 transition-colors">
                            View All
                        </button>
                    </div>
                </div>
            </section>

            {/* OUR HAPPY CUSTOMERS Section */}
            <section className="bg-white py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    {/* Section Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 lg:mb-10 gap-4">
                        <h2 className="font-['Integral_CF'] text-2xl sm:text-3xl lg:text-5xl font-black leading-tight">
                            OUR HAPPY CUSTOMERS
                        </h2>
                        <div className="flex gap-3">
                            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="lg:w-6 lg:h-6">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="lg:w-6 lg:h-6">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Reviews Grid - Desktop: 3 columns, Mobile: 1 column scrollable */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Review 1 */}
                        <div className="border border-gray-200 rounded-2xl p-6">
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">★</span>
                                ))}
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <h3 className="font-bold text-lg">Sarah M.</h3>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <circle cx="10" cy="10" r="10" fill="#22c55e" />
                                    <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" />
                                </svg>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
                            </p>
                        </div>

                        {/* Review 2 */}
                        <div className="border border-gray-200 rounded-2xl p-6">
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">★</span>
                                ))}
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <h3 className="font-bold text-lg">Alex K.</h3>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <circle cx="10" cy="10" r="10" fill="#22c55e" />
                                    <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" />
                                </svg>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."
                            </p>
                        </div>

                        {/* Review 3 */}
                        <div className="border border-gray-200 rounded-2xl p-6">
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">★</span>
                                ))}
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <h3 className="font-bold text-lg">James L.</h3>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <circle cx="10" cy="10" r="10" fill="#22c55e" />
                                    <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" />
                                </svg>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}