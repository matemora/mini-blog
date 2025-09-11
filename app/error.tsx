'use client'

interface ErrorProps {
    error: Error & {digest?: string};
    reset: () => void;
}
export default function Error({ error, reset }: ErrorProps) {
    return (
        <html>
            <body>
                <div className="flex flex-col justify-center items-center h-screen">
                    <h2 className="text-3xl font-bold text-red-500">Ocorreu um erro!</h2>
                    <p className="mt-4">Algo deu errado na aplicacao. Por favor, tente novamente.</p>
                    <button
                        onClick={reset}
                        className="mt-6 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                    >Tentar novamente</button>
                </div>
            </body>
        </html>
    );
}