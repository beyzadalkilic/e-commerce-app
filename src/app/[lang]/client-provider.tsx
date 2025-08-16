// src/app/[lang]/client-provider.tsx

'use client';

import { NextIntlClientProvider } from 'next-intl';
import { Provider } from 'react-redux';
import { store } from '@/store/store';
import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface ClientProviderProps {
    children: React.ReactNode;
    messages: any;
    locale: string;
}

export default function ClientProvider({
    children,
    messages,
    locale,
}: ClientProviderProps) {
    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <Provider store={store}>
                {children}
                <ToastContainer position="bottom-right" autoClose={3000} />
            </Provider>
        </NextIntlClientProvider>
    );
}