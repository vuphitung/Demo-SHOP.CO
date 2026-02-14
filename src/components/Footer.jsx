import React from 'react';

export default function Footer() {
    return (
        <>
            {/* Newsletter Section */}
            <section className="bg-white py-8 lg:py-12 relative -mb-16 lg:-mb-20 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="bg-black rounded-2xl lg:rounded-[32px] px-6 sm:px-10 lg:px-16 py-8 lg:py-10 flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-8">
                        <h2 className="text-white font-['Integral_CF'] text-2xl sm:text-3xl lg:text-4xl font-black leading-tight max-w-lg text-center md:text-left">
                            STAY UPTO DATE ABOUT<br />OUR LATEST OFFERS
                        </h2>

                        <div className="flex flex-col gap-3 w-full md:w-auto md:min-w-[300px] lg:min-w-[350px]">
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lg:w-5 lg:h-5">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full bg-white text-black pl-12 pr-4 py-3 rounded-full text-sm lg:text-[15px] focus:outline-none placeholder:text-black/40"
                                />
                            </div>

                            <button className="w-full bg-white text-black font-semibold py-3 rounded-full hover:bg-gray-100 transition-colors text-sm lg:text-[15px]">
                                Subscribe to Newsletter
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-100 pt-24 lg:pt-32 pb-8 lg:pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 pb-10 lg:pb-12 border-b border-gray-300">
                        {/* Column 1 - Brand */}
                        <div className="col-span-2 md:col-span-3 lg:col-span-1">
                            <h2 className="text-2xl lg:text-3xl font-black mb-4 lg:mb-6">SHOP.CO</h2>
                            <p className="text-gray-600 text-sm mb-4 lg:mb-6 leading-relaxed">
                                We have clothes that suits your style and which you're proud to wear. From women to men.
                            </p>
                            <div className="flex gap-3">
                                <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                                    </svg>
                                </a>
                                <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                                    </svg>
                                </a>
                                <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" stroke="white" strokeWidth="2" />
                                    </svg>
                                </a>
                                <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" fill="none" strokeWidth="1.5" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Column 2 - Company */}
                        <div>
                            <h3 className="font-bold text-sm lg:text-base mb-4 lg:mb-6 tracking-wider">COMPANY</h3>
                            <ul className="space-y-2 lg:space-y-3">
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">About</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Features</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Works</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Career</a></li>
                            </ul>
                        </div>

                        {/* Column 3 - Help */}
                        <div>
                            <h3 className="font-bold text-sm lg:text-base mb-4 lg:mb-6 tracking-wider">HELP</h3>
                            <ul className="space-y-2 lg:space-y-3">
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Customer Support</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Delivery Details</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Terms & Conditions</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Privacy Policy</a></li>
                            </ul>
                        </div>

                        {/* Column 4 - FAQ */}
                        <div>
                            <h3 className="font-bold text-sm lg:text-base mb-4 lg:mb-6 tracking-wider">FAQ</h3>
                            <ul className="space-y-2 lg:space-y-3">
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Account</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Manage Deliveries</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Orders</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Payments</a></li>
                            </ul>
                        </div>

                        {/* Column 5 - Resources */}
                        <div>
                            <h3 className="font-bold text-sm lg:text-base mb-4 lg:mb-6 tracking-wider">RESOURCES</h3>
                            <ul className="space-y-2 lg:space-y-3">
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Free eBooks</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Development Tutorial</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">How to - Blog</a></li>
                                <li><a href="#" className="text-gray-600 hover:text-black text-sm">Youtube Playlist</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-gray-600 text-xs sm:text-sm text-center sm:text-left">Shop.co © 2000-2023, All Rights Reserved</p>
                        <div className="flex gap-2 lg:gap-3 flex-wrap justify-center">
                            <img src="/Badge.png" alt="Visa" className="h-8 sm:h-10 lg:h-12" />
                            <img src="/Badge(1).png" alt="Mastercard" className="h-8 sm:h-10 lg:h-12" />
                            <img src="/Badge(2).png" alt="PayPal" className="h-8 sm:h-10 lg:h-12" />
                            <img src="/Badge(3).png" alt="Apple Pay" className="h-8 sm:h-10 lg:h-12" />
                            <img src="/Badge(4).png" alt="Google Pay" className="h-8 sm:h-10 lg:h-12" />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}