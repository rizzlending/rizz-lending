import Image from 'next/image';
import { PortableText } from 'next-sanity';
import { sanityImage } from '@/lib/image';
import FaqBlock from '@/components/blocks/faqBlock';

// The page title is the only h1. Posts whose body starts at h3 skip a level.
// Retag that first h3 as an h2 and keep the h3 class, which is what sets the type.
// Leave a post alone when the next heading is an h4: those h4s are dimmer than
// h2/h3 in the post stylesheet, so closing the gap would change their color.
function withPromotedHeading(body) {
  if (!Array.isArray(body)) return body;
  const headings = body.filter((block) => block?._type === 'block' && (block.style === 'h2' || block.style === 'h3' || block.style === 'h4'));
  if (headings[0]?.style !== 'h3' || headings[1]?.style === 'h4') return body;
  let promoted = false;
  return body.map((block) => {
    if (promoted || block?._type !== 'block' || block.style !== 'h3') return block;
    promoted = true;
    return { ...block, promoteToH2: true };
  });
}

const bodyComponents = {
  block: {
    h2: ({ children }) => <h2 className="h2">{children}</h2>,
    h3: ({ children, value }) => (value?.promoteToH2 ? <h2 className="h3">{children}</h2> : <h3 className="h3">{children}</h3>),
    h4: ({ children }) => <h4 className="h5">{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    link: ({ children, value }) => {
      const isExternal = value?.href?.startsWith('http');
      return (
        <a href={value?.href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noreferrer' : undefined}>
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) =>
      value?.asset?.url ? (
        <span className="blog-post-image pos-rel ratio-16-10 radius-5 overflow">
          {/* Body column is max-800. */}
          <Image src={sanityImage(value, 1600)} alt={value.alt || ''} fill className="bg-image" sizes="(max-width: 800px) 100vw, 800px" />
        </span>
      ) : null,
  },
};

function formatDate(dateString) {
  if (!dateString) return null;
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function BlogPost({ title, excerpt, mainImage, category, author, publishedAt, body, faqs }) {
  const date = formatDate(publishedAt);
  const imageUrl = mainImage?.asset?.url;
  const faqItems = (faqs ?? []).filter((item) => item?.question && item?.answer);

  return (
    <main id="main-content">
    <article className="blog-post bg-midnight text-silk pth">
      <div className="p30 py70 flex justify-center">
        <div className="flex flex-col gap-15 max-800">
          {category && category !== 'Uncategorized' && <span className="text-flame f-12 weight-700">{category.toUpperCase()}</span>}
          <h1 className="h1">{title}</h1>
          {excerpt && <p className="text-silk-dim t-lead">{excerpt}</p>}
          {(author || date) && (
            <p className="t-note text-silk-dim">
              {author}
              {author && date ? ' · ' : ''}
              {date}
            </p>
          )}
        </div>
      </div>
      {imageUrl && (
        <div className="flex justify-center p30">
          <div className="blog-post-hero pos-rel ratio-16-10 radius-5 overflow max-1400 fade--in" data-sal>
            {/* max-1400 inside p30 gutters — never wider than 1340 CSS px. */}
            <Image src={sanityImage(mainImage, 1600)} alt="" fill className="bg-image" sizes="(max-width: 1400px) 100vw, 1400px" priority />
          </div>
        </div>
      )}
      <div className="p30 py70 flex justify-center">
        <div className="blog-post-body max-800 flex flex-col gap-20">
          <PortableText value={withPromotedHeading(body)} components={bodyComponents} />
        </div>
      </div>
      {faqItems.length > 0 && <FaqBlock heading="FAQ" items={faqItems} />}
    </article>
    </main>
  );
}
