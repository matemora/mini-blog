import Link from "next/link";
import { ReactNode } from "react";

interface DashboardLayoutProps {
    children?: ReactNode;
}
export default function DashboardLayout({children}: DashboardLayoutProps) {
    return (
        <div className="bg-purple-100 p-6 rounded-lg text-gray-700">
            <h2 className="text-3xl font-bold mb-4 text-purple-800">Painel de ADM</h2>
            <nav>
                <Link href="/dashboard/posts" className="text-purple-600 hover:underline">Dashboard dos posts</Link>
            </nav>
            {children}
        </div>
    );
}