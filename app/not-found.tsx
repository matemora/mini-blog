import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <h2 className="text-3xl font-bold">Pagina nao encontrada</h2>
            <p className="mt-4">Nao foi possivel encontrar o que voce solicitou</p>
            <Link href="/blog" className="mt-6 text-blue-500 hover:underline">
                Voltar para o blog
            </Link>
        </div>
    );
}