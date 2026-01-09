import '@/app/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-poppins',
    display: 'swap',
});

export default function App({ Component, pageProps }: AppProps) {
    return (
        <div className={`${poppins.variable} font-sans`}>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Forging Manufacture | Metal Ministry Inc.</title>
            </Head>
            <Component {...pageProps} />
        </div>
    );
}
