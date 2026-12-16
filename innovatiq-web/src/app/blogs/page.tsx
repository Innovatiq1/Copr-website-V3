export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Technology Blogs | AI, Cloud & Cyber Security | Innovatiq',
  description: 'Read expert blogs from Innovatiq Technologies covering AI, Cloud Computing, Cyber Security, Digital Transformation, Enterprise Software, and emerging technologies.',
  keywords: 'Technology Blogs, AI Blogs Singapore, Cloud Computing Blog, Cyber Security Blog, Digital Transformation Blog, Enterprise Software, Managed IT Blog, Innovatiq Technologies',
  alternates: { canonical: 'https://www.innovatiq.com.sg/blogs' },
  openGraph: {
    title: 'Technology Blogs | Innovatiq Technologies',
    description: 'Explore AI, Cloud, Cyber Security, and Digital Transformation insights from Innovatiq experts.',
    url: 'https://www.innovatiq.com.sg/blogs',
    siteName: 'Innovatiq Technologies',
    images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technology Blogs | Innovatiq',
    description: 'Stay updated with the latest technology trends and business insights.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': 'https://www.innovatiq.com.sg/blogs#blog',
      url: 'https://www.innovatiq.com.sg/blogs',
      name: 'Technology Blogs & Industry Insights',
      description: 'Expert blogs from Innovatiq Technologies covering AI, Cloud Computing, Cyber Security, Digital Transformation, and Enterprise Software.',
      publisher: { '@id': 'https://www.innovatiq.com.sg/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.innovatiq.com.sg/#organization',
      name: 'Innovatiq Technologies',
      url: 'https://www.innovatiq.com.sg',
      logo: 'https://www.innovatiq.com.sg/logo/logo.png',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.innovatiq.com.sg' },
        { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://www.innovatiq.com.sg/blogs' },
      ],
    },
  ],
};
import AnimatedSection from '@/components/AnimatedSection';
import { ThumbsUp, ThumbsDown, ArrowRight, FileText, Sparkles, Calendar } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getBlogImageUrl } from '@/lib/api';
import { getBlogsDirect } from '@/lib/server-data';

const tagColors = ['#BE123C'];

export default async function BlogsPage() {
  const data = await getBlogsDirect(1, 50);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const blogs: any[] = data?.blogs || [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        badge="Insights & Perspectives"
        title="Technology Blogs & Industry Insights"
        subtitle="Expert perspectives on digital transformation, cloud, cybersecurity, and the future of enterprise IT."
      />

      <section className="relative pt-8 pb-24 overflow-hidden" style={{ background: 'linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(190,18,60,0.07) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-0 left-0 w-162.5 h-162.5 pointer-events-none"
          style={{ background: 'radial-gradient(circle at top left, rgba(190,18,60,0.09) 0%, transparent 60%)' }} />
        <div className="absolute bottom-0 right-0 w-162.5 h-162.5 pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom right, rgba(244,63,94,0.07) 0%, transparent 60%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-100 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(245,158,11,0.04) 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ color: '#9F1239', background: '#FFFFFF', border: '1.5px solid rgba(159,18,57,0.38)', boxShadow: '0 2px 10px rgba(190,18,60,0.12)' }}>
              <Sparkles size={11} />
              Latest Insights
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              Expert{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #9F1239 0%, #BE123C 50%, #F43F5E 100%)' }}>
                Perspectives
              </span>
            </h2>
            <p className="text-gray-700 font-medium mt-3 max-w-xl mx-auto">
              Stay ahead with insights on digital transformation, cloud computing, and enterprise technology.
            </p>
          </AnimatedSection>

          {blogs.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{ background: 'rgba(190,18,60,0.1)', border: '1px solid rgba(190,18,60,0.2)' }}>
                <FileText size={32} className="text-[#BE123C]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No blogs published yet</h3>
              <p className="text-gray-500 font-medium text-sm">Check back soon for the latest insights from Innovatiq.</p>
            </div>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {blogs.map((blog, i) => {
              const baseImageUrl = getBlogImageUrl(blog.image);
const imageUrl = baseImageUrl
  ? `${baseImageUrl}${baseImageUrl.includes('?') ? '&' : '?'}v=${blog.updatedAt ? new Date(blog.updatedAt).getTime() : ''}`
  : baseImageUrl;
              const color = tagColors[i % tagColors.length];

              return (
                <AnimatedSection key={blog._id} delay={i * 60} className="h-full">
                  <Link href={`/blogs/${blog._id}`} className="h-full block">
                    <article className="group hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative"
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '16px',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05), inset 0 0 0 1px rgba(0,0,0,0.08)',
                      }}>

                      <div className="relative w-full h-52 sm:h-56 lg:h-64 overflow-hidden rounded-t-[14px] bg-gray-50">
                        {imageUrl ? (
                          <Image src={imageUrl} alt={blog.title} fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-5xl"
                            style={{ background: `${color}12` }}>
                            📝
                          </div>
                        )}
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="font-bold text-gray-900 text-[18px] mb-2 leading-snug group-hover:text-[#BE123C] transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                        {blog.createdAt && (
                          <div className="flex items-center gap-1.5 text-[13px] text-gray-600 font-medium mb-3">
                            <Calendar size={12} />
                            {new Date(blog.createdAt).toLocaleDateString('en-SG', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </div>
                        )}
                        <p className="text-gray-600 font-semibold text-[15px] leading-relaxed flex-1 line-clamp-3">
                          {blog.shortDescription}
                        </p>
                        <div className="flex items-center justify-between mt-5 pt-4"
                          style={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                          <div className="flex items-center gap-3 text-[14px] text-gray-600 font-medium">
                            <span className="flex items-center gap-1.5"><ThumbsUp size={13} /> {blog.likes || 0}</span>
                            <span className="flex items-center gap-1.5"><ThumbsDown size={13} /> {blog.dislikes || 0}</span>
                          </div>
                          <span className="flex items-center gap-1 text-[14px] font-semibold group-hover:gap-2 transition-all" style={{ color: '#9F1239' }}>
                            Read more <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
