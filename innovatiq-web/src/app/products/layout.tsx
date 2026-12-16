import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Products | Innovatiq Technologies',
  description: 'Purpose-built SaaS products from Innovatiq: SkillEra TMS, LearnPro LMS, SecurOn patch management, Sales CRM, AI-ATS and the Learning Motivational Platform.',
  alternates: { canonical: 'https://www.innovatiq.com.sg/products' },
  openGraph: {
    title: 'Products | Innovatiq Technologies',
    description: 'Purpose-built SaaS products to transform how enterprises learn, secure and grow their workforce.',
    url: 'https://www.innovatiq.com.sg/products',
    siteName: 'Innovatiq Technologies',
    images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
    type: 'website',
  },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
