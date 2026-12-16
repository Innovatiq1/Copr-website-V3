import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';

const SITE = 'https://www.innovatiq.com.sg';

function plainText(html: unknown, max: number): string {
  const text = String(html || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const url = `${SITE}/blogs/${id}`;
  const fallback: Metadata = {
    title: 'Blog | Innovatiq Technologies',
    alternates: { canonical: url },
  };

  try {
    await connectDB();
    const blog = await Blog.findById(id).select('title shortDescription summary description').lean() as
      { title?: string; shortDescription?: string; summary?: string; description?: string } | null;
    if (!blog || !blog.title) return fallback;

    const title = `${blog.title} | Innovatiq Technologies`;
    const description = plainText(blog.shortDescription || blog.summary || blog.description, 155)
      || 'Read the latest insights from Innovatiq Technologies.';

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title: blog.title,
        description,
        url,
        siteName: 'Innovatiq Technologies',
        images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
        type: 'article',
      },
    };
  } catch {
    // Invalid id or database unavailable: still give the page its own canonical.
    return fallback;
  }
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
