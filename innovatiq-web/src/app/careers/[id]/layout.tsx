import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Career from '@/models/Career';

const SITE = 'https://www.innovatiq.com.sg';

function plainText(html: unknown, max: number): string {
  const text = String(html || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const url = `${SITE}/careers/${id}`;
  const fallback: Metadata = {
    title: 'Careers | Innovatiq Technologies',
    alternates: { canonical: url },
  };

  try {
    await connectDB();
    const job = await Career.findById(id).select('jobTitle title location shortDescription description').lean() as
      { jobTitle?: string; title?: string; location?: string; shortDescription?: string; description?: string } | null;
    const jobName = job?.jobTitle || job?.title;
    if (!job || !jobName) return fallback;

    const title = `${jobName}${job.location ? ` - ${job.location}` : ''} | Careers at Innovatiq`;
    const description = plainText(job.shortDescription || job.description, 155)
      || `Apply for the ${jobName} position at Innovatiq Technologies.`;

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        siteName: 'Innovatiq Technologies',
        images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
        type: 'website',
      },
    };
  } catch {
    return fallback;
  }
}

export default function CareerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
