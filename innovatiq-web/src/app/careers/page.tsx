export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import CtaSection from '@/components/home/CtaSection';

export const metadata: Metadata = {
  title: 'Careers at Innovatiq Technologies | AI & IT Jobs Singapore',
  description: 'Join Innovatiq Technologies and build your career in AI, Cloud Computing, Cyber Security, Software Development, and Digital Transformation. Apply today.',
  keywords: 'Innovatiq Careers, IT Jobs Singapore, AI Careers, Software Developer Jobs, Cloud Computing Jobs, Cyber Security Careers, Digital Transformation Careers, Technology Careers Singapore, Managed IT Jobs, Innovatiq Technologies',
  alternates: { canonical: 'https://www.innovatiq.com.sg/careers' },
  openGraph: {
    title: 'AI & IT Careers | Innovatiq Technologies',
    description: 'Join Innovatiq Technologies and build your career with AI-powered software, cloud, cybersecurity, and digital transformation solutions.',
    url: 'https://www.innovatiq.com.sg/careers',
    siteName: 'Innovatiq Technologies',
    images: [{ url: '/logo/logo.png', width: 1200, height: 630, alt: 'Innovatiq Technologies' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers at Innovatiq Technologies',
    description: 'Explore exciting career opportunities in AI, Cloud, Cyber Security, and Software Development.',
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
      '@type': 'JobPosting',
      '@id': 'https://www.innovatiq.com.sg/careers#jobposting',
      title: 'Various IT & AI Positions',
      description: 'Join Innovatiq Technologies and build your career in AI, Cloud Computing, Cyber Security, Software Development, and Digital Transformation.',
      hiringOrganization: { '@id': 'https://www.innovatiq.com.sg/#organization' },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Singapore',
          addressCountry: 'SG',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.innovatiq.com.sg' },
        { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://www.innovatiq.com.sg/careers' },
      ],
    },
  ],
};
import VideoSection from '@/components/VideoSection';
import { MapPin, Briefcase, Clock, ChevronRight, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getCareersDirect } from '@/lib/server-data';

export default async function CareersPage() {
  const data = await getCareersDirect(1, 50);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const careers: any[] = data?.careers || [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        badge="Join Our Team"
        title="Build Your Career at Innovatiq Technologies"
        subtitle="Join a team of innovators, technologists, and problem-solvers working on challenging projects across Asia Pacific."
      />

      {/* Why Join Us */}
      <section className="relative pt-8 pb-10 md:pb-20 overflow-hidden" style={{ background: '#FFFFFF' }}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(190,18,60,0.05) 0%, transparent 60%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom left, rgba(244,63,94,0.03) 0%, transparent 60%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Two-column top: heading left, image right */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center mb-8 lg:mb-14">
            <AnimatedSection>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#BE123C] uppercase tracking-widest bg-white border-[1.5px] border-blue-400/60 shadow-[0_2px_10px_rgba(190,18,60,0.12)] px-4 py-1.5 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#BE123C]" />
                Perks & Culture
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Work at{' '}
                <span className="bg-gradient-to-r from-[#9F1239] via-[#BE123C] to-[#E11D48] bg-clip-text text-transparent">Innovatiq?</span>
              </h2>
              <p className="text-[#1a1a1a] font-medium mb-3 leading-relaxed text-[17px]">
                At Innovatiq, we put our people first — they are the heart of everything we do. We encourage a diverse and inclusive culture working together in an open-minded environment.
              </p>
              <p className="text-[#1a1a1a] font-medium leading-relaxed text-[17px]">
                If you&apos;re passionate about innovation and technology, you&apos;ll thrive here. We offer the right challenges, training, and opportunities to grow your career.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={120}>
              <div className="relative rounded-2xl overflow-hidden"
                style={{ boxShadow: '0 4px 32px rgba(0,0,0,0.12)' }}>
                <Image src="/images/aboutUs/medium-shot-people-working-desk.jpg"
                  alt="Careers at Innovatiq Technologies"
                  width={800} height={288}
                  className="w-full h-64 sm:h-72 object-cover object-center" />
                {/* Brand colour overlay */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, rgba(190,18,60,0.12) 0%, transparent 60%)' }} />
                {/* Bottom caption strip */}
                <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 pt-16"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.60) 25%, rgba(0,0,0,0.30) 55%, rgba(0,0,0,0.08) 80%, transparent 100%)' }}>
                  <p className="text-white text-sm font-medium drop-shadow-sm">People-first culture · Asia Pacific</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {[
              { icon: '🚀', title: 'Challenging Work', description: 'Work on complex, high-impact projects for enterprise clients across the region.', color: '#BE123C' },
              { icon: '📚', title: 'Continuous Learning', description: 'Generous training and certification budgets to keep your skills current.', color: '#F43F5E' },
              { icon: '🌍', title: 'Global Exposure', description: 'Work with international clients and teams across Asia Pacific.', color: '#10B981' },
              { icon: '💡', title: 'Innovation Culture', description: 'We encourage experimentation, creative thinking, and bold ideas.', color: '#F59E0B' },
            ].map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 80} className="h-full">
                <div className="text-center p-7 hover:-translate-y-1 transition-all duration-300 h-full"
                  style={{
                    background: 'linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(to right, #BE123C 0%, #BE123C 20%, rgba(190,18,60,0.80) 45%, rgba(190,18,60,0.33) 70%, transparent 90%) border-box',
                    borderStyle: 'solid',
                    borderColor: 'transparent',
                    borderTopWidth: '4px',
                    borderLeftWidth: '0',
                    borderRightWidth: '0',
                    borderBottomWidth: '0',
                    borderRadius: '16px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05), inset 1px 0 0 0 rgba(0,0,0,0.08), inset -1px 0 0 0 rgba(0,0,0,0.08), inset 0 -1px 0 0 rgba(0,0,0,0.08)',
                  }}>
                  <div className="text-4xl mb-4">{b.icon}</div>
                  <h3 className="font-bold text-[#1a1a1a] text-lg mb-2">{b.title}</h3>
                  <p className="text-[#1a1a1a] font-medium text-[16px] leading-relaxed">{b.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="relative pt-4 pb-10 md:pt-0 md:pb-20 overflow-hidden" style={{ background: '#FFFFFF' }}>
        {/* Background treatments */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <Image src="/images/Carrer%20Hero%20Section%20Background%201.svg" alt="" aria-hidden="true"
            width={800} height={600}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[800px] h-auto opacity-0 object-contain" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[400px]"
            style={{ background: 'radial-gradient(ellipse at bottom left, rgba(190,18,60,0.05) 0%, transparent 60%)' }} />
          <div className="absolute top-0 right-0 w-[400px] h-[400px]"
            style={{ background: 'radial-gradient(ellipse at top right, rgba(244,63,94,0.04) 0%, transparent 60%)' }} />
          {/* Subtle dot grid */}
          <div className="absolute inset-0 opacity-[0.018]"
            style={{ backgroundImage: 'radial-gradient(circle, #BE123C 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Open{' '}
              <span className="bg-gradient-to-r from-[#9F1239] via-[#BE123C] to-[#E11D48] bg-clip-text text-transparent">Positions</span>
            </h2>
            <p className="text-[#1a1a1a] font-medium">{careers.length > 0 ? `${careers.length} opportunities available across our offices.` : 'New opportunities coming soon.'}</p>
          </AnimatedSection>

          {careers.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl mb-6"
              style={{ background: '#FFFFFF', border: '1.5px solid rgba(190,18,60,0.20)', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ background: '#FFFFFF', border: '1.5px solid rgba(190,18,60,0.40)', boxShadow: '0 2px 10px rgba(190,18,60,0.12)' }}>
                <Briefcase size={28} className="text-[#BE123C]" />
              </div>
              <h3 className="text-lg font-semibold text-[#1a1a1a] mb-2">No open positions right now</h3>
              <p className="text-[#1a1a1a] font-medium text-sm px-6 sm:px-0">We&apos;re not actively hiring at the moment. Submit your profile and we&apos;ll contact you.</p>
            </div>
          )}

          <div className="space-y-4">
            {careers.map((job, i) => (
              <AnimatedSection key={job._id} delay={i * 60}>
                <div className="p-5 pl-6 hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row sm:items-center gap-5"
                  style={{
                    background: 'linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(to bottom, #BE123C 0%, #BE123C 20%, #BE123CCC 45%, #BE123C55 70%, transparent 90%) border-box',
                    borderStyle: 'solid',
                    borderColor: 'transparent',
                    borderTopWidth: '0',
                    borderLeftWidth: '4px',
                    borderRightWidth: '0',
                    borderBottomWidth: '0',
                    borderRadius: '16px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05), inset 0 1px 0 0 rgba(0,0,0,0.08), inset 0 -1px 0 0 rgba(0,0,0,0.08), inset -1px 0 0 0 rgba(0,0,0,0.08)',
                  }}>

                  {/* Icon anchor */}
                  <div className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center self-start sm:self-center"
                    style={{ background: 'linear-gradient(135deg, rgba(190,18,60,0.12), rgba(190,18,60,0.05))', border: '1px solid rgba(190,18,60,0.18)' }}>
                    <Briefcase size={22} style={{ color: '#BE123C' }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900 text-lg">{job.jobTitle || job.title}</h3>
                      {job.employmentType && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                          style={{ background: 'rgba(190,18,60,0.08)', color: '#BE123C', border: '1px solid rgba(190,18,60,0.15)' }}>
                          {job.employmentType}
                        </span>
                      )}
                    </div>
                    {job.companyName && (
                      <p className="text-[15px] font-semibold mb-3" style={{ color: '#BE123C' }}>{job.companyName}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-[14.5px] text-[#1a1a1a] font-semibold">
                      {job.location && (
                        <span className="flex items-center gap-1.5"><MapPin size={13} style={{ color: '#BE123C' }} />{job.location}</span>
                      )}
                      {(job.experienceLevel || job.experience) && (
                        <span className="flex items-center gap-1.5"><Briefcase size={13} style={{ color: '#BE123C' }} />{job.experienceLevel || job.experience}</span>
                      )}
                      {job.employmentType && (
                        <span className="flex items-center gap-1.5"><Clock size={13} style={{ color: '#BE123C' }} />{job.employmentType}</span>
                      )}
                    </div>
                    {(() => {
                      const skills = (Array.isArray(job.primarySkills)
                        ? job.primarySkills
                        : String(job.primarySkills || '').split(',')
                      ).map((s: string) => s.trim()).filter(Boolean).slice(0, 4);
                      return skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {skills.map((skill: string) => (
                            <span key={skill} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                              style={{ background: '#F8FAFC', color: '#475569', border: '1px solid rgba(0,0,0,0.10)' }}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Right: apply */}
                  <div className="shrink-0 flex flex-col items-end gap-3 self-center">
                    <Link href={`/careers/${job._id}`}
                      className="inline-flex items-center gap-2 py-2.5 px-6 text-sm text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                      style={{ background: 'linear-gradient(135deg, #9F1239 0%, #BE123C 50%, #E11D48 100%)', boxShadow: '0 4px 12px rgba(190,18,60,0.30)' }}>
                      Apply Now <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* CTA card — two-column: content left, visible image right */}
          <AnimatedSection className="mt-10">
            <div className="relative overflow-hidden rounded-2xl flex flex-col sm:flex-row items-stretch"
              style={{
                background: 'linear-gradient(135deg, #FFF1F2 0%, #FFF9F5 60%, #FFFBF5 100%)',
                border: '1.5px solid rgba(190,18,60,0.18)',
                boxShadow: '0 4px 24px rgba(190,18,60,0.08)',
              }}>
              {/* Ambient glow top-left */}
              <div className="absolute top-0 left-0 w-72 h-72 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
                style={{ background: 'radial-gradient(circle, rgba(190,18,60,0.07) 0%, transparent 70%)' }} />

              {/* Left: content */}
              <div className="relative z-10 flex-1 px-8 py-12">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: 'rgba(190,18,60,0.09)', border: '1px solid rgba(190,18,60,0.18)' }}>
                  <Users size={26} className="text-[#BE123C]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Don&apos;t See a Role That Fits?</h3>
                <p className="text-[#1a1a1a] font-medium mb-7 max-w-sm leading-relaxed text-[16px]">
                  We&apos;re always looking for exceptional talent. Submit your profile and we&apos;ll reach out when the right opportunity arises.
                </p>
                <Link href="/join-us"
                  className="inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, #9F1239 0%, #BE123C 50%, #E11D48 100%)', boxShadow: '0 8px 24px rgba(190,18,60,0.30)' }}>
                  Submit Your Profile <ChevronRight size={16} />
                </Link>
              </div>

              {/* Right: visible career image */}
              <div className="hidden sm:flex items-end justify-center w-64 shrink-0 overflow-hidden"
                style={{ background: 'linear-gradient(to left, rgba(190,18,60,0.06), transparent)' }}>
                <Image src="/images/Carrer%20Image.svg" alt="" aria-hidden="true"
                  width={256} height={256}
                  className="h-[95%] max-h-64 w-auto object-contain opacity-30 select-none pointer-events-none" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <VideoSection filterType="career" />
      <CtaSection />
    </>
  );
}
