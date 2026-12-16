export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Awards & Recognition | Innovatiq Technologies Singapore',
  description: 'Discover the awards and recognitions earned by Innovatiq Technologies for excellence in AI, Cloud Solutions, Cyber Security, and Digital Transformation.',
  keywords: 'Innovatiq Awards, Technology Awards Singapore, AI Innovation, IT Excellence, Cyber Security Awards, Cloud Computing Awards, Digital Transformation, Innovatiq Technologies',
  alternates: { canonical: 'https://www.innovatiq.com.sg/awards' },
  openGraph: {
    title: 'Awards & Recognition | Innovatiq Technologies',
    description: 'Discover our achievements in AI, Cloud, Cyber Security, and Digital Transformation.',
    url: 'https://www.innovatiq.com.sg/awards',
    siteName: 'Innovatiq Technologies',
    images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Awards & Recognition',
    description: 'Recognized for innovation and excellence in enterprise technology solutions.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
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
        { '@type': 'ListItem', position: 2, name: 'Awards', item: 'https://www.innovatiq.com.sg/awards' },
      ],
    },
  ],
};
import AnimatedSection from '@/components/AnimatedSection';
import VideoSection from '@/components/VideoSection';
import CtaSection from '@/components/home/CtaSection';
import { getAwardImageUrl } from '@/lib/api';
import { getAwardsDirect } from '@/lib/server-data';
import { Trophy, Sparkles } from 'lucide-react';
import AwardCard from '@/components/AwardCard';
import HashScroll from '@/components/HashScroll';

const awardColors = ['#BE123C', '#F59E0B', '#F43F5E', '#8B5CF6', '#10B981', '#F59E0B'];

export default async function AwardsPage() {
  const awards: any[] = await getAwardsDirect(1, 50);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HashScroll />
      <style>{`
        @keyframes award-blob-1 {
          0%,100% { transform: translate(0px,0px) scale(1); }
          33% { transform: translate(35px,-30px) scale(1.07); }
          66% { transform: translate(-20px,18px) scale(0.95); }
        }
        @keyframes award-blob-2 {
          0%,100% { transform: translate(0px,0px) scale(1); }
          33% { transform: translate(-28px,25px) scale(1.05); }
          66% { transform: translate(25px,-20px) scale(0.97); }
        }
        @keyframes award-diamond {
          0%,100% { transform: rotate(45deg) translate(0px,0px); }
          33% { transform: rotate(70deg) translate(10px,-15px); }
          66% { transform: rotate(22deg) translate(-8px,12px); }
        }
        @keyframes award-hex {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(28deg); }
        }
        @keyframes award-hex-rev {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(16px) rotate(-28deg); }
        }
        @keyframes award-tri {
          0%,100% { transform: translate(0px,0px) rotate(0deg); }
          33% { transform: translate(8px,-12px) rotate(18deg); }
          66% { transform: translate(-6px,8px) rotate(-12deg); }
        }
        @keyframes cert-hex {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(20deg); }
        }
        @keyframes star-dance {
          0%,100% { transform: translateY(0px) rotate(0deg) scale(1); }
          25% { transform: translateY(-10px) rotate(8deg) scale(1.06); }
          50% { transform: translateY(-4px) rotate(-4deg) scale(0.96); }
          75% { transform: translateY(-12px) rotate(6deg) scale(1.04); }
        }
      `}</style>

      <PageHero
        badge="Recognition & Excellence"
        title="Awards & Recognition"
        subtitle="Industry recognition for our commitment to delivering exceptional technology solutions and outstanding client outcomes."
      />

      {/* Awards Grid */}
      <section id="recognition" className="relative pt-8 pb-24 overflow-hidden" style={{ background: 'linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 100%)' }}>
        {/* Static bg layers */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(190,18,60,0.07) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        <div className="absolute top-0 right-0 w-150 h-150 pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(190,18,60,0.09) 0%, transparent 60%)' }} />
        <div className="absolute bottom-0 left-0 w-125 h-125 pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom left, rgba(244,63,94,0.06) 0%, transparent 60%)' }} />

        <div className="hidden sm:block absolute inset-0 pointer-events-none">
          <div className="absolute bottom-8 left-4 sm:top-16 sm:bottom-auto sm:left-auto sm:right-20 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(190,18,60,0.09) 0%, transparent 70%)', animation: 'award-blob-1 9s ease-in-out infinite' }} />
          <div className="absolute top-4 right-4 sm:top-auto sm:right-auto sm:bottom-12 sm:left-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.07) 0%, transparent 70%)', animation: 'award-blob-2 12s ease-in-out infinite' }} />
          <div className="absolute bottom-24 left-6 sm:top-24 sm:bottom-auto sm:left-32 w-10 h-10 pointer-events-none"
            style={{ background: 'rgba(190,18,60,0.16)', borderRadius: '3px', animation: 'award-diamond 9s ease-in-out infinite' }} />
          <div className="absolute bottom-48 right-16 w-7 h-7 pointer-events-none"
            style={{ background: 'rgba(244,63,94,0.20)', borderRadius: '2px', animation: 'award-diamond 11s ease-in-out infinite', animationDelay: '-3s' }} />
          <svg className="absolute bottom-16 right-6 sm:top-32 sm:bottom-auto sm:right-32 pointer-events-none" width="60" height="60" style={{ animation: 'award-hex 11s ease-in-out infinite' }}>
            <polygon points="30,2 56,16 56,44 30,58 4,44 4,16" fill="none" stroke="rgba(190,18,60,0.20)" strokeWidth="1.5" />
          </svg>
          <svg className="absolute bottom-24 left-1/4 pointer-events-none" width="76" height="76" style={{ animation: 'award-hex-rev 14s ease-in-out infinite', animationDelay: '-5s' }}>
            <polygon points="38,2 72,20 72,56 38,74 4,56 4,20" fill="none" stroke="rgba(244,63,94,0.18)" strokeWidth="1" />
          </svg>
          <svg className="absolute top-[55%] right-4 sm:top-1/3 sm:right-auto sm:left-20 pointer-events-none" width="44" height="44" style={{ animation: 'award-hex 8s ease-in-out infinite', animationDelay: '-2s' }}>
            <polygon points="22,2 40,12 40,32 22,42 4,32 4,12" fill="none" stroke="rgba(244,63,94,0.22)" strokeWidth="1.5" />
          </svg>
          <div className="absolute bottom-36 left-8 sm:top-20 sm:bottom-auto sm:left-auto sm:right-1/3 w-8 h-8 pointer-events-none"
            style={{ background: 'rgba(244,63,94,0.18)', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', animation: 'award-tri 10s ease-in-out infinite', animationDelay: '-4s' }} />
          <div className="absolute bottom-8 right-40 w-6 h-6 pointer-events-none"
            style={{ background: 'rgba(190,18,60,0.20)', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', animation: 'award-tri 8s ease-in-out infinite', animationDelay: '-1s' }} />
          <div className="absolute bottom-[15%] right-[10%] sm:top-1/4 sm:bottom-auto sm:right-auto sm:left-1/3 w-24 h-24 rounded-full pointer-events-none"
            style={{ border: '1px solid rgba(190,18,60,0.13)', animation: 'award-hex 13s ease-in-out infinite', animationDelay: '-6s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ color: '#9F1239', background: '#FFFFFF', border: '1.5px solid rgba(159,18,57,0.38)', boxShadow: '0 2px 10px rgba(190,18,60,0.12)' }}>
              <Sparkles size={11} />
              Recognition
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              Industry{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #BE123C, #F59E0B)' }}>
                Awards
              </span>
            </h2>
            <p className="text-gray-700 font-medium mt-3 max-w-xl mx-auto">
              Recognised by industry leaders for innovation, excellence, and commitment to client success.
            </p>
          </AnimatedSection>

          {awards.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
                <Trophy size={32} style={{ color: '#F59E0B' }} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No awards added yet</h3>
              <p className="text-gray-500 font-medium text-sm">Check back soon for our latest awards and recognitions.</p>
            </div>
          )}

          <div className={`grid gap-7 items-stretch ${
            awards.length === 1 ? 'max-w-sm mx-auto' :
            awards.length === 2 ? 'sm:grid-cols-2 max-w-2xl mx-auto' :
            'sm:grid-cols-2 lg:grid-cols-3'
          }`}>
            {awards.map((award, i) => {
              const color = awardColors[i % awardColors.length];
              const imageUrl = award.awardImage ? getAwardImageUrl(award.awardImage) : award.image ? getAwardImageUrl(award.image) : null;

              return (
                <AnimatedSection key={award._id} delay={i * 60} className="h-full">
                  <AwardCard award={award} color={color} imageUrl={imageUrl} />
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <VideoSection filterType="aboutUs" filterKey="awards" heading="Awards Highlights" subheading="Watch our journey of recognition and industry excellence." />

      {/* Certifications */}
      <section id="certified-excellence" className="relative pt-10 pb-20 overflow-hidden" style={{ background: '#F8FAFC' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(245,158,11,0.12) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-125 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(245,158,11,0.09) 0%, transparent 70%)' }} />
        <div className="absolute top-0 left-0 w-100 h-100 pointer-events-none"
          style={{ background: 'radial-gradient(circle at top left, rgba(245,158,11,0.09) 0%, transparent 65%)' }} />
        <div className="absolute bottom-0 right-0 w-100 h-100 pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom right, rgba(190,18,60,0.06) 0%, transparent 65%)' }} />
        <div className="hidden sm:block absolute inset-0 pointer-events-none">
          <svg className="absolute bottom-10 right-6 sm:top-8 sm:bottom-auto sm:right-24 pointer-events-none" width="52" height="52" style={{ animation: 'cert-hex 10s ease-in-out infinite' }}>
            <polygon points="26,2 48,14 48,38 26,50 4,38 4,14" fill="none" stroke="rgba(245,158,11,0.25)" strokeWidth="1.5" />
          </svg>
          <svg className="absolute bottom-8 left-24 pointer-events-none" width="44" height="44" style={{ animation: 'cert-hex 13s ease-in-out infinite', animationDelay: '-4s' }}>
            <polygon points="22,2 40,12 40,32 22,42 4,32 4,12" fill="none" stroke="rgba(190,18,60,0.18)" strokeWidth="1.5" />
          </svg>
          <div className="absolute bottom-20 left-6 sm:top-12 sm:bottom-auto sm:left-1/3 w-7 h-7 pointer-events-none"
            style={{ background: 'rgba(245,158,11,0.22)', borderRadius: '2px', animation: 'award-diamond 10s ease-in-out infinite', animationDelay: '-3s' }} />
          <div className="absolute bottom-12 right-1/3 w-5 h-5 pointer-events-none"
            style={{ background: 'rgba(190,18,60,0.18)', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', animation: 'award-tri 9s ease-in-out infinite', animationDelay: '-2s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ color: '#9F1239', background: '#FFFFFF', border: '1.5px solid rgba(159,18,57,0.38)', boxShadow: '0 2px 10px rgba(190,18,60,0.12)' }}>
              <Sparkles size={11} />
              Certified Excellence
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our{' '}
              <span className="bg-linear-to-r from-[#F59E0B] to-[#D4A847] bg-clip-text text-transparent">Certifications</span>
            </h2>
            <p className="text-gray-700 font-medium mb-12 max-w-lg mx-auto">Industry certifications validating our commitment to quality and excellence.</p>
            <div className="flex flex-wrap justify-center gap-5">
              {[
                { label: 'ISO 9001:2015', sub: 'Quality Management', icon: '🏆' },
                { label: 'ISO 27001', sub: 'Information Security', icon: '🔒' },
                { label: 'PDPA Compliant', sub: 'Data Protection', icon: '🛡️' },
                { label: 'SME 2024-25', sub: 'Enterprise Excellence', icon: '⭐' },
                { label: 'TBSQ 2024-25', sub: 'Business Quality', icon: '✅' },
                { label: 'Data Protection Trustmark', sub: 'IMDA Singapore', icon: '🌐' },
              ].map((cert) => (
                <div key={cert.label}
                  className="flex flex-col items-center p-5 w-44 hover:-translate-y-1 transition-all duration-300"
                  style={{
                    background: 'linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(to right, #F59E0B 0%, #F59E0B 25%, #F59E0BAA 55%, transparent 90%) border-box',
                    borderStyle: 'solid',
                    borderColor: 'transparent',
                    borderTopWidth: '3px',
                    borderLeftWidth: '0',
                    borderRightWidth: '0',
                    borderBottomWidth: '0',
                    borderRadius: '16px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 6px 20px rgba(0,0,0,0.06), inset 1px 0 0 0 rgba(0,0,0,0.06), inset -1px 0 0 0 rgba(0,0,0,0.06), inset 0 -1px 0 0 rgba(0,0,0,0.06)',
                  }}>
                  <div className="text-3xl mb-3">{cert.icon}</div>
                  <div className="w-10 h-0.5 rounded-full mb-3" style={{ background: 'rgba(245,158,11,0.40)' }} />
                  <p className="font-bold text-gray-800 text-sm text-center leading-snug">{cert.label}</p>
                  <p className="text-gray-700 font-semibold text-xs text-center mt-1">{cert.sub}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
