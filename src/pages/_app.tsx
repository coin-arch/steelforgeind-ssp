import React, { useEffect } from 'react';
import '@/app/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Poppins } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import HeaderGenZ from '@/components/HeaderGenZ';
import FooterGenZ from '@/components/FooterGenZ';

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-poppins',
    display: 'swap',
});

export default function App({ Component, pageProps }: AppProps) {
    const router = useRouter();

    useEffect(() => {
        const handleRouteChangeComplete = () => {
            window.scrollTo(0, 0);
        };

        router.events.on('routeChangeComplete', handleRouteChangeComplete);

        return () => {
            router.events.off('routeChangeComplete', handleRouteChangeComplete);
        };
    }, [router.events]);

    return (
        <div className={`${poppins.variable} font-sans overflow-x-hidden relative`}>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Forging Manufacture | Metal Ministry Inc.</title>
            </Head>

            <HeaderGenZ />

            <AnimatePresence>
                <motion.div
                    key={router.asPath}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    <Component {...pageProps} />
                </motion.div>
            </AnimatePresence>

            <FooterGenZ />
        </div>
    );
}
