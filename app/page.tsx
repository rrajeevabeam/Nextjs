import Link from "next/link";
import { posts } from "@/data/posts";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">📄 Blog Posts</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 border"
          >
            <h2 className="text-xl font-semibold mb-2">
              {post.title}
            </h2>
            <p className="text-gray-600 mb-4">
              {post.content.substring(0, 80)}...
            </p>

            <Link
              href={`/blog/${post.id}`}
              className="inline-block mt-2 text-blue-600 font-medium hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
