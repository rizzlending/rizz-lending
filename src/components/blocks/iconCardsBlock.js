import Link from 'next/link';
import { PortableText } from 'next-sanity';
import { ArrowRight } from 'lucide-react';
import ApplyNow from '../applyNow';
import { resolveHref } from '@/lib/links';
import { proseComponents } from '../prose';

function cardDescriptionComponents(cardsAreDark) {
  const className = `inline-text t-card${cardsAreDark ? ' text-silk-dim' : ' text-ink-dim'}`;
  return {
    block: {
      normal: ({ children }) => <p className={className}>{children}</p>,
    },
    marks: proseComponents.marks,
  };
}

export default function IconCardsBlock({ eyebrow, heading, description, richDescription, quote, richQuote, theme = 'light', layout = 'grid', cards, buttons }) {
  const hasCards = cards?.length > 0;
  const isDark = theme === 'dark';
  const isSplit = layout === 'split';
  const cardsAreDark = isDark && !isSplit;
  const hasDescription = richDescription?.length > 0 || description;
  // Long, multi-paragraph cards (like the About page bios) get a readable text size
  // and a full-width container so they line up with the sections around them.
  const hasLongCards = hasCards && cards.some((card) => (card.richDescription?.length ?? 0) >= 3 || (Array.isArray(card.description) && card.description.length >= 3));

  const content = (eyebrow || heading || hasDescription) && (
    <div className="flex flex-col gap-15">
      <div className="flex flex-col gap-10 fade--in" data-sal>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {heading && <h2 className={`h2${isDark ? ' text-silk' : ' text-carbon'}`}>{heading}</h2>}
      </div>
      {richDescription?.length > 0 ? (
        <div className={`prose-rich t-lead fade--in${isSplit ? '' : ' max-600'}`} data-sal>
          <PortableText value={richDescription} components={proseComponents} />
        </div>
      ) : (
        description && <p className={`pre-line t-lead fade--in${isSplit ? '' : ' max-600'}`} data-sal>{description}</p>
      )}
      {isSplit && buttons?.length > 0 && (
        <div className="flex gap-10">
          {buttons.map((btn) => (btn._type === 'applyButton' ? <ApplyNow key={btn._key} /> : <Link key={btn._key} className="button-2" href={resolveHref(btn)}>{btn.label}</Link>))}
        </div>
      )}
    </div>
  );

  const cardList = hasCards && (
    <div className={isSplit ? 'flex flex-col gap-20' : 'grid m-flex m-flex-col'}>
      {cards.map((card) => (
        <div className={`card p30 radius-5 flex flex-col gap-10 m-max-unset${isSplit ? '' : ' max-400'}${cardsAreDark ? ' bg-carbon border-line' : ' bg-white border-line-d'}`} key={card._key}>
          {card.marker && (card.marker === '→' ? <ArrowRight className="marker" size={24} strokeWidth={2.5} /> : <span className="marker">{card.marker}</span>)}
          {card.heading && <p className={`t-card-title f-display weight-700${cardsAreDark ? ' text-silk' : ' text-midnight'}`}>{card.heading}</p>}
          {card.richDescription?.length > 0 ? (
            <div className={`prose-rich t-card${cardsAreDark ? ' text-silk-dim' : ' text-ink-dim'}`}>
              <PortableText value={card.richDescription} components={proseComponents} />
            </div>
          ) : typeof card.description === 'string' ? (
            card.description && <p className={`t-card${cardsAreDark ? ' text-silk-dim' : ' text-ink-dim'}`}>{card.description}</p>
          ) : (
            Array.isArray(card.description) && card.description.length > 0 && <PortableText value={card.description} components={cardDescriptionComponents(cardsAreDark)} />
          )}
        </div>
      ))}
    </div>
  );

  if (isSplit) {
    return (
      <section className={`icon-cards icon-cards--split p30 py70 flex justify-center${isDark ? '' : ' bg-silk text-ink-dim'}`}>
        <div className="flex align-center space-between m-flex-col m-gap-40 max-1400 ma">
          <div className="flex-1">{content}</div>
          <div className="flex-1 pl50 m-pl0">{cardList}</div>
        </div>
      </section>
    );
  }

  return (
    <section className={`icon-cards p30 py70 flex justify-center${hasLongCards ? ' icon-cards--long' : ''}${isDark ? '' : ' bg-silk text-ink-dim'}`}>
      <div className="flex flex-col gap-40">
        {content}
        {cardList}
        {richQuote?.length > 0 ? (
          <div className={`prose-rich f-20 f-serif italic max-600 fade--in${isDark ? ' text-silk' : ' text-midnight'}`} data-sal>
            <PortableText value={richQuote} components={proseComponents} />
          </div>
        ) : (
          quote && <p className={`f-20 f-serif italic max-600 fade--in${isDark ? ' text-silk' : ' text-midnight'}`} data-sal>{quote}</p>
        )}
        {buttons?.length > 0 && (
          <div className="flex gap-10">
            {buttons.map((btn) => (btn._type === 'applyButton' ? <ApplyNow key={btn._key} /> : <Link key={btn._key} className="button-2" href={resolveHref(btn)}>{btn.label}</Link>))}
          </div>
        )}
      </div>
    </section>
  );
}
