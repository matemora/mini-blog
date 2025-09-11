import Link from "next/link";
import { posts } from "../_lib/data";

export default function Blog() {
    return (
        <div className="space-y-4">
            {posts.map((post) => {
                return (
                    <div key={post.id} className="p-4 bg-white rounded shadow-sm">
                        <Link href={`/blog/${post.id}`} className="text-2xl font-bold text-blue-500 hover:underline">
                            {post.title}
                        </Link>
                    </div>
                );
            })}
        </div>
    );
}