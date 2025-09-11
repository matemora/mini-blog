import { ReactNode } from "react";

interface BlogLayoutProps {
    children?: ReactNode;
}
export default function BlogLayout({children}: BlogLayoutProps) {
    return (
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h2 className="text-3xl font-semibold mb-4 text-blue-600">Nossos posts</h2>
            {children}
        </div>
    );
}