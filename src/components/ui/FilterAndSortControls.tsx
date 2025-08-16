// src/components/ui/FilterAndSortControls.tsx
'use client';

import React from 'react';

interface FilterAndSortControlsProps {
    categories: string[];
    minPrice: number | '';
    maxPrice: number | '';
    selectedCategory: string;
    sortOrder: 'price-asc' | 'price-desc' | '';
    setMinPrice: (price: number | '') => void;
    setMaxPrice: (price: number | '') => void;
    setSelectedCategory: (category: string) => void;
    setSortOrder: (order: 'price-asc' | 'price-desc' | '') => void;
}

export default function FilterAndSortControls({
    categories,
    minPrice,
    maxPrice,
    selectedCategory,
    sortOrder,
    setMinPrice,
    setMaxPrice,
    setSelectedCategory,
    setSortOrder,
}: FilterAndSortControlsProps) {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-gray-100 rounded-lg shadow-inner">
            {/* Kategori Filtresi */}
            <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">Kategori</label>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                    <option value="all">Tüm Kategoriler</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            {/* Fiyat Aralığı */}
            <div className="flex-1 grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Min Fiyat</label>
                    <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value === '' ? '' : parseFloat(e.target.value))}
                        className="mt-1 block w-full pl-3 pr-2 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        placeholder="Min"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Max Fiyat</label>
                    <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value === '' ? '' : parseFloat(e.target.value))}
                        className="mt-1 block w-full pl-3 pr-2 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        placeholder="Max"
                    />
                </div>
            </div>

            {/* Sıralama */}
            <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">Sıralama</label>
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as 'price-asc' | 'price-desc' | '')}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                    <option value="">Varsayılan</option>
                    <option value="price-asc">Fiyata Göre Artan</option>
                    <option value="price-desc">Fiyata Göre Azalan</option>
                </select>
            </div>
        </div>
    );
}