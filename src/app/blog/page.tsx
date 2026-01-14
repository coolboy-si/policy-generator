import Link from "next/link";
import connectDB from '@/src/lib/mongodb';
import Blog from '@/src/models/Blog';

export default async function BlogPage() {
  await connectDB();
  const blogs = await Blog.find({ published: true }).sort({ createdAt: -1 });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="text-center">
          <h1 className="text-4xl font-bold">Legal Blog</h1>
          <p className="text-gray-400 mt-2 text-lg">
            Insights, guides, and updates on legal documents and compliance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div 
              key={blog._id.toString()}
              className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors"
            >
              <div className="mb-3">
                <span className="text-xs bg-blue-600 px-3 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>
              <h2 className="text-xl font-semibold mb-3 text-white">
                {blog.title}
              </h2>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {blog.excerpt}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  {new Date(blog.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
                <Link 
                  href={`/blog/${blog.slug}`}
                  className="text-blue-400 hover:text-blue-300 text-sm font-semibold"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {blogs.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            No blog posts available yet.
          </div>
        )}

        <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 text-center">
          <h2 className="text-2xl font-bold mb-3">Stay Updated</h2>
          <p className="text-gray-400 mb-6">
            Subscribe to our newsletter for the latest legal insights and updates
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 p-3 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}