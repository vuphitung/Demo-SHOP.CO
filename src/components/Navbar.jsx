import React, { useState } from 'react';
import { X, Search, ShoppingCart, User, ChevronDown, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const [showBanner, setShowBanner] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            {/* Promo Banner */}
            {showBanner && (
                <div className="bg-black text-white text-center py-3 px-4 relative">
                    <p className="text-xs sm:text-sm">
                        Sign up and get 20% off to your first order.{' '}
                        <a href="#" className="underline font-medium">Sign Up Now</a>
                    </p>
                    <button
                        onClick={() => setShowBanner(false)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300"
                    >
                        <X size={20} />
                    </button>
                </div>
            )}

            {/* Navigation */}
            <nav className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
                    {/* MOBILE LAYOUT */}
                    <div className="flex lg:hidden items-center justify-between">
                        {/* Left - Hamburger Menu */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-1"
                        >
                            <Menu size={24} />
                        </button>

                        {/* Center - Logo */}
                        <h1 className="text-2xl font-black tracking-tight">SHOP.CO</h1>

                        {/* Right - Icons */}
                        <div className="flex items-center gap-3">
                            <button>
                                <ShoppingCart size={20} />
                            </button>
                            <button>
                                <User size={20} />
                            </button>
                        </div>
                    </div>

                    {/* DESKTOP LAYOUT */}
                    <div className="hidden lg:flex items-center justify-between gap-12">
                        {/* Logo and Menu */}
                        <div className="flex items-center gap-10">
                            <Link to="/">
                                <h1 className="text-3xl font-black tracking-tight cursor-pointer hover:opacity-80 transition-opacity">
                                    SHOP.CO
                                </h1>
                            </Link>

                            <div className="flex items-center gap-6">
                                <Link to="/Casual">
                                    <button className="flex items-center gap-1 text-base hover:text-gray-600">
                                        Shop <ChevronDown size={16} />
                                    </button>
                                </Link>
                                <a href="#" className="text-base hover:text-gray-600">On Sale</a>
                                <a href="#" className="text-base hover:text-gray-600">New Arrivals</a>
                                <a href="#" className="text-base hover:text-gray-600">Brands</a>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="flex-1 max-w-2xl">
                            <div className="relative w-full">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search for products..."
                                    className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                                />
                            </div>
                        </div>

                        {/* Icons */}
                        <div className="flex items-center gap-4">
                            <Link to="/Cart" className="relative group">
                                <button className="hover:text-gray-600 transition-colors p-1">
                                    <ShoppingCart size={24} />
                                    <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                        3
                                    </span>
                                </button>
                            </Link>
                            <button className="hover:text-gray-600">
                                <User size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden mt-4 pt-4 border-t">
                            <div className="flex flex-col gap-4 mb-4">
                                <a href="/Casual" className="text-base">Shop</a>
                                <a href="#" className="text-base">On Sale</a>
                                <a href="#" className="text-base">New Arrivals</a>
                                <a href="#" className="text-base">Brands</a>
                            </div>
                            {/* Search bar trong menu mobile */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search for products..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </>
    );
}