import { posts } from "@/data/posts";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function BlogPage({ params }: PageProps) {
  const { id } = await params; // Next.js 15 async params

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <h1 className="text-2xl font-bold">Post not found</h1>;
  }

  return (
    <div>
      {/* Header Banner */}
      <div className="mb-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <p className="text-blue-100 mt-1 text-sm">
          Blog Hub Article
        </p>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow p-8">
          <p className="text-gray-700 text-lg leading-relaxed">
            {post.content}
          </p>
        </div>
      </div>
    </div>
  );
}
