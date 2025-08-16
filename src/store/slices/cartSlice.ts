// src/store/slices/cartSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product as ProductInterface } from './productsSlice';

// Sepet öğesi türünü tanımlayın (ürün + miktar)
export interface CartItem extends ProductInterface {
    quantity: number;
}

// Sepet durumu türünü tanımlayın
interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const existingItem = state.items.find(
                (item) => item.id === action.payload.id
            );
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push(action.payload);
            }
        },
        // Sepet öğesinin miktarını artırın
        incrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find((item) => item.id === action.payload);
            if (item) {
                item.quantity += 1;
            }
        },
        // Sepet öğesinin miktarını azaltın
        decrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find((item) => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            } else if (item && item.quantity === 1) {
                // Miktar 1 ise, ürünü sepetten kaldırın
                state.items = state.items.filter((item) => item.id !== action.payload);
            }
        },
        // Sepetten bir ürünü tamamen kaldırın
        removeItem: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
    },
});

export const { addToCart, incrementQuantity, decrementQuantity, removeItem } = cartSlice.actions;

export default cartSlice.reducer;