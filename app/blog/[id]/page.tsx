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
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow p-8">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          {post.title}
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed">
          {post.content}
        </p>
      </div>
    </div>
  );
}
