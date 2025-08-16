// src/app/[lang]/(main)/layout.tsx
import React from 'react';
import Header from '@/components/Header';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                {children}
            </main>
        </>
    );
}