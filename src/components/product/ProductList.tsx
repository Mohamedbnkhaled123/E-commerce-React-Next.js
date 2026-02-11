'use client';

import { useState } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from './ProductCard';
import { useProductSearch } from '@/hooks/useProductSearch';
import { Search } from 'lucide-react';

export default function ProductList() {
    const {
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
        filteredProducts
    } = useProductSearch(products);

    return (
        <section className="container mx-auto px-4 py-16" id="products">

            {/* Search & Filter Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

                {/* Category Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${selectedCategory === null
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap capitalize transition-colors ${selectedCategory === cat
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Search Bar */}
                <div className="relative w-full md:w-64">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                </div>
            </div>

            <h1 className="text-4xl font-bold text-center mb-12 text-accent border-b-2 border-accent pb-2 inline-block w-full">
                PRODUCTS
            </h1>

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-lg">
                    <div className="flex justify-center mb-4">
                        <Search className="w-16 h-16 text-gray-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
                    <p className="text-gray-500 text-lg">
                        Try adjusting your search or filter to find what you're looking for.
                    </p>
                    <button
                        onClick={() => {
                            setSearchTerm('');
                            setSelectedCategory(null);
                        }}
                        className="mt-6 px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                    >
                        Clear Filters
                    </button>
                </div>
            )}
        </section>
    );
}
