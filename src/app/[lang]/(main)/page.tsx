// src/app/[lang]/(main)/page.tsx
'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '@/store/slices/productsSlice';
import { RootState, AppDispatch } from '@/store/store';
import ProductCard from '@/components/ui/ProductCard';

export default function HomePage() {
    const t = useTranslations('Header');
    const dispatch = useDispatch<AppDispatch>();

    const products = useSelector((state: RootState) => state.products.items);
    const productsStatus = useSelector((state: RootState) => state.products.status);
    const error = useSelector((state: RootState) => state.products.error);

    useEffect(() => {
        if (productsStatus === 'idle') {
            dispatch(fetchProducts());
        }
    }, [productsStatus, dispatch]);

    const featuredProducts = products.slice(0, 4);

    return (
        <main className="container mx-auto p-4">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">{t('home')}</h1>
            </header>

            <section>
                <h2 className="text-2xl font-semibold mb-4">Öne Çıkan Ürünler</h2>
                {productsStatus === 'loading' && <p>Ürünler yükleniyor...</p>}
                {productsStatus === 'failed' && <p>Hata: {error}</p>}
                {productsStatus === 'succeeded' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}