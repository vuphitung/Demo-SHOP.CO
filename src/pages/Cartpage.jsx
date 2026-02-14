import React, { useState } from 'react';
import { Minus, Plus, Trash2, ChevronRight, Tag, ArrowRight } from 'lucide-react';


export default function CartPage() {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'Gradient Graphic T-shirt',
            size: 'Large',
            color: 'White',
            price: 145,
            quantity: 1,
            image: '/Frame-33.png'
        },
        {
            id: 2,
            name: 'Checkered Shirt',
            size: 'Medium',
            color: 'Red',
            price: 180,
            quantity: 1,
            image: '/Frame1-33.png'
        },
        {
            id: 3,
            name: 'Skinny Fit Jeans',
            size: 'Large',
            color: 'Blue',
            price: 240,
            quantity: 1,
            image: '/Frame1-34.png'
        }
    ]);

    const [promoCode, setPromoCode] = useState('');

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity < 1) return;
        setCartItems(items =>
            items.map(item =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems(items => items.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * 0.2; // 20% discount
    const deliveryFee = 15;
    const total = subtotal - discount + deliveryFee;

    return (
        <div>

            {/* Breadcrumb */}
            <div className="bg-white ">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <a href="#" className="hover:text-black">Home</a>
                        <ChevronRight size={16} />
                        <span className="text-black">Cart</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <section className="py-8 lg:py-12 bg-white ">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <h1 className="font-['Integral_CF'] text-3xl lg:text-4xl font-black mb-8">
                        YOUR CART
                    </h1>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Cart Items */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-200">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="p-4 sm:p-6">
                                        <div className="flex gap-4">
                                            {/* Product Image */}
                                            <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 rounded-lg overflow-hidden">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            {/* Product Info */}
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex items-start justify-between gap-4">
                                                        <div>
                                                            <h3 className="font-bold text-base sm:text-lg mb-1">{item.name}</h3>
                                                            <p className="text-sm text-gray-600">Size: <span className="text-black">{item.size}</span></p>
                                                            <p className="text-sm text-gray-600">Color: <span className="text-black">{item.color}</span></p>
                                                        </div>

                                                        {/* Delete Button */}
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-red-500 hover:text-red-600 p-1"
                                                        >
                                                            <Trash2 size={20} />
                                                        </button>
                                                    </div>

                                                    <div className="mt-3 sm:mt-4 font-bold text-xl sm:text-2xl">
                                                        ${item.price}
                                                    </div>
                                                </div>

                                                {/* Quantity Controls */}
                                                <div className="flex items-center bg-gray-100 rounded-full px-4 py-2.5 w-fit mt-3">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="hover:opacity-70"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="mx-5 font-medium min-w-[20px] text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="hover:opacity-70"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1 ">
                            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-4">
                                <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                                {/* Summary Details */}
                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-black text-lg">${subtotal}</span>
                                    </div>

                                    <div className="flex items-center justify-between text-gray-600">
                                        <span>Discount (-20%)</span>
                                        <span className="font-bold text-red-500 text-lg">-${discount.toFixed(0)}</span>
                                    </div>

                                    <div className="flex items-center justify-between text-gray-600 pb-4 border-b border-gray-200">
                                        <span>Delivery Fee</span>
                                        <span className="font-bold text-black text-lg">${deliveryFee}</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                        <span className="font-medium">Total</span>
                                        <span className="font-bold text-2xl">${total.toFixed(0)}</span>
                                    </div>
                                </div>

                                {/* Promo Code */}
                                <div className="mb-6">
                                    <div className="flex gap-3">
                                        <div className="flex-1 relative">
                                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="text"
                                                placeholder="Add promo code"
                                                value={promoCode}
                                                onChange={(e) => setPromoCode(e.target.value)}
                                                className="w-full pl-11 pr-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                                            />
                                        </div>
                                        <button className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors">
                                            Apply
                                        </button>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                                    Go to Checkout
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}