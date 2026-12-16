import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy & Terms | Innovatiq Technologies',
  description: 'Read how Innovatiq Technologies collects, uses and protects your personal information, and the terms for using our website and services.',
  alternates: { canonical: 'https://www.innovatiq.com.sg/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy & Terms | Innovatiq Technologies',
    description: 'How Innovatiq Technologies collects, uses and protects your personal information.',
    url: 'https://www.innovatiq.com.sg/privacy-policy',
    siteName: 'Innovatiq Technologies',
    images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
    type: 'website',
  },
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
