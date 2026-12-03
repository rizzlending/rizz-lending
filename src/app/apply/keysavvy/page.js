import Image from 'next/image';
import Link from 'next/link';
import ApplicationFrame from '@/components/applicationFrame';
import AnchorLink from '@/components/anchorLink';
import JsonLd from '@/components/jsonLd';
import { sanityImage } from '@/lib/image';
import { breadcrumbJsonLd } from '@/lib/jsonLd';

// Static, like /apply. KeySavvy links buyers here, so the page cannot be
// unpublished from Sanity. The site footer stays on (it is hidden only for /apply).

const HERO_IMAGE = { asset: { url: 'https://cdn.sanity.io/images/gx0bybp7/production/c4d175a3c8f922ef571374b4ee137e4a174c3b37-7008x4672.jpg' } };

// Passed to the iframe only when the visit has no utm_* of its own.
const KEYSAVVY_UTMS = {
  utm_source: 'keysavvy',
  utm_medium: 'partner',
  utm_campaign: 'keysavvy-apply',
};

const DESCRIPTION = 'Get pre-qualified to finance a private-party exotic or luxury car bought through KeySavvy. Rizz Lending handles the loan. KeySavvy handles payment and title.';

export const metadata = {
  title: { absolute: 'KeySavvy Private Sale Financing | Rizz Lending' },
  description: DESCRIPTION,
  alternates: { canonical: '/apply/keysavvy' },
  openGraph: {
    url: '/apply/keysavvy',
    title: 'KeySavvy Private Sale Financing | Rizz Lending',
    description: DESCRIPTION,
    images: [sanityImage(HERO_IMAGE, 1200)],
  },
};

const STEPS = [
  ['1', 'Start on KeySavvy', 'You or the seller start a transaction on KeySavvy.'],
  ['2', 'Get pre-qualified', 'Get pre-qualified and approved with Rizz Lending, sign your loan, and Rizz Lending funds the loan directly to KeySavvy.'],
  ['3', 'Take delivery', 'KeySavvy pays the seller, pays off any lien, handles the title transfer and adds Rizz Lending as lienholder. Then you take delivery.'],
];

const SAFEGUARDS = [
  ['We fund directly to KeySavvy', 'Rizz Lending funds the loan directly to KeySavvy. The money does not ride on a wire sent to a stranger.'],
  ['Ownership is verified', 'KeySavvy verifies that the seller owns the car.'],
  ['Paperwork is handled', 'Lien payoff and the title and registration paperwork are handled. Rizz Lending is added as lienholder.'],
  ['No prepayment penalty', 'Pay the loan off early. There is no prepayment penalty.'],
];

const FAQS = [
  ['Does Rizz finance private-party sales?', 'Yes. Rizz Lending finances private-party sales through KeySavvy.'],
  ['What does KeySavvy do?', 'KeySavvy runs the private-party transaction. Rizz Lending funds the loan to KeySavvy, and KeySavvy pays the seller, pays off any lien, and handles the title transfer and registration. Rizz Lending is added as the lienholder.'],
  ['Which vehicles can I finance?', 'Exotic, luxury, collector and high-end vehicles. Bring the specific car and Rizz Lending will look at that example.'],
  ['Does pre-qualifying affect my credit?', 'No. Pre-qualifying is a soft-pull pre-check. It does not affect your credit score.'],
  ['Who gets paid?', 'Rizz Lending funds the loan to KeySavvy, and KeySavvy pays the seller, pays off any lien and handles title.'],
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function KeySavvyApplyPage() {
  return (
    <main className="keysavvy-page">
      <JsonLd data={breadcrumbJsonLd('/apply/keysavvy')} />
      <JsonLd data={faqJsonLd} />

      <section className="keysavvy-hero">
        <div className="keysavvy-hero__media">
          <Image className="keysavvy-hero__img" src={sanityImage(HERO_IMAGE, 2000)} alt="Blue Pagani Huayra Roadster parked in front of a forested mountainside" fill priority sizes="100vw" />
        </div>
        <div className="keysavvy-hero__scrim" />
        <div className="keysavvy-hero__inner max-1400">
          <div className="keysavvy-hero__copy">
            {/*
              KEYSAVVY LOGO PLACEHOLDER
              KeySavvy is set in type until an official logo file is provided.
              When the asset arrives, replace the KeySavvy span below with it.
              Do not scrape, hotlink, or redraw a logo from keysavvy.com or any other site.
              Expected drop-in: public/partners/keysavvy-logo.svg
              <Image src="/partners/keysavvy-logo.svg" alt="KeySavvy" width={148} height={32} />
            */}
            <p className="keysavvy-cobrand">
              <span>Rizz Lending</span>
              <span className="keysavvy-cobrand__x" aria-hidden="true">
                x
              </span>
              <span>KeySavvy</span>
            </p>
            <h1 className="h1">Buy a private-party exotic or luxury car with the financing handled.</h1>
            <p className="keysavvy-hero__sub">Rizz Lending and KeySavvy handle the loan, payment and title.</p>
            <div className="flex gap-15 flex-wrap">
              <AnchorLink className="button-1" href="#apply">
                Get pre-qualified
              </AnchorLink>
              <AnchorLink className="button-2" href="#how">
                How it works
              </AnchorLink>
            </div>
            <p className="keysavvy-hero__fine">The soft-pull pre-check does not affect your credit score.</p>
          </div>
        </div>
      </section>

      <section className="keysavvy-trust bg-carbon" aria-label="Rizz Lending at a glance">
        <div className="keysavvy-trust__inner max-1400">
          <div className="keysavvy-trust__item">
            <span className="keysavvy-trust__big">
              4.9 <span className="keysavvy-stars" aria-hidden="true">★★★★★</span>
            </span>
            <span className="keysavvy-trust__small">Google rating, from 44 reviews</span>
          </div>
          <div className="keysavvy-trust__item">
            <span className="keysavvy-trust__big">42 states</span>
            <span className="keysavvy-trust__small">
              <Link className="underline" href="/check-availability">
                Available now. See the map.
              </Link>
            </span>
          </div>
          <div className="keysavvy-trust__item">
            <span className="keysavvy-trust__big">Soft pull</span>
            <span className="keysavvy-trust__small">Pre-check does not affect your credit score</span>
          </div>
          <div className="keysavvy-trust__item">
            <span className="keysavvy-trust__big">$1M+</span>
            <span className="keysavvy-trust__small">Loans on exotic and luxury cars</span>
          </div>
        </div>
      </section>

      <section className="keysavvy-section keysavvy-on-dark bg-midnight" id="how">
        <div className="keysavvy-wrap max-1300">
          <div className="keysavvy-head">
            <p className="eyebrow">How it works</p>
            <h2 className="h2 text-balanced">Three steps from a private sale to your car.</h2>
          </div>
          <div className="keysavvy-steps">
            {STEPS.map(([num, title, body]) => (
              <div className="keysavvy-step" key={num}>
                <span className="keysavvy-step__num">{num}</span>
                <h3 className="h5">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <AnchorLink className="button-1" href="#apply">
              Get pre-qualified
            </AnchorLink>
          </div>
          <p className="keysavvy-fine">Getting pre-qualified is not a commitment to lend. All loans are subject to credit approval, the vehicle and the paperwork.</p>
        </div>
      </section>

      <section className="keysavvy-section keysavvy-silk bg-silk">
        <div className="keysavvy-wrap max-1300">
          <div className="keysavvy-head">
            <p className="eyebrow">Private sale</p>
            <h2 className="h2 text-balanced">How KeySavvy keeps the sale safe.</h2>
            <p className="keysavvy-lede">Rizz Lending funds the loan directly to KeySavvy. KeySavvy pays the seller, pays off any lien, and handles the title.</p>
          </div>
          <div className="keysavvy-cards">
            {SAFEGUARDS.map(([title, body]) => (
              <article className="keysavvy-card" key={title}>
                <h3 className="h5">{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="keysavvy-apply" id="apply">
        <div className="keysavvy-apply__head">
          <p className="eyebrow">Application</p>
          <h2 className="h2">Get pre-qualified</h2>
        </div>
        <section className="softpull-card" aria-label="Soft credit pull">
          <p className="softpull-card__title">Pre-qualifying is a soft-pull pre-check.</p>
          <p className="softpull-card__sub">It won&apos;t affect your credit score.</p>
        </section>
        <ApplicationFrame variant="document" defaultUtms={KEYSAVVY_UTMS} />
      </section>

      <section className="keysavvy-section keysavvy-silk bg-silk">
        <div className="keysavvy-wrap max-800">
          <div className="keysavvy-head keysavvy-head--left">
            <p className="eyebrow">KeySavvy financing</p>
            <h2 className="h2">Questions on a KeySavvy deal.</h2>
          </div>
          <div className="keysavvy-faq">
            {FAQS.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="keysavvy-cta bg-flame">
        <div className="keysavvy-wrap max-800 flex flex-col align-center gap-15 text-center">
          <h2 className="h2 text-balanced">Found the car? Get pre-qualified.</h2>
          <p className="keysavvy-cta__sub">The soft-pull pre-check does not affect your credit score.</p>
          <AnchorLink className="button-3" href="#apply">
            Get pre-qualified
          </AnchorLink>
        </div>
      </section>
    </main>
  );
}
