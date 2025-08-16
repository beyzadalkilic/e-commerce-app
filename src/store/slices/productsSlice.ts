// src/store/slices/productsSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// Define the full Product type
export interface Product {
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

interface ProductsState {
    items: Product[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const initialState: ProductsState = {
    items: [],
    status: 'idle',
    error: null,
};

// Async thunk to fetch ALL products with full details
export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    try {
        // 1. Tüm ürünleri çekmek için kısıtlamayı kaldırın
        const response = await axios.get<Product[]>('https://fakestoreapi.com/products');
        const products = response.data;

        // 2. Her bir ürünün tam detaylarını çekmek için Promise'leri oluşturun.
        const productDetailPromises = products.map(product =>
            axios.get<Product>(`https://fakestoreapi.com/products/${product.id}`)
        );

        // 3. Promise.all ile tüm detay isteklerinin tamamlanmasını bekleyin.
        const detailedResponses = await Promise.all(productDetailPromises);
        const detailedProducts = detailedResponses.map(res => res.data);

        return detailedProducts;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return Promise.reject(error.message);
        }
        return Promise.reject('An unexpected error occurred');
    }
});

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch products';
            });
    },
});

export default productsSlice.reducer;