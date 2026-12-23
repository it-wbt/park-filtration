import Link from 'next/link';
import MediaProcessFilm from '../../components/MediaProcessFilm';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import MediaExplorer from '../../components/MediaExplorer';
import MediaArchitecture from '../../components/MediaArchitecture';
import StructuredData from '../../components/StructuredData';
import { breadcrumb, faqPageSchema, filtrationMediaCollectionSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(
  'Nonwoven Filter Media Manufacturer India | Synthetic HVAC & Dust Media',
  'B2B manufacturer of nonwoven media and industrial filters for HVAC and dust collection, plus automotive OEM filters. Ask about media formats and product fit.',
  '/filtration-media',
);

const groups = [
  { name: 'Materials listed for nonwoven filtration media', items: [
    ['PET / polyester', 'PET or polyester is listed in PARK’s nonwoven filtration media range and in several finished filter families. Share the intended air-filter application, grade and format so the construction can be confirmed.'],
    ['PP / polypropylene', 'Polypropylene is listed for nonwoven media and for PARK liquid bag filters. A liquid-bag application does not by itself confirm a raw media-roll format; include the intended product and process in your enquiry.'],
    ['Glass fibre', 'Glass fibre is listed in the filtration media range. The HEPA product information specifies borosilicate micro-glass fibres with synthetic components. Confirm the selected construction and finished-filter application.'],
    ['Activated carbon', 'Activated carbon is listed in PARK vehicle filtration options for adsorption functions addressing certain gases and odours. Confirm the target application and supporting product information; do not infer universal gas-removal performance.'],
  ]},
  { name: 'Nonwoven processes', items: [
    ['Spunlaid', 'Spunlaid is one of the nonwoven processes listed by PARK. Share the required structure and finished-filter purpose to confirm how the listed process relates to your specification.'],
    ['Meltblown', 'Meltblown is included among the listed nonwoven filtration technologies. Request confirmation of the available grade, construction and product format for the application under review.'],
    ['Needle punch', 'Needle punching is a listed process. Describe the intended filtration stage, media construction and operating conditions when discussing a suitable nonwoven option.'],
    ['Thermo bonding', 'Thermo bonding is included in the listed process range. The exact combination of material, structure and final format should be confirmed against the product requirement.'],
  ]},
];

const faqs = [
  { question: 'What is filter media in air filtration?', answer: 'Filter media is the material that air passes through to retain particles; some products can also include a separate adsorption function, such as activated carbon. The selected grade, construction and finished-filter format should match the system requirement.' },
  { question: 'Which fabric is used in industrial air filters?', answer: 'PARK lists synthetic nonwoven media and materials including polyester (PET), polypropylene (PP) and glass fibre across its range. Material and fabric format vary by product family, so confirm whether the requirement is a finished filter, filter mat, roll or cut piece.' },
  { question: 'Which polymers and fibres are listed for PARK filtration media?', answer: 'PARK’s supplied media information lists PET or polyester, polypropylene, glass fibre and activated carbon. PPS, PTFE and aramid are listed for industrial bag-filter products; confirm whether any of those are available as raw media rolls before specifying that format.' },
  { question: 'Can PARK supply air or liquid filter media in rolls?', answer: 'The product catalogue lists roll goods or customer-specific cuts for filter mats and ceiling filters. It does not publish a universal raw-media roll programme or roll-width schedule for every material. Share the material, application and requested format for confirmation.' },
  { question: 'What GSM and roll widths are available?', answer: 'Share the fabric weight in GSM and the roll width your equipment needs. PARK can check available options for the material and construction you specify.' },
  { question: 'Are PPS, meta-aramid and PTFE available as generic filter-media rolls?', answer: 'The catalogue lists PPS, PTFE and aramid among industrial bag-filter media options. It does not identify meta-aramid or confirm those materials as generic raw-media rolls. Confirm the material designation and supply format for your specific requirement.' },
];

export default function MediaPage() {
  return <>
    <Header />
    <main id="main-content">
      <section className="section media-page-intro">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Filtration media</span></nav>
        <div className="eyebrow">NONWOVEN FILTER MEDIA FOR B2B APPLICATIONS</div>
        <h1>Nonwoven Filter Media Manufacturer in India</h1>
        <p className="lead">PARK manufactures nonwoven filtration media for industrial filter applications. Filter media is the material that captures or adsorbs the target contaminant; the required air filter material and format depend on the finished filter and system. The catalogue lists Polyester (PET, polyethylene terephthalate), Polypropylene (PP), glass fibre and activated carbon, alongside processes including spunlaid, meltblown, needle punch and thermo bonding. Finished filters serve HVAC, dust collection, liquid filtration and mobility applications. Share the construction, grade, dimensions and end use for an OEM (original equipment manufacturer) review.</p>
        <p>For a nonwoven filter fabric, air filter cloth or dust filter cloth enquiry, give the application, fabric weight (GSM), width, grade and required supply format. PARK offers roll goods and custom cuts for <Link href="/products/filter-mats">pre-filter mats</Link> and <Link href="/products/ceiling-filter">paint booth ceiling filters</Link>; confirm whether a requested non-woven filter fabric or roll format is available for the selected material.</p>
        <div className="media-path"><span>Fibre / polymer</span><b aria-hidden="true">→</b><span>Nonwoven process</span><b aria-hidden="true">→</b><span>Media construction</span><b aria-hidden="true">→</b><span>Finished filter</span></div>
      </section>
      <section className="section media-specifications" aria-labelledby="media-applications-title">
        <h2 id="media-applications-title">Nonwoven media processes and application scope</h2>
        <p>The catalogue lists these processes and finished-filter applications. It does not assign each process to every application below; confirm the material, construction and supply format for the selected product.</p>
        <div className="media-table-scroll" role="region" aria-label="Nonwoven processes and application scope" tabIndex={0}>
          <table><thead><tr><th scope="col">Catalogue-listed process or material</th><th scope="col">Finished-filter application scope</th><th scope="col">Specification to confirm</th></tr></thead><tbody>
            <tr><th scope="row">Spunlaid, meltblown, needle punch and thermo bonding</th><td>HVAC panel and pocket filters; confirm the exact process used for the selected filter.</td><td>Media grade, construction, dimensions and airflow data.</td></tr>
            <tr><th scope="row">PET / polyester; PP / polypropylene; glass fibre</th><td>Industrial air filtration and selected dust-collection products; material availability varies by product family.</td><td>Product family, required media, grade and collector fit.</td></tr>
            <tr><th scope="row">Catalogue-listed mobility filters</th><td>Automotive cabin, engine intake and battery cooling air; product configurations are listed separately from generic media rolls.</td><td>Vehicle or module drawing, filter stage, grade and requested format.</td></tr>
            <tr><th scope="row">Liquid filtration products</th><td>Process-liquid bag filters are listed as finished products; the catalogue does not establish a generic liquid-media roll programme.</td><td>Fluid, particle rating, flow, housing and sealing-ring details.</td></tr>
          </tbody></table>
        </div>
      </section>
      <MediaProcessFilm />
      <MediaArchitecture />
      <MediaExplorer />
      <section className="section media-library">
        <h2>Materials and processes listed by PARK</h2>
        <p>Filter-media selection starts with the target particle or contaminant, airflow or liquid flow, system conditions and finished-filter format. The entries below identify catalogue scope. They do not imply that every material or process is available in every grade, roll width or filter family.</p>
        {groups.map((group) => <section key={group.name}>
          <h3>{group.name}</h3>
          <div className="media-library-grid">{group.items.map(([name, text]) => <details key={name} id={'media-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}>
            <summary>{name}<span aria-hidden="true">+</span></summary><p>{text}</p>
          </details>)}</div>
        </section>)}
        <div className="media-library-cta"><h3>Specify the media and finished format</h3><p>Tell PARK what you are filtering and whether you need roll media, cut pads or a finished filter. Share the existing drawing or specification if you have one.</p><Link href="/#contact" className="button">Discuss filtration media with PARK →</Link></div>
      </section>
      <section className="section media-specifications" aria-labelledby="media-spec-title">
        <span className="eyebrow">MEDIA SPECIFICATION CHECKLIST</span>
        <h2 id="media-spec-title">What to include in your media enquiry</h2>
        <div className="media-table-scroll" role="region" aria-label="Nonwoven filtration media specification table" tabIndex={0}>
          <table><thead><tr><th scope="col">Specification</th><th scope="col">What to share</th></tr></thead><tbody>
            <tr><th scope="row">Material and construction</th><td>Share the required fibre or polymer, such as polyester, polypropylene or glass fibre. Include the media grade or existing part reference if you have it.</td></tr>
            <tr><th scope="row">Industrial bag filters</th><td>Share the bag drawing, dust type and operating temperature. Include the specified material if your drawing calls for PPS, PTFE or aramid.</td></tr>
            <tr><th scope="row">Nonwoven process and fabric weight</th><td>Include the specified process, fabric weight in GSM and thickness if your drawing calls for them.</td></tr>
            <tr><th scope="row">Roll or cut size</th><td>For filter mats or ceiling filter media, give the roll width and length or the dimensions of each cut piece.</td></tr>
            <tr><th scope="row">Airflow and pressure drop</th><td>Share the design airflow, allowable pressure drop and any required test standard or report.</td></tr>
          </tbody></table>
        </div>
      </section>
      <section className="section media-faq" aria-labelledby="media-faq-title">
        <span className="eyebrow">BUYER QUESTIONS</span><h2 id="media-faq-title">Nonwoven filter-media FAQs</h2>
        {faqs.map((faq, index) => <details key={faq.question} open={index === 0}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>
      <section className="section media-related-links"><h2>Explore related product pages</h2><div><Link href="/products/pocket-filters">Pocket filters</Link><Link href="/products/hepa-filters">HEPA filters</Link><Link href="/products/cabin-air-filters">Cabin air filters</Link><Link href="/products/industrial-bag-filters">Dust collector bag filters</Link><Link href="/products/liquid-bag-filters">Liquid bag filters</Link><Link href="/industries/mobility">Mobility filtration</Link><Link href="/contact">OEM media enquiry</Link></div></section>
    </main>
    <StructuredData data={filtrationMediaCollectionSchema()} />
    <StructuredData data={faqPageSchema(faqs)} />
    <StructuredData data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Filtration media', path: '/filtration-media' }])} />
    <Footer />
  </>;
}
