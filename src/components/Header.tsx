// src/components/Header.tsx
'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

export default function Header() {
    // `useTranslations` ile çeviri fonksiyonunu alın
    const t = useTranslations('Header');
    // `useLocale` ile mevcut dili alın (ör. 'tr' veya 'en')
    const locale = useLocale();

    // Mevcut dile göre hedef dili ve metni belirleyin
    const targetLocale = locale === 'tr' ? 'en' : 'tr';
    const targetText = locale === 'tr' ? 'English' : 'Türkçe';

    return (
        <header className="bg-white shadow-md mb-8">
            <div className="container mx-auto flex justify-between items-center py-4 px-8">
                <Link href={`/${locale}`} className="text-2xl font-bold text-blue-600">
                    E-Commerce App
                </Link>
                <nav className="space-x-4 flex items-center">
                    <Link href={`/${locale}`} className="hover:text-blue-600 transition-colors">
                        {t('home')}
                    </Link>
                    <Link href={`/${locale}/products`} className="hover:text-blue-600 transition-colors">
                        {t('products')}
                    </Link>
                    <Link href={`/${locale}/cart`} className="hover:text-blue-600 transition-colors">
                        {t('cart')}
                    </Link>
                    {/* Dil Değiştirme Butonu */}
                    <Link href={`/${targetLocale}`} className="ml-4 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors">
                        {targetText}
                    </Link>
                </nav>
            </div>
        </header>
    );
}