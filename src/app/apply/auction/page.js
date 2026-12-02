import Image from 'next/image';
import Link from 'next/link';
import ApplicationFrame from '@/components/applicationFrame';
import AnchorLink from '@/components/anchorLink';
import JsonLd from '@/components/jsonLd';
import { sanityImage } from '@/lib/image';
import { linkifyContact } from '@/lib/links';
import { breadcrumbJsonLd } from '@/lib/jsonLd';

// Static, like /apply: auction partners link here directly, so the page can't
// be unpublished from Sanity. The footer stays on (it is hidden only for /apply).

const HERO_IMAGE = { asset: { url: 'https://cdn.sanity.io/images/gx0bybp7/production/c4d175a3c8f922ef571374b4ee137e4a174c3b37-7008x4672.jpg' } };
const SPLIT_IMAGE = { asset: { url: 'https://cdn.sanity.io/images/gx0bybp7/production/6b34ea102adbbec11999da66b5145320bd9d8210-2621x1748.jpg' } };
const NMLS_HREF = 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/2682279';

const DESCRIPTION = 'Rizz Lending finances exotic, luxury and collector cars bought at online and live auctions. Check your options first with a soft credit pull, then bid knowing where you stand.';

export const metadata = {
  title: 'Auction Car Financing Application',
  description: DESCRIPTION,
  alternates: { canonical: '/apply/auction' },
  openGraph: {
    url: '/apply/auction',
    title: 'Auction Car Financing Application | Rizz Lending',
    description: DESCRIPTION,
    images: [sanityImage(HERO_IMAGE, 1200)],
  },
};

const BENEFITS = [
  ['01', 'Know where you stand before you bid', 'Applying starts with a soft credit pull that won\u2019t affect your credit score. Check your options first, then bid with a clear idea of what you can borrow.'],
  ['02', 'We value the car, not the book', 'Standard lenders price a car off a year-and-mileage sheet. We start with the VIN, the option sheet and the service history, then look at comparable sales, including recent auction results.'],
  ['03', 'Online and live auctions', 'We underwrite purchases from online auctions and live auction houses, where title and inspection documentation check out.'],
  ['04', 'Private sellers and no dealer needed', 'No franchise dealer in the deal? That\u2019s fine. We finance private-party and auction purchases, so the seller doesn\u2019t need to be a dealer.'],
  ['05', 'Paperwork that keeps up with the sale', 'Talk to us before you bid, not after the hammer falls. We work through inspection, provenance and title documents with you so the paperwork moves cleanly between buyer and seller.'],
  ['06', 'Loans up to $1M+, no prepayment penalty', 'Seven-figure cars are part of the job, not an exception. And there is no prepayment penalty, so you are free to pay off your loan early without extra fees.'],
];

const STEPS = [
  ['1', 'Apply', 'Start online or ask for a call. Checking your options is a soft credit pull, so it won\u2019t affect your credit score.'],
  ['2', 'Get pre-qualified', 'We look at the borrower, the car and the loan amount. Share the VIN and the listing details and we will review the car directly.'],
  ['3', 'Bid with confidence, then we fund the win', 'Won the car? We work with you and the seller to verify inspection, provenance and title, then fund the purchase.'],
];

const FAQS = [
  ['Do you finance cars bought at auction?', 'Yes. In addition to franchise and independent dealers, we underwrite private-party sales and online or live auction purchases where title and inspection documentation check out.'],
  ['Can I apply before I win the auction?', 'Yes, and we encourage it. Talk to us before you bid, not after the hammer falls. Checking your options is a soft credit pull that won\u2019t affect your credit score. Final terms depend on the car, the borrower and the loan amount, and all loans are subject to credit approval.'],
  ['How do you value an auction car?', 'We look at the exact build specification, option sheet, provenance and service history, along with recent private and auction sales of comparable examples, rather than relying on standard retail guides.'],
  ['Do I need a dealer involved?', 'No. We finance private-party purchases as well as dealer and auction purchases.'],
  ['Is there a prepayment penalty?', 'No. You can pay off your loan early without any additional fees.'],
  ['How much can I borrow?', 'Loans go up to $1M+. The amount we can do depends on the vehicle, the borrower and the loan amount.'],
  ['Where do you lend?', 'We\u2019re expanding nationwide. Check the availability page to see where we\u2019re currently active.'],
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

export default function AuctionApplyPage() {
  return (
    <main className="auction-page">
      <JsonLd data={breadcrumbJsonLd('/apply/auction')} />
      <JsonLd data={faqJsonLd} />

      <section className="auction-hero">
        <div className="auction-hero__media">
          <Image className="auction-hero__img" src={sanityImage(HERO_IMAGE, 2000)} alt="Blue Pagani Huayra Roadster parked in front of a forested mountainside" fill priority sizes="100vw" />
        </div>
        <div className="auction-hero__scrim" />
        <div className="auction-hero__inner max-1400">
          <div className="auction-hero__copy">
            <p className="eyebrow">Auction financing</p>
            <h1 className="h1">Bid with your financing lined up.</h1>
            <p className="auction-hero__sub">Rizz Lending finances exotic, luxury and collector cars bought at online and live auctions. Check your options first with a soft credit pull, then bid knowing where you stand.</p>
            <div className="flex gap-15 flex-wrap">
              <AnchorLink className="button-1" href="#apply">Check your options</AnchorLink>
              <AnchorLink className="button-2" href="#how">How it works</AnchorLink>
            </div>
            <p className="auction-hero__fine">Checking your options is a soft credit pull. It won’t affect your credit score.</p>
          </div>
        </div>
      </section>

      <section className="auction-trust bg-carbon" aria-label="Rizz Lending at a glance">
        <div className="auction-trust__inner max-1400">
          <div className="auction-trust__item">
            <span className="auction-trust__big">$300M</span>
            <span className="auction-trust__small">credit facility behind our loans</span>
          </div>
          <div className="auction-trust__item">
            <span className="auction-trust__big">NMLS #2682279</span>
            <span className="auction-trust__small">
              Rizz Lending, LLC.{' '}
              <a className="underline" href={NMLS_HREF} target="_blank" rel="noopener noreferrer">Verify on NMLS Consumer Access</a>
            </span>
          </div>
          <div className="auction-trust__item">
            <span className="auction-trust__big">Riverton, Utah</span>
            <span className="auction-trust__small">Our team of car people</span>
          </div>
          <div className="auction-trust__item">
            <span className="auction-trust__big">
              4.9 <span className="auction-stars" aria-hidden="true">★★★★★</span>
            </span>
            <span className="auction-trust__small">on Google, from 44 ratings</span>
          </div>
        </div>
      </section>

      <section className="auction-apply" id="apply">
        <section className="softpull-card" aria-label="Soft credit pull">
          <p className="softpull-card__title">Checking your options is a soft credit pull.</p>
          <p className="softpull-card__sub">It won’t affect your credit score.</p>
        </section>
        <ApplicationFrame variant="document" />
        <p className="application-contact f-14">Questions? Call {linkifyContact('801-880-9955')}. Rizz Lending, LLC {linkifyContact('NMLS #2682279')}</p>
      </section>

      <section className="auction-section auction-silk bg-silk">
        <div className="auction-wrap max-1300">
          <div className="auction-head">
            <p className="eyebrow">Why finance with Rizz</p>
            <h2 className="h2 text-balanced">A lender that understands the auction block.</h2>
            <p className="auction-lede">Most lenders see a used car and a mileage number. We see the spec, the history and the sale it’s coming from.</p>
          </div>
          <div className="auction-cards">
            {BENEFITS.map(([num, title, body]) => (
              <article className="auction-card" key={num}>
                <span className="marker">{num}</span>
                <h3 className="h5">{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="auction-section auction-on-dark bg-midnight" id="how">
        <div className="auction-wrap max-1300">
          <div className="auction-head">
            <p className="eyebrow">How it works</p>
            <h2 className="h2 text-balanced">Three steps from watching the lot to owning the car.</h2>
          </div>
          <div className="auction-steps">
            {STEPS.map(([num, title, body]) => (
              <div className="auction-step" key={num}>
                <span className="auction-step__num">{num}</span>
                <h3 className="h5">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <AnchorLink className="button-1" href="#apply">Check your options</AnchorLink>
          </div>
          <p className="auction-fine">Pre-qualification is not a commitment to lend. All loans are subject to credit approval, vehicle eligibility and documentation.</p>
        </div>
      </section>

      <section className="auction-section auction-on-dark bg-carbon">
        <div className="auction-wrap max-1300 auction-split">
          <div className="auction-split__media">
            <Image className="auction-split__img" src={sanityImage(SPLIT_IMAGE, 1400)} alt="White Porsche 918 Spyder driving on a wet mountain road" fill sizes="(max-width: 900px) 100vw, 640px" />
          </div>
          <div className="auction-split__copy">
            <p className="eyebrow">What we finance</p>
            <h2 className="h3">The cars that show up on the auction block.</h2>
            <p>Exotic, luxury, collector and hypercar. We specialize in Ferrari, Lamborghini, Porsche, McLaren, Bentley, Aston Martin, Rolls-Royce, Bugatti, Pagani and Koenigsegg, and review select other exotic and luxury models case by case.</p>
            <p>Not sure your car fits? Share the VIN, trim and mileage and we will take a look.</p>
            <ul className="auction-list">
              <li>Vehicles are for personal use. Rentals, car-sharing and vehicles used for hire do not qualify.</li>
              <li>An LLC or trust can finance the car, but the borrower must co-sign the loan.</li>
            </ul>
            <div className="flex gap-15 flex-wrap">
              <AnchorLink className="button-1" href="#apply">Check your options</AnchorLink>
              <Link className="button-2" href="/vehicles">See the marques</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="auction-section auction-silk bg-silk">
        <div className="auction-wrap max-800">
          <div className="auction-head auction-head--left">
            <p className="eyebrow">Auction financing FAQ</p>
            <h2 className="h2">Frequently asked.</h2>
          </div>
          <div className="auction-faq">
            {FAQS.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>
                  {question === 'Where do you lend?' ? (
                    <>
                      We’re expanding nationwide. Check the <Link className="underline" href="/check-availability">availability page</Link> to see where we’re currently active.
                    </>
                  ) : (
                    answer
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="auction-cta bg-flame">
        <div className="auction-wrap max-800 flex flex-col align-center gap-15 text-center">
          <h2 className="h2 text-balanced">Found the car? Check your options first.</h2>
          <p className="auction-cta__sub">A soft credit pull won’t affect your credit score.</p>
          <AnchorLink className="button-3" href="#apply">Check your options</AnchorLink>
        </div>
      </section>
    </main>
  );
}
