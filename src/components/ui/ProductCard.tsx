'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addToCart } from '@/store/slices/cartSlice';
import { AppDispatch } from '@/store/store';
import { useTranslations } from 'next-intl';

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
}

const createTranslationKey = (title: string) => {
    return title
        .replace(/[^a-zA-Z0-9]/g, '_')
        .replace(/_{2,}/g, '_')
        .toLowerCase()
        .trim();
};

export default function ProductCard({ product }: { product: Product }) {
    const dispatch = useDispatch<AppDispatch>();

    // useTranslations hook'unu bir kez tanımlayın
    const t = useTranslations('Products');
    const tProductPage = useTranslations('ProductPage'); // Yeni eklenen satır

    const handleAddToCart = (event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        dispatch(addToCart({ ...product, quantity: 1 }));

        // Tanımlanmış çeviri nesnesini kullanın
        toast.success(`${product.title} ${tProductPage('addedToCart')}`); // Güncellenen satır
    };

    const productKey = createTranslationKey(product.title);

    const translatedTitle = t.raw(`titles.${productKey}`) as string;
    const translatedCategory = t.raw(`categories.${product.category}`) as string;

    return (
        <Link href={`/tr/products/${product.id}`} passHref>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full cursor-pointer hover:shadow-xl transition-shadow duration-300">
                <div className="relative w-full h-48">
                    <Image
                        src={product.image}
                        alt={product.title}
                        layout="fill"
                        objectFit="contain"
                    />
                </div>
                <div className="p-4 flex flex-col justify-between flex-grow">
                    <div>
                        <h3 className="text-lg font-semibold mb-1 truncate">
                            {translatedTitle.startsWith('titles.') ? product.title : translatedTitle}
                        </h3>
                        <p className="text-gray-500 text-sm mb-2 capitalize">
                            {translatedCategory.startsWith('categories.') ? product.category : translatedCategory}
                        </p>
                        <p className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</p>
                    </div>
                    <button
                        onClick={handleAddToCart}
                        className="mt-4 w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
                    >
                        {tProductPage('addToCart')}
                    </button>
                </div>
            </div>
        </Link>
    );
}