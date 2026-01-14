import { Metadata } from 'next';
import connectDB from '@/src/lib/mongodb';
import Blog from '@/src/models/Blog';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connectDB();
  const blog = await Blog.findOne({ slug: params.slug, published: true });

  if (!blog) {
    return { title: 'Blog Not Found' };
  }

  return {
    title: blog.seo.metaTitle || blog.title,
    description: blog.seo.metaDescription || blog.excerpt,
    keywords: blog.seo.keywords?.join(', '),
    openGraph: {
      title: blog.seo.metaTitle || blog.title,
      description: blog.seo.metaDescription || blog.excerpt,
      type: 'article',
    }
  };
}

export default async function BlogPost({ params }: Props) {
  await connectDB();
  const blog = await Blog.findOne({ slug: params.slug, published: true });

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Blog Not Found</h1>
          <p className="text-gray-400">The blog post you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <article className="max-w-4xl mx-auto px-4">
        <header className="mb-8">
          <div className="mb-4">
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
              {blog.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {blog.title}
          </h1>
          <p className="text-xl text-gray-400 mb-4">{blog.excerpt}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <time>{new Date(blog.createdAt).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</time>
          </div>
        </header>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
            {blog.content}
          </div>
        </div>

        <footer className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap gap-2">
            {blog.seo.keywords?.map((keyword: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-800 text-gray-400 text-sm rounded-full"
              >
                #{keyword}
              </span>
            ))}
          </div>
        </footer>
      </article>
    </div>
  );
}
