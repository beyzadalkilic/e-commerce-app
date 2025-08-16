// src/app/[lang]/(main)/cart/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import {
    incrementQuantity,
    decrementQuantity,
    removeItem,
    CartItem,
} from '@/store/slices/cartSlice';
import Image from 'next/image';

export default function CartPage() {
    const t = useTranslations('CartPage');
    const dispatch = useDispatch();
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const cartTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center min-h-[50vh]">
                <h1 className="text-3xl font-bold mb-4">{t('title')}</h1>
                <p className="text-lg text-gray-600 mb-6">{t('emptyCartMessage')}</p>
                <Link
                    href="/tr/products"
                    passHref
                    className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
                >
                    {t('continueShopping')}
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-3/4 bg-white p-6 rounded-lg shadow-lg">
                    {cartItems.map((item: CartItem) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between py-4 border-b last:border-b-0"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="relative w-24 h-24 flex-shrink-0">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        layout="fill"
                                        objectFit="contain"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-gray-500">${item.price.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                    <button
                                        onClick={() => dispatch(decrementQuantity(item.id))}
                                        className="p-2 text-gray-600 hover:text-gray-900"
                                    >
                                        -
                                    </button>
                                    <span className="p-2">{item.quantity}</span>
                                    <button
                                        onClick={() => dispatch(incrementQuantity(item.id))}
                                        className="p-2 text-gray-600 hover:text-gray-900"
                                    >
                                        +
                                    </button>
                                </div>
                                <p className="font-bold w-20 text-right">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                                <button
                                    onClick={() => dispatch(removeItem(item.id))}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Toplam Fiyat Alanı */}
                <div className="md:w-1/4 bg-white p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-4">{t('summaryTitle')}</h2>
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-medium">{t('subtotal')}</span>
                        <span className="text-lg font-bold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors">
                        {t('checkout')}
                    </button>
                </div>
            </div>
        </div>
    );
}