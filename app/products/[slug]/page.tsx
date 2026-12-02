import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import StructuredData from '../../../components/StructuredData';
import ProductEnquiry from '../../../components/ProductEnquiry';
import Product3D from '../../../components/Product3D';
import ProductVariants from '../../../components/ProductVariants';
import LiquidBagSpecifications from '../../../components/LiquidBagSpecifications';
import PanelFilterSpecifications from '../../../components/PanelFilterSpecifications';
import { resourceForProduct } from '../../../lib/buyer-resources';
import { productLandings, type LandingSection } from '../../../lib/product-landings';
import { baseProductSlugByLandingSlug, productHref } from '../../../lib/product-routes';
import { productPresentation } from '../../../lib/product-presentation';
import { productDetails, type ProductDetails } from '../../../lib/product-details';
import { products, toSlug } from '../../../lib/products';
import { pageMetadata, breadcrumb, faqPageSchema, productSchema, webPageSchema } from '../../../lib/seo';
export function generateStaticParams(){return [...products.map(p=>({slug:p.slug})),...Object.keys(productLandings).map(slug=>({slug}))]}
const productSeo:Record<string,{title:string;description:string}>={
 'panel-filter':{title:'Panel Filter Manufacturer in India | HVAC & Railway | PARK',description:'PARK makes synthetic nonwoven panel air filters for HVAC, railway ventilation, cleanrooms and commercial buildings. Choose listed metal or plastic frames and standard or special sizes.'},
 'pocket-filter':{title:'HVAC Pocket Filter Manufacturer in India | PARK',description:'PARK pocket filters serve HVAC air handling units, hospitals, laboratories, paint booths and industrial ventilation. Review the media, frame, dimensions and airflow for your application.'},
 'hepa-filter':{title:'HEPA Filter Manufacturer in India | Cleanroom Filters | PARK',description:'PARK HEPA filters list E10–U15 grades with EN 1822 and ISO 29463 references. Discuss the selected grade, dimensions, seal and airflow for your controlled-air application.'},
 'cabin-air-filter':{title:'Cabin Air Filter Manufacturer in India | PARK',description:'Compare particulate, activated carbon, fine-dust PM2.5, bio-functional and HEPA cabin air filter options for passenger vehicles. Share your vehicle fitment and requirement.'},
 'engine-air-filter':{title:'Engine Air Filter Manufacturer in India | PARK',description:'PARK engine air filters include synthetic nonwoven options for two-wheelers and cellulose options for passenger cars. Discuss standard or special sizes and catalogue grades.'},
 'battery-air-filter':{title:'EV & Hybrid Battery Cooling Air Filters | Park Nonwoven',description:'Synthetic EV and hybrid battery cooling air filters with ISO 16890 grade options and PET fabric frames. Send airflow, dimensions and grade for OEM review.'},
 'car-purifier-filter':{title:'Car Air Purifier Filters for Console Units | PARK',description:'Explore particulate and activated carbon filters for in-car console air purifiers. Confirm the purifier format, PET fabric frame option and dimensions before specification.'},
 'filter-mats':{title:'Paint Booth Filter Media & Nonwoven Air Filter Mats | PARK',description:'PARK PET/PES nonwoven air filter mats support paint booths, railway ventilation and control cabinets. Ask about listed roll or customer-specific cut options.'},
 'ceiling-filter':{title:'Paint Booth Filter Media in India | Ceiling Filters | PARK',description:'PARK synthetic PET/PES ceiling filter media is listed for paint booths, spray booths and paint-drying systems. Compare roll goods or custom cuts and confirm grade and fit.'},
 'bag-filter':{title:'Industrial Bag Filter Manufacturer in India | PARK',description:'Industrial dust collector filter bags for cement, mining, metals, power and chemical processes. Send collector dimensions and operating conditions for an RFQ.'},
 'cartridge-filter':{title:'Dust Collector Filter Media & Cartridge Filters | PARK',description:'PARK cartridge filters serve industrial dust collection and high-dust-load applications. Discuss the filter media, dimensions, seal, cleaning arrangement and collector fit.'},
 'liquid-filter':{title:'Liquid Bag Filter Manufacturer in India | PARK',description:'PARK polypropylene liquid bag filters support suspended-particle removal in process water, coolants, wastewater, food and pharmaceutical applications. Check micron rating and housing fit.'},
 'swimming-pool-filter':{title:'Swimming Pool Filter Options | PARK Filtration',description:'Discuss swimming pool filter options and confirm media, system fit and product specifications for your pool filtration setup with PARK.'},
};
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const landing=productLandings[slug];
 const baseSlug=landing?baseProductSlugByLandingSlug[slug]:slug;
 const p=products.find(p=>p.slug===baseSlug);
 const seo=productSeo[slug];
 if(!p)return {title:'Product not found',robots:{index:false}};
 const metadata=pageMetadata(landing?.title??seo?.title??p.name+' | PARK Filtration',landing?.description??seo?.description??p.description,'/products/'+slug,'/images/'+p.image+'.webp');
 return metadata;
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(slug==='bag-filter')permanentRedirect('/products/industrial-bag-filters');
 const landing=productLandings[slug];
 const productSlug=landing ? baseProductSlugByLandingSlug[slug] : slug;
 const p=products.find(p=>p.slug===productSlug);if(!p)notFound();
 const presentation=productPresentation[productSlug];
 const bagFilterExplanation:ProductDetails={
  definition:'Industrial bag filters capture particulate from process air in dust-collection systems. Confirm the collector connection, bag dimensions and support arrangement against the equipment drawing.',
  operation:'Dust-bearing air passes through the installed bag as the collection system operates. The bag and its mounting need to match the collector and the process conditions.',
  benefits:[
   {title:'Industrial dust collection',text:'Listed for process-air dust collection in heavy-duty industrial applications.'},
   {title:'Standard and special sizes',text:'Share the required dimensions and collector drawing to confirm the requested format.'},
   {title:'Collector-specific fit',text:'Confirm attachment, support and operating conditions for the installed equipment.'},
  ],
  selection:['Share the collector model, existing bag reference and drawing.','Provide bag dimensions, attachment and support details.','Describe dust, process conditions, airflow and cleaning arrangement.','Confirm the selected bag configuration against the collector before approval.'],
  question:'What are industrial bag filters used for?',
  answer:'Industrial bag filters capture airborne dust from process air in industrial dust-collection systems. PARK lists them for cement, steel and metal, power, mining, pharmaceutical and chemical applications.',
 };
 const explanation=slug==='industrial-bag-filters'?bagFilterExplanation:productDetails[productSlug];
 const buyingGuide=resourceForProduct(productSlug);
 const related=products.filter(item=>item.slug!==productSlug && item.categories.some(c=>p.categories.includes(c))).slice(0,3);
 const faqItems=slug==='industrial-bag-filters' ? [
  {question:'What are industrial bag filters used for?',answer:'They capture airborne dust from process air in industrial dust-collection systems. PARK lists them for cement, steel and metal, power, mining, pharmaceutical and chemical applications.'},
  {question:'Can I request a special bag size?',answer:'Standard and special sizes are listed. Send the existing bag reference, dimensions and collector drawing so the required format can be checked.'},
  {question:'What should I include in a bag-filter enquiry?',answer:'Include the collector model, bag dimensions, attachment and support details, process conditions, cleaning arrangement and required quantity.'},
 ] : slug==='battery-air-filter' ? [
  {question:'Which EV or hybrid battery systems need a cooling-air filter?',answer:'The catalogue describes filters for hybrid and electric vehicle battery cooling-air paths. Confirm that the vehicle uses a filtered air-cooling system and check the filter location and fit against the OEM design.'},
  {question:'Which filtration grades are listed for PARK battery cooling air filters?',answer:'The catalogue lists ISO Coarse 75%, ePM10 55% and 70%, ePM2.5 65%, ePM1 70% and 80%, plus EN 779 references G4, M5, M6, F7, F8 and F9. Confirm the selected grade with product-specific data.'},
  {question:'Are hydrophobic media or flame-retardant ratings available?',answer:'The supplied catalogue does not specify hydrophobic media, UL 94, FMVSS 302 or another flame-retardancy rating for this filter. Include required tests and ratings in the OEM enquiry for confirmation.'},
  {question:'What should an EV battery-filter RFQ include?',answer:'Send the vehicle or battery-module reference, housing drawing, required airflow and allowable pressure drop, target particle class, frame details, operating conditions and planned quantity. Request validation data for the selected assembly.'},
 ] : landing?.faqs??[
  {question:explanation.question,answer:explanation.answer},
  {question:'Can I request a custom size?',answer:productSlug==='swimming-pool-filter'?'Send the housing dimensions and pool-system details so the team can confirm available formats.':'The catalogue lists standard or customer-specific formats. Share the filter dimensions and system details to confirm availability.'},
  {question:'What information should I include in my enquiry?',answer:'Include the application, existing filter dimensions, required media or grade, operating conditions and estimated quantity. Attach an existing drawing or specification when available.'},
 ];
 const specifications=(landing
  ? landing.specifications.map(([label,value])=>({label,value}))
  : p.specifications??[]
 ).filter(specification=>! /\[(?:INSERT|CONFIRM)\b/i.test(specification.value))
  .filter(specification=>slug!=='industrial-bag-filters'||! /media|material|ring|frame/i.test(specification.label));
 const applications=landing?.applications??p.applications;
 const guideLinks=[...(landing?.resources??[]),...(buyingGuide?[{label:buyingGuide.title,href:'/resources/'+buyingGuide.slug}]:[])]
  .filter((resource,index,resources)=>resources.findIndex(item=>item.href===resource.href)===index);
 const pageTitle=slug==='industrial-bag-filters'?p.name:slug==='battery-air-filter'?'EV & Hybrid Battery Cooling Air Filters & Pack Ventilation Media':slug==='cartridge-filter'?'Industrial Dust Collector Cartridge Filters Manufacturer in India':landing?.h1??p.name;
 const pageDescription=landing?.description??p.description;
 const pageIntro=landing?.intro??presentation.context;
 const productContentSections:LandingSection[]=slug==='industrial-bag-filters' ? [
  {title:'Industrial bag filters for dust collection',paragraphs:['Industrial bag filters separate particulate matter from process air in a bag filter dust collector. The bag, attachment, support and cleaning arrangement must match the collector. PARK lists this family for cement plants, steel and foundries, power generation, chemical and pharmaceutical processing, mining, food, woodworking, material handling and paint or coating applications.']},
  {title:'Match size and mounting to the collector',paragraphs:['The catalogue lists standard and special sizes. A replacement needs to match the tube sheet, bag support arrangement, bag length, attachment and sealing interface. Provide the collector make and model, existing part number, drawing and measured dimensions.','No universal dimensions or tolerance schedule is published. Use the collector drawing to specify bag diameter, length and attachment details, then verify fit before approval.']},
  {title:'Prepare a pulse-jet, boiler or cement-plant enquiry',paragraphs:['Useful technical inputs include dust composition, particle characteristics, moisture exposure, normal and peak process temperature, chemical exposure, airflow, cleaning method and operating cycle. These are enquiry requirements, not published performance limits.','For a pulse-jet or boiler enquiry, include the collector drawing, cleaning sequence, normal and peak temperature, dust composition and any chemical or moisture exposure. The catalogue does not confirm a universal pulse-jet configuration or boiler operating limit.']},
 ] : landing?.sections??[];
 const directAnswer=slug==='panel-filters'
  ? {question:'How do AHU pre-filters and pleated panel filters work?',answer:'AHU pre-filters and pleated panel filters capture airborne particles ahead of HVAC coils and downstream pocket or HEPA stages. PARK lists synthetic nonwoven media, EN 779 G4 through F9 and ISO 16890 options, with metal or plastic frames. Confirm grade, size, airflow and installation fit.'}
  : slug==='industrial-bag-filters'
   ? {question:'What are industrial bag filters used for?',answer:'Industrial bag filters capture airborne dust from process air in industrial dust-collection systems. PARK lists them for cement, steel and metal, power, mining, pharmaceutical and chemical applications.'}
   : slug==='liquid-bag-filters'
    ? {question:'What are industrial liquid bag filters?',answer:'Industrial liquid bag filters use polypropylene media to capture suspended solids as liquid flows through a housing. PARK lists 1.5, 2.5, 7.5, 10 and 34 µm options, customer-specific sizes, and polypropylene or stainless-steel sealing rings. Specify fluid, housing fit, required flow and temperature before quotation.'}
    : slug==='pocket-filters'
     ? {question:'What are industrial pocket air filters used for?',answer:'Industrial pocket air filters capture dust and airborne particles in HVAC air handling units, paint booths, hospitals and laboratories. PARK lists synthetic media, EN 779 classes G4 through F9, and ISO 16890 options from ISO Coarse 75% to ePM1 80%. Confirm grade, frame, dimensions and airflow for each installation.'}
     : slug==='battery-air-filter'
      ? {question:'Why filter EV battery cooling air?',answer:'An air-cooled hybrid or EV battery system uses a filter to limit dust and debris entering the cooling-air path. PARK lists synthetic media, PET fabric frame options and ISO 16890 grades for this application. Engineers should confirm particle class, airflow resistance, envelope dimensions and fit against the vehicle’s thermal-management design.'}
      : {question:explanation.question,answer:explanation.answer};
 const ctaLabel=slug==='industrial-bag-filters'?'Submit Baghouse Specification / RFQ':slug==='pocket-filters'?'Request cross-reference quote / sample':'Discuss your requirement';
 const productJsonLd=slug==='industrial-bag-filters'
  ? productSchema(p,'/products/'+slug,{includeMaterial:false,description:pageDescription})
  : productSchema(p,'/products/'+slug);
 return <><Header/><main id="main-content" className="section detail-page"><nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{p.name}</span></nav>
 <div className="product-top-layout"><section className="product-first-view" aria-label={p.name+" product viewer"}><Product3D slug={p.slug} name={p.name} image={p.image}/></section>
 <section className="product-introduction" aria-labelledby="product-title"><div className="product-introduction-copy">
  <span className="eyebrow">{p.categories[0].toUpperCase()} FILTRATION</span>
  <h1 id="product-title">{pageTitle}</h1>
  <div className="pocket-direct-answer"><h2>{directAnswer.question}</h2><p>{directAnswer.answer}</p></div>
  <p className="product-introduction-context">{pageIntro}</p>
  <Link href="#product-enquiry" className="button small">{ctaLabel} <ArrowUpRight size={16}/></Link>
 </div></section>
 </div>
 {slug==='industrial-bag-filters'&&<section className="pocket-reference-section" aria-labelledby="bag-filter-specifications-title"><h2 id="bag-filter-specifications-title">Industrial bag-filter details for RFQs</h2><p>Share the collector drawing and operating conditions so PARK can check the requested bag format against the installation.</p><div className="product-landing-table-scroll"><table><caption>Confirmed industrial bag-filter details and information to provide</caption><tbody><tr><th scope="row">Sizes</th><td>Standard and special sizes on request.</td></tr><tr><th scope="row">Applications</th><td>{applications.join(', ')}</td></tr><tr><th scope="row">Collector fit</th><td>Provide the collector model, current bag reference, dimensions, attachment and support details.</td></tr><tr><th scope="row">Process conditions</th><td>Include dust, operating conditions, airflow and cleaning arrangement for review.</td></tr></tbody></table></div><p>Read the <Link href="/resources/dust-collector-filter-bag-selection">dust-collector bag selection guide</Link> or compare <Link href="/resources/bag-vs-cartridge-dust-collection">bag and cartridge dust collection</Link>.</p><Link className="button small" href="/contact">Submit Baghouse Specification / RFQ <ArrowUpRight size={16}/></Link></section>}
 {slug==='pocket-filters'&&<section className="pocket-reference-section" aria-labelledby="pocket-reference-title"><h2 id="pocket-reference-title">Pocket filter grades and OEM reference check</h2><p>PARK’s catalogue does not verify the listed OEM codes as equivalent products. Use the table to collect the missing details for a fit and grade review; request pressure-drop data for the quoted filter at your design airflow.</p><div className="product-landing-table-scroll"><table><caption>PARK pocket-filter catalogue options and buyer-supplied reference codes</caption><thead><tr><th scope="col">Buyer reference series</th><th scope="col">PARK filtration class</th><th scope="col">Initial pressure drop (Pa)</th><th scope="col">Media material</th><th scope="col">Frame options</th></tr></thead><tbody>{['PFA / PFAH','HV2 / HV3 / HVL','LHF / PBRH / HXA'].map(series=><tr key={series}><th scope="row">{series}<small>Equivalence unconfirmed</small></th><td>Catalogue options: G4, M5, M6, F7, F8, F9; code-specific class to confirm</td><td>Not published; request product-specific data</td><td>Synthetic filtration media; exact construction to confirm</td><td>Metal or plastic; exact frame material to confirm</td></tr>)}</tbody></table></div><p>See PARK’s <Link href="/filtration-media">nonwoven filtration media</Link> and <Link href="/resources/paint-booth-filter-guide">paint booth filter guide</Link> when preparing your specification.</p></section>}
 {slug==='battery-air-filter'&&<section className="pocket-reference-section battery-reference-section" aria-labelledby="battery-reference-title"><h2 id="battery-reference-title">Battery cooling-air filter specifications</h2><p>Use the catalogue options below to begin an OEM enquiry. Confirm environmental, safety and airflow requirements against the selected vehicle assembly.</p><div className="product-landing-table-scroll"><table><caption>Catalogue-listed battery air filter options and details requiring validation</caption><tbody><tr><th scope="row">Media type</th><td>Synthetic material; polyester, polypropylene and hydrophobic treatment are not specified for this filter.</td></tr><tr><th scope="row">Efficiency rating</th><td>ISO Coarse 75%; ePM10 55% / 70%; ePM2.5 65%; ePM1 70% / 80%. EN 779 G4, M5, M6, F7, F8 and F9 also listed. No MERV rating stated.</td></tr><tr><th scope="row">Flame retardancy</th><td>No UL 94 V-0 or FMVSS 302 rating stated; request test evidence if required.</td></tr><tr><th scope="row">Operating temperature</th><td>No temperature range stated; confirm limits for the selected assembly.</td></tr><tr><th scope="row">Geometry and frame</th><td>Standard sizes and special sizes on request; PET fabric frame option. Die-cut or pleated construction requires confirmation.</td></tr></tbody></table></div><p>Review the <Link href="/resources/hybrid-ev-battery-cooling-air-filter-selection-guide">EV battery cooling-air filter selection guide</Link> and PARK’s <Link href="/industries/mobility">mobility filtration range</Link> when preparing your RFQ.</p></section>}
 {slug==='cartridge-filter'&&<section className="pocket-reference-section cartridge-reference-section" aria-labelledby="cartridge-reference-title"><h2 id="cartridge-reference-title">Industrial cartridge filter specifications</h2><p>The PARK catalogue lists media and size options for cartridge filters. Confirm the selected medium, end-cap assembly and test data against the dust collector before ordering.</p><div className="product-landing-table-scroll"><table><caption>PARK cartridge filter catalogue options and details to confirm</caption><tbody><tr><th scope="row">Media options</th><td>PET/polyester, PPS, PTFE, glass fibre, aramid, polypropylene, homopolymer acrylic and P84 are listed. Spunbond construction, PTFE membrane, antistatic aluminized treatment and cellulose blend are not specified.</td></tr><tr><th scope="row">Micron rating</th><td>No 0.3–5 µm rating or cartridge-specific efficiency test data is provided; request the selected assembly’s report.</td></tr><tr><th scope="row">End-cap styles</th><td>Metal or plastic ring/frame options are listed. Open/open, open/closed and twist-lock configurations require confirmation against the collector drawing.</td></tr><tr><th scope="row">Industries</th><td>Catalogue applications include cement, pharmaceutical and chemical processing, steel and metal industries, plus paint and coating. Confirm powder-coating suitability for the selected dust stream.</td></tr><tr><th scope="row">Size and operating conditions</th><td>Standard or special sizes on request. Provide dimensions, dust load, process temperature, airflow and cleaning method for review.</td></tr></tbody></table></div><p>Compare <Link href="/resources/bag-vs-cartridge-dust-collection">bag and cartridge dust collection</Link> or <Link href="/resources/dust-collector-filter-bag-selection">industrial bag-filter selection</Link> before requesting a quotation.</p></section>}
 {slug==='liquid-bag-filters'&&<LiquidBagSpecifications/>}
 {slug==='panel-filters'&&<PanelFilterSpecifications/>}
 {explanation.variants ? <ProductVariants key={p.slug} variants={explanation.variants}/> : p.variants && <section className="application-box" id="product-variants"><h2>Available variants</h2><div className="application-tags">{p.variants.map(v=><span key={v}>{v}</span>)}</div></section>}
 <ProductVariants key={p.slug+"-related"} id="related-products" heading="Related filtration products" related variants={related.map(r=>({name:r.name,image:r.image,explanation:r.description,href:productHref(r.slug)}))}/>
 <nav className="product-page-nav" aria-label="Product page sections"><a href="#understand-product">The solution</a><a href="#product-range">Product overview</a>{(explanation.variants || p.variants)&&<a href="#product-variants">Media options</a>}<a href="#technical-options">Technical options</a><a href="#product-applications">Applications</a><a href="#product-enquiry">Contact our team</a></nav>
 <section className="product-explanation" id="understand-product"><div className="explanation-columns"><div><h2>What is this filter?</h2><p>{explanation.definition}</p></div><div><h2>How it works</h2><p>{explanation.operation}</p></div></div><div className="product-benefit-grid">{explanation.benefits.map((b,index)=><article key={b.title}><span>0{index+1}</span><h3>{b.title}</h3><p>{b.text}</p></article>)}</div>
 {productContentSections.length>0&&<div className="explanation-columns">{productContentSections.map(section=><div key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.paragraphLinks?.map(link=><p key={link.href}>{link.before}<Link href={link.href}>{link.label}</Link>{link.after}</p>)}</div>)}</div>}
 </section>
 <section className="product-range-section product-spec-sheet" id="product-range" aria-labelledby="product-overview-title">
 <div className="product-sheet-header"><div><span className="eyebrow">PRODUCT OVERVIEW</span><h2 id="product-overview-title">{p.name}</h2><p>{p.description}</p></div><Link href="#product-enquiry" className="button">Discuss this filter <ArrowUpRight size={18}/></Link></div>
 <div className="product-sheet-row"><h3>{slug==='industrial-bag-filters'?'Product configuration':'Material'}</h3><p>{p.material}</p></div>
 <div className="product-sheet-row"><h3>Features &amp; options</h3><ul className="product-sheet-features">{p.features.map(f=><li key={f}><span><Check size={15}/></span>{f}</li>)}</ul></div>
 <div className="product-sheet-row"><h3>Industries</h3><div className="product-sheet-industries">{p.categories.map(c=><Link key={c} href={'/industries/'+toSlug(c)}>{c}<ArrowUpRight size={14}/></Link>)}</div></div>
 </section>



 <section className="specifications" id="technical-options"><div className="eyebrow">PRODUCT SPECIFICATIONS</div><h2>Technical options</h2>{specifications.length ? <dl>{specifications.map(s=><div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl> : <p>Request confirmation of the selected filter material, dimensions, grade and operating conditions. Send your equipment model and application details for technical confirmation.</p>}<p className="spec-note">Ranges are listed in the supplied PARK product catalogue and describe available options, rather than a single filter specification. Confirm the selected grade, dimensions, test report and operating conditions before ordering. EN 779 references are retained as catalogue terminology.</p></section>
 <section className="application-box" id="product-applications"><div className="eyebrow">DESIGNED FOR YOUR APPLICATION</div><h2>Where it works</h2><div className="application-tags">{applications.map(a=><span key={a}>{a}</span>)}</div><p>Final media grade, dimensions and performance specifications are selected for the application. For liquids, confirm chemical compatibility, temperature, flow rate and the required particle rating. For air systems, confirm airflow, pressure drop and installation fit.</p></section>
 <section className="product-selection"><div><div className="eyebrow">BEFORE YOU SELECT</div><h2>Specify with confidence.</h2><Link href="/resources/filter-selection" className="underlined-link">Read the filter selection guide <ArrowUpRight size={16}/></Link>{landing?.ctaHeading&&<><h3>{landing.ctaHeading}</h3><p>{landing.ctaText}</p></>}</div><ol>{explanation.selection.map(item=><li key={item}>{item}</li>)}</ol></section>{guideLinks.map(guide=><Link className="product-reading-link" key={guide.href} href={guide.href}>{guide.label}<ArrowUpRight size={16}/></Link>)}
 <section className="product-faq"><h2>Before you enquire</h2>{faqItems.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
 <ProductEnquiry product={p.name} variants={explanation.variants?.map(v=>v.name)||p.variants}/>


 </main><StructuredData data={breadcrumb([{name:'Home',path:'/'},{name:'Products',path:'/products'},{name:p.name,path:'/products/'+slug}])}/><StructuredData data={webPageSchema(pageTitle,pageDescription,'/products/'+slug)}/><StructuredData data={productJsonLd}/><StructuredData data={faqPageSchema(faqItems)}/><Footer/></>;
}
