import { notFound } from 'next/navigation';
import { getBlogPost } from '@/lib/sanity';
import BlogPost from '@/components/blogPost';
import { sanityImage } from '@/lib/image';
import { SITE_URL } from '@/data/site';
import { breadcrumbListNode } from '@/lib/jsonLd';

export const revalidate = 60;

const SEO_TITLES = {
  'long-term-exotic-car-loans-up-to-20-years-how-they-work-risks-and-smart-alternatives': 'Long-Term Exotic Car Loans: How They Work | Rizz Lending',
  'porsche-911-turbo-s-financing-smart-strategies-to-own-an-icon-without-overpaying': 'Porsche 911 Turbo S Financing Guide | Rizz Lending',
  'dead-cars-new-opportunities': 'Dead Cars, New Opportunities in Auto Finance | Rizz Lending',
  'the-lamborghini-veneno-the-ultimate-dream-car-how-to-finance-one': 'Lamborghini Veneno Financing: How It Works | Rizz Lending',
  'navigating-the-impact-of-new-u-s-tariffs-on-exotic-car-brands': 'How New U.S. Tariffs Affect Exotic Car Brands | Rizz Lending',
};

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  const image = sanityImage(post.mainImage, 1200);
  return {
    title: SEO_TITLES[slug] ? { absolute: SEO_TITLES[slug] } : post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    ...(image && { openGraph: { siteName: 'Rizz Lending', type: 'article', locale: 'en_US', publishedTime: post.publishedAt, images: [image] } }),
  };
}

function validFaqs(faqs) {
  return (faqs ?? [])
    .map((item) => ({
      _key: item._key || item.question,
      question: typeof item.question === 'string' ? item.question.trim() : '',
      answer: typeof item.answer === 'string' ? item.answer.trim() : '',
    }))
    .filter((item) => item.question && item.answer);
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();
  const faqs = validFaqs(post.faqs);
  const url = `${SITE_URL}/blog/${slug}`;
  const breadcrumb = breadcrumbListNode([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${slug}` },
  ]);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt ?? undefined,
        image: sanityImage(post.mainImage, 1200) ?? undefined,
        datePublished: post.publishedAt,
        dateModified: post._updatedAt,
        author: post.author ? { '@type': 'Person', name: post.author } : undefined,
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
      },
      ...(breadcrumb ? [breadcrumb] : []),
      ...(faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <BlogPost {...post} faqs={faqs} />
    </>
  );
}
