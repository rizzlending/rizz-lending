import { PortableText } from 'next-sanity';
import { proseComponents } from '@/components/prose';

const linkedDescriptionComponents = {
  block: {
    normal: ({ children }) => <p className="pre-line">{children}</p>,
  },
  marks: proseComponents.marks,
};

export default function LeadershipStoryBlock({ eyebrow, heading, description, card }) {
  const hasCard = card && (card.eyebrow || card.name || card.bio);
  const hasLinkedDescription = Array.isArray(description) && description.length > 0;

  return (
    <section className="leadership-story p30 py70 flex justify-center bg-silk text-ink-dim">
      <div className={`flex align-start space-between m-flex-col m-gap-40 max-1400 ma${hasCard ? '' : ' leadership-story__inner--solo'}`}>
        <div className="flex-1 flex flex-col gap-15">
          <div className="flex flex-col gap-10 fade--in" data-sal>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {heading && <h2 className="h2 text-carbon">{heading}</h2>}
          </div>
          {typeof description === 'string' ? (
            description && <p className={`pre-line t-long fade--in${hasCard ? '' : ' max-600'}`} data-sal>{description}</p>
          ) : (
            hasLinkedDescription && (
              <div className={`flex flex-col gap-15 t-long fade--in inline-text${hasCard ? '' : ' max-600'}`} data-sal>
                <PortableText value={description} components={linkedDescriptionComponents} />
              </div>
            )
          )}
        </div>
        {hasCard && (
          <div className="flex-1 pl50 m-pl0">
            <div className="card p30 radius-5 flex flex-col gap-10 bg-carbon border-line m-max-unset">
              {card.eyebrow && <span className="eyebrow">{card.eyebrow}</span>}
              {card.name && <p className="h3 text-silk">{card.name}</p>}
              {card.bio && <p className="t-card text-silk-dim">{card.bio}</p>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
