import React, { useState } from 'react';
import { ChevronRight, ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';


export default function CategoryPage() {
    const [priceRange, setPriceRange] = useState([50, 200]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedSize, setSelectedSize] = useState('Large');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const categories = [
        'T-shirts',
        'Shorts',
        'Shirts',
        'Hoodie',
        'Jeans'
    ];

    const colors = [
        { name: 'Green', hex: '#00C12B' },
        { name: 'Red', hex: '#F50606' },
        { name: 'Yellow', hex: '#F5DD06' },
        { name: 'Orange', hex: '#F57906' },
        { name: 'Cyan', hex: '#06CAF5' },
        { name: 'Blue', hex: '#063AF5' },
        { name: 'Purple', hex: '#7D06F5' },
        { name: 'Pink', hex: '#F506A4' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Black', hex: '#000000' }
    ];

    const sizes = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'];

    const dressStyles = ['Casual', 'Formal', 'Party', 'Gym'];

    const products = [
        { id: 1, name: 'Gradient Graphic T-shirt', price: 145, rating: 3.5, image: '/Frame-33.png' },
        { id: 2, name: 'Polo with Tipping Details', price: 180, rating: 4.5, image: '/Frame-34.png' },
        { id: 3, name: 'Black Striped T-shirt', price: 120, oldPrice: 150, discount: 30, rating: 5.0, image: '/Frame-38.png' },
        { id: 4, name: 'Skinny Fit Jeans', price: 240, oldPrice: 260, discount: 20, rating: 3.5, image: '/Frame1-34.png' },
        { id: 5, name: 'Checkered Shirt', price: 180, rating: 4.5, image: '/Frame1-33.png' },
        { id: 6, name: 'Sleeve Striped T-shirt', price: 130, oldPrice: 160, discount: 30, rating: 4.5, image: '/Frame-32.png' },
        { id: 7, name: 'Vertical Striped Shirt', price: 212, oldPrice: 232, discount: 20, rating: 5.0, image: '/Frame1-32.png' },
        { id: 8, name: 'Courage Graphic T-shirt', price: 145, rating: 4.0, image: '/Frame-34.png' },
        { id: 9, name: 'Loose Fit Bermuda Shorts', price: 80, rating: 3.0, image: '/Frame1-38.png' }
    ];

    const toggleColor = (colorName) => {
        setSelectedColors(prev =>
            prev.includes(colorName)
                ? prev.filter(c => c !== colorName)
                : [...prev, colorName]
        );
    };

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        
        return (
            <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">
                        {i < fullStars ? '★' : i === fullStars && hasHalfStar ? '★' : '☆'}
                    </span>
                ))}
            </div>
        );
    };

    const FilterSidebar = () => (
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Filters</h3>
                <button className="lg:hidden">
                    <SlidersHorizontal size={20} />
                </button>
            </div>

            {/* Categories */}
            <div className="mb-6 pb-6 border-b border-gray-200">
                {categories.map((category) => (
                    <button key={category} className="w-full flex items-center justify-between py-2.5 text-gray-600 hover:text-black">
                        <span>{category}</span>
                        <ChevronRight size={16} />
                    </button>
                ))}
            </div>

            {/* Price */}
            <div className="mb-6 pb-6 border-b border-gray-200">
                <button className="w-full flex items-center justify-between mb-4">
                    <h4 className="font-bold">Price</h4>
                    <ChevronUp size={16} />
                </button>
                
                <div className="space-y-4">
                    {/* Price Range Slider */}
                    <div className="relative pt-1">
                        <input
                            type="range"
                            min="0"
                            max="300"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                        />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm font-medium">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                    </div>
                </div>
            </div>

            {/* Colors */}
            <div className="mb-6 pb-6 border-b border-gray-200">
                <button className="w-full flex items-center justify-between mb-4">
                    <h4 className="font-bold">Colors</h4>
                    <ChevronUp size={16} />
                </button>
                
                <div className="grid grid-cols-5 gap-3">
                    {colors.map((color) => (
                        <button
                            key={color.name}
                            onClick={() => toggleColor(color.name)}
                            className={`w-9 h-9 rounded-full border-2 flex items-center justify-center ${
                                selectedColors.includes(color.name) ? 'border-black' : 'border-gray-200'
                            }`}
                            style={{ backgroundColor: color.hex }}
                        >
                            {selectedColors.includes(color.name) && (
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color.hex === '#FFFFFF' ? '#000' : '#fff'} strokeWidth="3">
                                    <path d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Size */}
            <div className="mb-6 pb-6 border-b border-gray-200">
                <button className="w-full flex items-center justify-between mb-4">
                    <h4 className="font-bold">Size</h4>
                    <ChevronUp size={16} />
                </button>
                
                <div className="grid grid-cols-2 gap-2">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-4 py-2.5 rounded-full text-sm transition-colors ${
                                selectedSize === size
                                    ? 'bg-black text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Dress Style */}
            <div className="mb-6">
                <button className="w-full flex items-center justify-between mb-4">
                    <h4 className="font-bold">Dress Style</h4>
                    <ChevronUp size={16} />
                </button>
                
                {dressStyles.map((style) => (
                    <button key={style} className="w-full flex items-center justify-between py-2.5 text-gray-600 hover:text-black">
                        <span>{style}</span>
                        <ChevronRight size={16} />
                    </button>
                ))}
            </div>

            {/* Apply Filter Button */}
            <button className="w-full bg-black text-white py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Apply Filter
            </button>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Breadcrumb */}
            <div className="bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <a href="#" className="hover:text-black">Home</a>
                        <ChevronRight size={16} />
                        <span className="text-black">Casual</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <section className="py-8 lg:py-12 bg-white ">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Filters Sidebar - Desktop */}
                        <div className="hidden lg:block">
                            <FilterSidebar />
                        </div>

                        {/* Products Section */}
                        <div className="lg:col-span-3">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <h1 className="text-2xl lg:text-3xl font-bold">Casual</h1>
                                
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-gray-600 hidden sm:block">
                                        Showing 1-10 of 100 Products
                                    </span>
                                    
                                    <button className="lg:hidden p-2 bg-gray-100 rounded-lg" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}>
                                        <SlidersHorizontal size={20} />
                                    </button>
                                    
                                    <div className="hidden sm:flex items-center gap-2 text-sm">
                                        <span className="text-gray-600">Sort by:</span>
                                        <button className="flex items-center gap-1 font-medium">
                                            Most Popular
                                            <ChevronDown size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile Filters */}
                            {mobileFiltersOpen && (
                                <div className="lg:hidden mb-6">
                                    <FilterSidebar />
                                </div>
                            )}

                            {/* Products Grid */}
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
                                {products.map((product) => (
                                    <Link key={product.id} to="/product" className="group cursor-pointer">
                                        <div className="bg-gray-100 rounded-xl lg:rounded-2xl overflow-hidden mb-3 aspect-square">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                        
                                        <h3 className="font-bold text-sm lg:text-base mb-2">{product.name}</h3>
                                        
                                        <div className="flex items-center gap-2 mb-2">
                                            {renderStars(product.rating)}
                                            <span className="text-xs text-gray-600">{product.rating}/5</span>
                                        </div>
                                        
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="text-lg lg:text-xl font-bold">${product.price}</span>
                                            {product.oldPrice && (
                                                <>
                                                    <span className="text-sm lg:text-base text-gray-400 line-through">${product.oldPrice}</span>
                                                    <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">-{product.discount}%</span>
                                                </>
                                            )}
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M15 18l-6-6 6-6" />
                                    </svg>
                                    Previous
                                </button>

                                <div className="flex items-center gap-1">
                                    <button className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg font-medium">1</button>
                                    <button className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-lg">2</button>
                                    <button className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-lg">3</button>
                                    <span className="px-2">...</span>
                                    <button className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-lg">8</button>
                                    <button className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-lg">9</button>
                                    <button className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-lg">10</button>
                                </div>

                                <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-lg hover:bg-gray-50">
                                    Next
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 18l6-6-6-6" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}