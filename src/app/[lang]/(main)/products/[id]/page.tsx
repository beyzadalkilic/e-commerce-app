// src/app/[lang]/(main)/products/[id]/page.tsx

import type { Metadata } from 'next';
import axios from 'axios';
import { notFound } from 'next/navigation';
import ProductClientComponent from './client-component';
import { getTranslations } from 'next-intl/server';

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

// **Dinamik meta veri oluşturun (SEO için çok önemli)**
export async function generateMetadata({
    params: { id, lang },
}: {
    params: { id: string; lang: string };
}): Promise<Metadata> {
    const t = await getTranslations({ locale: lang, namespace: 'ProductPage' });
    try {
        const response = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`);
        const product = response.data;
        return {
            title: product.title,
            description: product.description,
        };
    } catch (error) {
        return {
            title: t('productNotFound'),
        };
    }
}

// **Sunucu tarafında veriyi çekin**
async function getProduct(id: string) {
    try {
        const response = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`);
        return response.data;
    } catch (error) {
        notFound();
    }
}

export default async function ProductPage({
    params,
}: {
    params: { id: string; lang: string };
}) {
    const product = await getProduct(params.id);

    return (
        <ProductClientComponent product={product} />
    );
}