// src/app/[lang]/(main)/products/[id]/client-component.tsx
'use client';

import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { AppDispatch } from '@/store/store';
import { toast } from 'react-toastify';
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

interface ProductClientComponentProps {
    product: Product;
}

export default function ProductClientComponent({
    product,
}: ProductClientComponentProps) {
    const dispatch = useDispatch<AppDispatch>();
    const t = useTranslations('ProductPage');
    const tProducts = useTranslations('Products');

    // Noktalı virgül ( . ) karakterini alt çizgiye ( _ ) dönüştürerek anahtarı düzeltin
    const sanitizedTitle = product.title.replace(/\./g, '_');
    const translatedTitle = tProducts(`titles.${sanitizedTitle}`);
    const translatedDescription = tProducts(`descriptions.${sanitizedTitle}`);
    const translatedCategory = tProducts(`categories.${product.category}`);

    const handleAddToCart = () => {
        if (product) {
            dispatch(addToCart({ ...product, quantity: 1 }));
            toast.success(`${translatedTitle.includes('titles.') ? product.title : translatedTitle} ${t('addedToCart')}`);
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-lg shadow-lg">
                <div className="md:w-1/2 flex justify-center items-center p-4">
                    <div className="relative w-full h-80">
                        <Image
                            src={product.image}
                            alt={product.title}
                            layout="fill"
                            objectFit="contain"
                        />
                    </div>
                </div>
                <div className="md:w-1/2 p-4">
                    <h1 className="text-3xl font-bold mb-2">
                        {translatedTitle.includes('titles.') ? product.title : translatedTitle}
                    </h1>
                    <p className="text-gray-500 text-sm mb-4 capitalize">
                        {translatedCategory.includes('categories.') ? product.category : translatedCategory}
                    </p>
                    <p className="text-4xl font-extrabold text-blue-600 mb-4">
                        ${product.price.toFixed(2)}
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-6">
                        {translatedDescription.includes('descriptions.') ? product.description : translatedDescription}
                    </p>
                    <div className="flex items-center space-x-2 text-gray-600 mb-6">
                        <span>⭐ {product.rating.rate}</span>
                        <span>({product.rating.count} reviews)</span>
                    </div>
                    <button
                        onClick={handleAddToCart}
                        className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors duration-300"
                    >
                        {t('addToCart')}
                    </button>
                </div>
            </div>
        </div>
    );
}