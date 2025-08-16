// src/app/[lang]/(main)/products/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '@/store/slices/productsSlice';
import { RootState, AppDispatch } from '@/store/store';
import ProductCard from '@/components/ui/ProductCard';
import FilterAndSortControls from '@/components/ui/FilterAndSortControls';
import { useTranslations } from 'next-intl';

export default function ProductsPage() {
    const dispatch = useDispatch<AppDispatch>();
    const products = useSelector((state: RootState) => state.products.items);
    const productsStatus = useSelector((state: RootState) => state.products.status);
    const error = useSelector((state: RootState) => state.products.error);
    const t = useTranslations('ProductsPage');

    const [minPrice, setMinPrice] = useState<number | ''>('');
    const [maxPrice, setMaxPrice] = useState<number | ''>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [sortOrder, setSortOrder] = useState<'price-asc' | 'price-desc' | ''>('');

    useEffect(() => {
        if (productsStatus === 'idle') {
            dispatch(fetchProducts());
        }
    }, [productsStatus, dispatch]);

    const getFilteredAndSortedProducts = () => {
        let currentProducts = products; // products state'ten geliyor, immutable

        if (selectedCategory !== 'all') {
            currentProducts = currentProducts.filter(
                (product) => product.category === selectedCategory
            );
        }

        if (minPrice !== '') {
            currentProducts = currentProducts.filter(
                (product) => product.price >= minPrice
            );
        }
        if (maxPrice !== '') {
            currentProducts = currentProducts.filter(
                (product) => product.price <= maxPrice
            );
        }

        // --- Hata Düzeltme Kodu Başlangıcı ---
        // Diziyi sıralamadan önce bir kopyasını oluşturuyoruz
        const sortedProducts = [...currentProducts];

        if (sortOrder === 'price-asc') {
            sortedProducts.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'price-desc') {
            sortedProducts.sort((a, b) => b.price - a.price);
        }
        return sortedProducts; // Sıralanmış kopyayı döndürüyoruz
        // --- Hata Düzeltme Kodu Sonu ---
    };

    const filteredAndSortedProducts = getFilteredAndSortedProducts();

    if (productsStatus === 'loading') {
        return (
            <div className="text-center p-8">
                <p>{t('loading')}</p>
            </div>
        );
    }

    if (productsStatus === 'failed') {
        return (
            <div className="text-center p-8 text-red-500">
                <p>{t('error')}</p>
            </div>
        );
    }

    const uniqueCategories = Array.from(
        new Set(products.map((product) => product.category))
    );

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>
            <FilterAndSortControls
                categories={uniqueCategories}
                minPrice={minPrice}
                maxPrice={maxPrice}
                selectedCategory={selectedCategory}
                sortOrder={sortOrder}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
                setSelectedCategory={setSelectedCategory}
                setSortOrder={setSortOrder}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredAndSortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}