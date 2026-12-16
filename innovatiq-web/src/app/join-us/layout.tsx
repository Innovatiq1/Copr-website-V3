import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Join Our Talent Pool | Innovatiq Technologies',
  description: 'No current openings that match your skills? Submit your profile to the Innovatiq talent pool and be first in line when the right opportunity arises.',
  alternates: { canonical: 'https://www.innovatiq.com.sg/join-us' },
  openGraph: {
    title: 'Join Our Talent Pool | Innovatiq Technologies',
    description: 'Submit your profile and be first in line when the right opportunity arises.',
    url: 'https://www.innovatiq.com.sg/join-us',
    siteName: 'Innovatiq Technologies',
    images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
    type: 'website',
  },
};

export default function JoinUsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
