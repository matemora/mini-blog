import { ReactNode } from "react";
import './globals.css';

interface RootLayoutProps {
    children?: ReactNode;
}
export default function RootLayout({children}: RootLayoutProps) {
    return (
        <html lang="pt-br">
            <body>
                <main className="container mx-auto p-4">
                    <h1 className="text-4xl font-bold text-center mb-8">Meu Mini Blog</h1>
                    {children}
                </main>
            </body>
        </html>
    );
}