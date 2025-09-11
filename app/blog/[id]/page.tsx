import { posts } from "@/app/_lib/data";
import { notFound } from "next/navigation";

interface PostPageProps {
    params: {
        id: string;
    }
}

export default function PostPage({ params }: PostPageProps) {
    const id = params.id;

    const post = posts.find(post => post.id === id);

    if (!post) {
        notFound();
    }

    return (
        <article className="p-6 bg-white text-black rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold mb-4">
                {post.title}
            </h1>
            <p>{post.content}</p>
        </article>
    );
}