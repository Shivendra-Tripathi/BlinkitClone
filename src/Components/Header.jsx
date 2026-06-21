import React from 'react';

export default function Header() {
    return (
        <header className="w-full bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto h-20 flex items-center px-6 gap-6">

                {/* Logo */}
                <div className="flex-shrink-0">
                    <img
                        src="data:image/png;base64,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"
                        alt="Logo"
                        className="h-14 w-auto"
                    />
                </div>

                {/* Delivery Location */}
                <div className="hidden md:block min-w-fit cursor-pointer">
                    <p className="font-bold text-sm">
                        Delivery in 10 minutes
                    </p>

                    <p className="text-xs text-gray-600">
                        Home ▼
                    </p>
                </div>

                {/* Search Bar */}
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search for products..."
                        className="
                            w-full
                            bg-gray-100
                            border
                            border-gray-200
                            rounded-xl
                            px-4
                            py-3
                            outline-none
                            focus:border-green-500
                        "
                    />
                </div>

                {/* Login Button */}
                <button
                    className="
                        px-6
                        py-2
                        rounded-lg
                        border
                        border-gray-300
                        font-medium
                        hover:bg-gray-100
                        transition
                    "
                >
                    Login
                </button>

                {/* Cart Button */}
                <button
                    className="
                        bg-green-600
                        text-white
                        px-5
                        py-2
                        rounded-lg
                        font-medium
                        hover:bg-green-700
                        transition
                    "
                >
                    Cart
                </button>

            </div>
        </header>
    );
}