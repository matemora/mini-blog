import { redirect } from "next/navigation";

export default function DashboardPage() {
    const isAuthenticated = true;

    if (!isAuthenticated) {
        redirect('/blog');
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm">
            <p>Bem-vindo ao dashboard de admin!</p>
            <p>Esta pagina esta dentro do agrupamento (admin)</p>
        </div>
    )
}