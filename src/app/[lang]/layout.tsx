// src/app/[lang]/layout.tsx

import { notFound } from 'next/navigation';
import ClientProvider from './client-provider';

interface RootLayoutProps {
    children: React.ReactNode;
    params: {
        lang: string;
    };
}

export default async function LocaleLayout({
    children,
    params: { lang },
}: RootLayoutProps) {
    let messages;
    try {
        messages = (await import(`../../../messages/${lang}.json`)).default;
    } catch (error) {
        notFound();
    }

    return (
        <ClientProvider messages={messages} locale={lang}>
            {children}
        </ClientProvider>
    );
}