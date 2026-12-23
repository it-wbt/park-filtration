import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import NextImage from 'next/image';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import StructuredData from '../../../components/StructuredData';
import ProductVariants from '../../../components/ProductVariants';
import LiquidBagSpecifications from '../../../components/LiquidBagSpecifications';
import PanelFilterSpecifications from '../../../components/PanelFilterSpecifications';
import { resourceForProduct } from '../../../lib/buyer-resources';
import { productLandings } from '../../../lib/product-landings';
import { baseProductSlugByLandingSlug, productHref } from '../../../lib/product-routes';
import { productPresentation } from '../../../lib/product-presentation';
import { productDetails } from '../../../lib/product-details';
import { products, productImageAlt, toSlug } from '../../../lib/products';
import { pageMetadata, productPageSchema } from '../../../lib/seo';
export function generateStaticParams(){return [...products.map(p=>({slug:p.slug})),...Object.keys(productLandings).map(slug=>({slug}))]}
const relatedBuyingGuideByProduct:Record<string,{href:string;title:string;description:string}>={
 'industrial-bag-filters':{href:'/resources/cement-boiler-dust-collector-filter-bag-selection',title:'Cement and boiler bag-filter selection',description:'Review dust, temperature, moisture and collector fit before specifying a replacement bag.'},
 'panel-filters':{href:'/resources/panel-pocket-hepa-air-filters',title:'Panel, pocket and HEPA AHU filter guide',description:'See where a panel pre-filter fits and which size, grade and airflow details to confirm.'},
 'pocket-filters':{href:'/resources/panel-pocket-hepa-air-filters',title:'Panel, pocket and HEPA AHU filter guide',description:'Compare the pocket stage with upstream panel and final fine filters before selecting a grade.'},
 'hepa-filters':{href:'/resources/panel-pocket-hepa-air-filters',title:'Panel, pocket and HEPA AHU filter guide',description:'Check the upstream stages, final filter grade and housing fit for a controlled-air system.'},
 'cabin-air-filters':{href:'/resources/automotive-cabin-air-filter-media-railway-hvac',title:'Automotive cabin filter media guide',description:'Compare the listed cabin variants and prepare an OEM media and filter specification.'},
};
const productSeo:Record<string,{title:string;description:string;h1?:string;intro?:string}>={
 'panel-filter':{title:'Panel Filter Manufacturer in India | HVAC & Railway | PARK',description:'PARK makes synthetic nonwoven panel air filters for HVAC, railway ventilation, cleanrooms and commercial buildings. Choose listed metal or plastic frames and standard or special sizes.'},
 'pocket-filter':{title:'Industrial HVAC Pocket Air Filter Manufacturer India | PFA, PFAH, HV2 & HV3',description:'Synthetic HVAC pocket & AHU bag filters (G4–F9, ISO 16890). Metal or plastic frames, custom sizes. Send dimensions & airflow for B2B quotes.',h1:'Pocket & Pre-Filter Air Filters for HVAC & AHUs'},
 'hepa-filter':{title:'Industrial HEPA Filter Manufacturer India | Cleanroom & OEM',description:'Cleanroom & AHU HEPA filters (E10–U15, EN 1822 & ISO 29463). Standard & custom sizes with multiple seal options. B2B & OEM enquiries in India.',h1:'Industrial & Cleanroom HEPA Filters (H13/H14, E10–U15)'},
 'cabin-air-filter':{title:'Cabin Air Filter Manufacturer in India | PARK',description:'Compare particulate, activated carbon, fine-dust PM2.5, bio-functional and HEPA cabin air filter options for passenger vehicles. Share your vehicle fitment and requirement.'},
 'engine-air-filter':{
  title:'Car Engine Air Filter Manufacturer for OEMs | PARK',
  description:'Specify automotive engine air filters for passenger cars and two-wheelers. Share the engine intake housing, drawing and airflow with PARK.',
  h1:'Engine Air Filters',
  intro:'PARK offers cellulose automotive engine air filters for passenger vehicles and synthetic nonwoven filters for vehicle engine intake on two-wheelers. For a commercial vehicle or truck engine air-filter enquiry, share the housing drawing and current reference so the required fit can be reviewed. Include dimensions and airflow for an original equipment manufacturer (OEM) or replacement programme.',
 },
 'battery-air-filter':{
  title:'EV & Hybrid Battery Cooling Air Filter India | PARK',
  description:'Synthetic air-cooled EV & hybrid battery air filters (not liquid coolant). ISO Coarse 75% to ePM1, custom sizes & PET frames. B2B OEM enquiries.',
  h1:'EV & Hybrid Battery Cooling Air Filters',
  intro:'PARK supplies synthetic filters for air-cooled Electric Vehicle (EV) and Hybrid Electric Vehicle (HEV) battery systems, not oil or water-glycol liquid coolant circuits. This EV battery cooling air filter is for e-mobility filtration; share the module drawing, filter location, airflow and grade. A Polyester (PET, polyethylene terephthalate) fabric frame option is listed; confirm fit against the original equipment manufacturer (OEM) design.',
 },
 'car-purifier-filter':{
  title:'Car Air Purifier Filter Manufacturer for OEMs | PARK',
  description:'Specify a car air purifier filter for an in-vehicle console. Compare particulate and activated carbon options and send your OEM housing drawing.',
  h1:'Car Air Purifier Filters',
  intro:'PARK offers car air purifier filters for passenger vehicle console units. Share the purifier housing drawing, frame dimensions and filtration requirement to review particulate or activated carbon media options for your OEM programme.',
 },
 'filter-mats':{
  title:'Paint Booth Air Filter Mats & Pre-Filter Rolls | PARK',
  description:'Specify nonwoven paint booth air filter mats in rolls or custom cuts. Share the required grade, media thickness, roll width and airflow with PARK.',
  h1:'Filter Mats',
  intro:'PARK offers Polyester (PET/PES) nonwoven air filter mats for paint booths, railway ventilation and control cabinets. Depending on the listed format, a coarse pre-filter pad may be requested as an air filter roll, nonwoven filter roll, non-woven filter pad or cut-to-size filter media. Share the grade, thickness, roll width, airflow and quantity; confirm a filter cloth roll format for the selected construction.',
 },
 'ceiling-filter':{
  title:'Paint Booth Ceiling Filters & Media Rolls | PARK',
  description:'Specify a paint booth ceiling filter for industrial spray booth supply air. PARK offers PET/PES filter media in roll goods and custom cuts.',
  h1:'Ceiling Filters',
  intro:'A paint booth ceiling filter serves as a final-stage spray booth air filter on the supply-air side. PARK lists synthetic PET/PES media in rolls or customer-specific cuts for paint booth supply filtration. For an automotive paint booth supply filter, share the booth drawing, requested grade, cut size and design airflow for review.',
 },
 'bag-filter':{title:'Dust Collector Filter Bags Manufacturer India | PARK',description:'Industrial dust collector bag filters for cement, steel, power, pharma & chemical plants. Custom sizes & collector fit. Send drawings for quote.'},
 'cartridge-filter':{
  title:'Dust Collector Cartridge Filter Manufacturer | PARK',
  description:'Specify a dust collector cartridge filter for factory dust. Send the collector drawing, dust type, air filter cartridge dimensions and seal to PARK.',
  h1:'Cartridge Filters',
  intro:'PARK supplies cartridge dust filters for industrial dust collection. A dust collector cartridge filter or replacement air filter cartridge must match the collector format, mounting and seal; it is not interchangeable with a bag filter. Share the collector model, cartridge dimensions, dust data and cleaning method for a product-specific review.',
 },
 'liquid-filter':{title:'Liquid Bag Filter Manufacturer in India | PARK',description:'Polypropylene liquid bag filters (1.5–34 µm catalogue options) for food, beverage & pharma processes. Confirm micron, ring & housing fit.'},
 'swimming-pool-filter':{
  title:'Swimming Pool Water Filters for Facility Buyers | PARK',
  description:'Discuss a swimming pool water filter for a facility or pool-system project. Send the circulation system, housing details, flow and quantity to PARK.',
  h1:'Swimming Pool Filters',
  intro:'Specify a swimming pool water filter around the circulation system. For an original equipment or replacement enquiry, send the housing model, existing filter dimensions, operating flow and quantity so PARK can review the required configuration.',
 },
};
function ProductContactLinks(){
 return <>
  <Link href="/contact#contact-enquiry-form" className="button">Get a quote <ArrowRight size={18}/></Link>
 </>;
}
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
 const explanation=productDetails[productSlug];
 const selectionSteps=slug==='industrial-bag-filters'
  ? ['Share the collector model, existing bag reference and drawing.','Provide bag dimensions, attachment and support details.','Describe dust, process conditions, airflow and cleaning arrangement.','Confirm the selected bag configuration against the collector before approval.']
  : explanation.selection;
 const buyingGuide=resourceForProduct(productSlug);
 const related=slug==='hepa-filters'
  ? products.filter(item=>['panel-filter','pocket-filter','filter-mats'].includes(item.slug))
  : products.filter(item=>item.slug!==productSlug && item.categories.some(c=>p.categories.includes(c))).slice(0,3);
 const pageCategories=slug==='hepa-filters'?p.categories.filter(category=>category==='Manufacturing'):p.categories;
 const faqItems=slug==='hepa-filters' ? [
  {question:'What types of HEPA filter are listed?',answer:'The catalogue lists EPA E10–E12, HEPA H13–H14 and the ULPA U15 option. A micron (µm) value describes particle size; it does not replace the specified class, test method or filter-specific report.'},
  {question:'How should I choose between EN 1822 and ISO 29463 HEPA grades for a cleanroom or HVAC AHU?',answer:'Use the classification named in the project specification and match it to the required cleanroom or AHU design. PARK’s catalogue lists EN 1822 classes E10, E11, E12, H13, H14 and U15, plus ISO 29463 references ISO 15–30 E, ISO 35–45 H and ISO 50 U. Do not assume a direct grade conversion; request confirmation and documentation for the exact filter configuration.'},
  {question:'Should panel and pocket filters be used before a HEPA filter?',answer:'Where the AHU design specifies staged filtration, panel and pocket filters can serve as upstream stages before the final HEPA filter. Their role and grade depend on the system schedule, airflow and pressure-drop limits. Confirm the complete arrangement with the responsible designer; service life depends on site dust loading and operating conditions.'},
  {question:'Can PARK match custom dimensions, frame details and an OEM specification?',answer:'The catalogue lists standard and special sizes and different seal types. Send the equipment drawing, overall dimensions, housing interface, requested seal, airflow and required classification. Frame construction and any other OEM-specific details should be confirmed against the selected assembly.'},
  {question:'How do I request a Technical Datasheet (TDS) and Request for Quotation (RFQ)?',answer:'For business-to-business (B2B) or original equipment manufacturer (OEM) supply, use the enquiry form or email sales@parknonwoven.com with the required grade and standard, dimensions, seal, airflow, quantity and delivery location. Ask for the TDS and product-specific supporting documents for the configuration being quoted; availability and supply details can then be confirmed.'},
 ] : slug==='industrial-bag-filters' ? [
  {question:'What is a dust collector bag filter?',answer:'Also called a bag-type filter or baghouse (bag house) filter, it captures particulate from industrial process air. It is an industrial dust filter and is not interchangeable with an HVAC Air Handling Unit (AHU) pocket filter. Match the bag to the collector attachment, dimensions, dust and operating conditions.'},
  {question:'Which bag sizes does PARK list?',answer:'Standard and special sizes are listed. Send the existing bag reference, dimensions and collector drawing so the required format can be checked.'},
  {question:'What should I include in a bag-filter enquiry?',answer:'For a Request for Quotation (RFQ), include the collector model, bag dimensions, attachment and support details, process conditions, cleaning arrangement and quantity. PARK supplies industrial filter bags, not complete dust-collector machines; ask for a Technical Datasheet (TDS) for the selected assembly.'},
 ] : slug==='pocket-filters' ? [
  {question:'Do PFA or PFAH and HV2 or HV3 codes identify specific pocket-filter types?',answer:'PFA, PFAH, HV2 and HV3 are buyer-supplied reference codes; PARK\'s catalogue does not map those codes to product types or verified equivalents. Share the original label, frame dimensions, pocket count and depth, required grade (G4–F9), airflow, and drawing so our team can review compatibility and propose a suitable synthetic pocket filter.'},
  {question:'How should an ISO 16890 grade be selected for an AHU pocket filter?',answer:'Use the grade required by the AHU schedule and confirm it for the selected size and construction. PARK’s pocket-filter catalogue lists ISO Coarse 75%, ePM10 55% and 70%, ePM2.5 65%, and ePM1 70% and 80%. These options are not a substitute for product-specific data.'},
  {question:'Can PARK make a pocket filter to a custom OEM size?',answer:'The catalogue lists standard and special sizes. Send the frame dimensions, pocket layout and depth, mounting details, required grade, airflow and drawing so the requested construction can be reviewed.'},
  {question:'What information is needed for a bulk pocket-filter enquiry?',answer:'Include the AHU or OEM reference, current filter label, dimensions, pocket count and depth, required classification, design airflow and quantity for the Request for Quotation (RFQ). Request a Technical Datasheet (TDS) and product-specific pressure-drop information for the quoted configuration.'},
 ] : slug==='battery-air-filter' ? [
  {question:'Which EV or hybrid battery systems need a cooling-air filter?',answer:'The catalogue describes filters for hybrid and electric vehicle battery cooling-air paths. Confirm that the vehicle uses a filtered air-cooled system, not a liquid coolant circuit, and check the filter location and fit against the OEM design.'},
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
 const technicalRows=specifications.length?specifications:[{label:'Product-specific details',value:'Share your system model, dimensions, application and operating conditions for technical confirmation.'}];
 const applications=landing?.applications??p.applications;
 const relatedBuyingGuide=relatedBuyingGuideByProduct[slug];
 const guideLinks=[...(landing?.resources??[]),...(buyingGuide?[{label:buyingGuide.title,href:'/resources/'+buyingGuide.slug}]:[])]
  .filter((resource,index,resources)=>resource.href!==relatedBuyingGuide?.href&&resources.findIndex(item=>item.href===resource.href)===index);
 const seo=productSeo[slug];
 const pageTitle=landing?.h1??seo?.h1??p.name;
 const pageDescription=landing?.description??seo?.description??p.description;
 const pageIntro=landing?.intro??seo?.intro??presentation.context;
 const productPageJsonLd=productPageSchema({
  name:pageTitle,
  description:pageDescription,
  path:'/products/'+slug,
  image:'/images/'+p.image+'.webp',
  breadcrumbs:[{name:'Home',path:'/'},{name:'Products',path:'/products'},{name:p.name,path:'/products/'+slug}],
  faqs:faqItems,
 });
 return <><Header/><main id="main-content" className="section detail-page"><nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{p.name}</span></nav>
 <div className={`product-top-layout${slug==='hepa-filters'?' hepa-product-top-layout':''}`}><section className="product-first-view" aria-label={p.name+" product photo"}><div className="product-photo-frame"><div className="product-photo-stage"><NextImage sizes="(max-width: 760px) 90vw, 860px" src={`/images/${p.image}.webp`} alt={productImageAlt(p.slug,p.name)} width={720} height={600} loading="eager" fetchPriority="high"/></div></div></section>
 <section className="product-introduction" aria-labelledby="product-title"><div className="product-introduction-copy">
  <span className="eyebrow">{slug==='panel-filters'?'HVAC & MOBILITY FILTRATION':p.categories[0].toUpperCase()+' FILTRATION'}</span>
  <h1 id="product-title">{pageTitle}</h1>
  <p className="product-introduction-context">{pageIntro}</p>
  <div className="product-contact-actions product-introduction-actions"><ProductContactLinks/></div>
 </div></section>
 </div>
 {slug==='hepa-filters'&&<section className="specifications" aria-labelledby="hepa-options-title"><div className="eyebrow">CATALOGUE-VERIFIED OPTIONS</div><h2 id="hepa-options-title">HEPA filter specifications and applications</h2><div className="product-landing-table-scroll"><table><caption>PARK HEPA catalogue options; confirm the selected configuration for the project</caption><thead><tr><th scope="col">Specification</th><th scope="col">Catalogue-listed option or application</th><th scope="col">Project selection note</th></tr></thead><tbody><tr><th scope="row">Media</th><td>Borosilicate micro-glass fibres and synthetic components</td><td>Confirm the offered construction for the selected filter.</td></tr><tr><th scope="row">EN 1822 references</th><td>E10, E11, E12, H13, H14 and U15</td><td>Request confirmation and supporting documentation for the selected grade.</td></tr><tr><th scope="row">ISO 29463 references</th><td>ISO 15–30 E; ISO 35–45 H; ISO 50 U</td><td>These are catalogue references; confirm the exact classification required by the project.</td></tr><tr><th scope="row">Size and seals</th><td>Standard and special sizes; different seal types</td><td>Provide the drawing, housing interface and seal requirement.</td></tr><tr><th scope="row">Listed applications</th><td>Cleanrooms, laboratories, pharmacy, medical equipment, data centres and food industry</td><td>For HVAC AHUs, electronics or battery manufacturing, submit the project specification for suitability review.</td></tr></tbody></table></div><p>Compare <Link href="/products/pocket-filters">PARK pocket filters</Link> for an upstream AHU stage, read the <Link href="/resources/panel-pocket-hepa-air-filters">panel, pocket and HEPA selection guide</Link>, explore <Link href="/filtration-media">filtration media</Link>, or <Link href="/contact">contact PARK</Link> about an OEM requirement.</p><p>For filter grade, housing and test report checks, read our <Link href="/resources/cleanroom-hepa-filter-grades-sizes-guide">cleanroom HEPA filter grades and sizes guide</Link>.</p></section>}
  {slug==='industrial-bag-filters'&&<section className="pocket-reference-section" aria-labelledby="bag-filter-specifications-title"><h2 id="bag-filter-specifications-title">Industrial bag-filter details for quotations</h2><p>Share the collector drawing and operating conditions so PARK can check the requested bag format against the installation.</p><div className="product-landing-table-scroll"><table><caption>Bag-filter information for a request for quotation</caption><tbody><tr><th scope="row">Sizes</th><td>Standard and special sizes on request.</td></tr><tr><th scope="row">Applications</th><td>{applications.join(', ')}</td></tr><tr><th scope="row">Collector fit</th><td>Provide the collector model, current bag reference, dimensions, attachment and support details.</td></tr><tr><th scope="row">Process conditions</th><td>Include dust, operating conditions, airflow and cleaning arrangement for review.</td></tr></tbody></table></div><p>Read the <Link href="/resources/dust-collector-filter-bag-selection">dust-collector bag selection guide</Link> or compare <Link href="/resources/bag-vs-cartridge-dust-collection">bag and cartridge dust collection</Link>.</p></section>}
 {slug==='pocket-filters'&&<section className="pocket-reference-section" aria-labelledby="pocket-reference-title"><h2 id="pocket-reference-title">Pocket filter series and catalogue options</h2><p>The product catalogue identifies PARK pocket filters by product family, not by the PFA, PFAH, PBRH, HV2, HV3, LHF, HXA or HVL reference codes below. Their specific media, grade and application cannot be confirmed from those codes alone. Send the original label or drawing for cross-reference.</p><div className="product-landing-table-scroll"><table><caption>Buyer-supplied pocket-filter references and verified PARK pocket-filter options</caption><thead><tr><th scope="col">Buyer reference series</th><th scope="col">Media type</th><th scope="col">Efficiency classification</th><th scope="col">Application</th></tr></thead><tbody>{[['PFA / PFAH / PBRH','Not confirmed by code','PARK pocket-filter catalogue options: ISO Coarse 75%; ePM10 55% / 70%; ePM2.5 65%; ePM1 70% / 80%; EN 779 G4, M5, M6, F7, F8, F9. Code-specific class unconfirmed.','Industrial HVAC / AHU fit to be confirmed against the system schedule.'],['HV2 / HV3 / LHF / HXA / HVL','Not confirmed by code','PARK pocket-filter catalogue options: ISO Coarse 75%; ePM10 55% / 70%; ePM2.5 65%; ePM1 70% / 80%; EN 779 G4, M5, M6, F7, F8, F9. Code-specific class unconfirmed.','Industrial HVAC / AHU fit to be confirmed against the system schedule.']].map(([series,media,grade,application])=><tr key={series}><th scope="row">{series}</th><td>{media}</td><td>{grade}</td><td>{application}</td></tr>)}</tbody></table></div><p>Compare stages in the <Link href="/resources/panel-pocket-hepa-air-filters">panel, pocket and HEPA filter guide</Link>, explore <Link href="/filtration-media">filtration media</Link>, or <Link href="/contact">send an OEM enquiry</Link>.</p></section>}
 {slug==='battery-air-filter'&&<section className="pocket-reference-section battery-reference-section" aria-labelledby="battery-reference-title"><h2 id="battery-reference-title">Battery cooling-air filter specifications</h2><p>Use the catalogue options below to begin an OEM enquiry. Confirm environmental, safety and airflow requirements against the selected vehicle assembly.</p><div className="product-landing-table-scroll"><table><caption>Catalogue-listed battery air filter options and details requiring validation</caption><tbody><tr><th scope="row">Media type</th><td>Synthetic material; polyester, polypropylene and hydrophobic treatment are not specified for this filter.</td></tr><tr><th scope="row">Efficiency rating</th><td>ISO Coarse 75%; ePM10 55% / 70%; ePM2.5 65%; ePM1 70% / 80%. EN 779 G4, M5, M6, F7, F8 and F9 also listed. No MERV rating stated.</td></tr><tr><th scope="row">Flame retardancy</th><td>No UL 94 V-0 or FMVSS 302 rating stated; request test evidence if required.</td></tr><tr><th scope="row">Operating temperature</th><td>No temperature range stated; confirm limits for the selected assembly.</td></tr><tr><th scope="row">Geometry and frame</th><td>Standard sizes and special sizes on request; PET fabric frame option. Die-cut or pleated construction requires confirmation.</td></tr></tbody></table></div><p>Review the <Link href="/resources/hybrid-ev-battery-cooling-air-filter-selection-guide">EV battery cooling-air filter selection guide</Link> and PARK’s <Link href="/industries/mobility">mobility filtration range</Link> when preparing your RFQ.</p></section>}
 {slug==='cartridge-filter'&&<section className="pocket-reference-section cartridge-reference-section" aria-labelledby="cartridge-reference-title"><h2 id="cartridge-reference-title">Industrial cartridge filter specifications</h2><p>The PARK catalogue lists media and size options for cartridge filters. Confirm the selected medium, end-cap assembly and test data against the dust collector before ordering.</p><div className="product-landing-table-scroll"><table><caption>PARK cartridge filter catalogue options and details to confirm</caption><tbody><tr><th scope="row">Media options</th><td>PET/polyester, PPS, PTFE, glass fibre, aramid, polypropylene, homopolymer acrylic and P84 are listed. Spunbond construction, PTFE membrane, antistatic aluminized treatment and cellulose blend are not specified.</td></tr><tr><th scope="row">Micron rating</th><td>No 0.3–5 µm rating or cartridge-specific efficiency test data is provided; request the selected assembly’s report.</td></tr><tr><th scope="row">End-cap styles</th><td>Metal or plastic ring/frame options are listed. Open/open, open/closed and twist-lock configurations require confirmation against the collector drawing.</td></tr><tr><th scope="row">Industries</th><td>Catalogue applications include cement, pharmaceutical and chemical processing, steel and metal industries, plus paint and coating. Confirm powder-coating suitability for the selected dust stream.</td></tr><tr><th scope="row">Size and operating conditions</th><td>Standard or special sizes on request. Provide dimensions, dust load, process temperature, airflow and cleaning method for review.</td></tr></tbody></table></div><p>Compare <Link href="/resources/bag-vs-cartridge-dust-collection">bag and cartridge dust collection</Link> or <Link href="/resources/dust-collector-filter-bag-selection">industrial bag-filter selection</Link> before requesting a quotation.</p></section>}
 {slug==='liquid-bag-filters'&&<LiquidBagSpecifications/>}
 {slug==='panel-filters'&&<PanelFilterSpecifications/>}
 {explanation.variants ? <ProductVariants key={p.slug} variants={explanation.variants}/> : p.variants && <section className="application-box" id="product-variants"><h2>Available variants</h2><div className="application-tags">{p.variants.map(v=><span key={v}>{v}</span>)}</div></section>}
 <ProductVariants key={p.slug+"-related"} id="related-products" heading="Related filtration products" related variants={related.map(r=>({name:r.name,image:r.image,explanation:r.description,href:productHref(r.slug)}))}/>
 <nav className="product-page-nav" aria-label="Product page sections"><a href="#product-range">Product overview</a>{(explanation.variants || p.variants)&&<a href="#product-variants">Product options</a>}<a href="#technical-options">Technical options</a><a href="#product-applications">Applications</a><a href="#product-enquiry">Get a quote</a></nav>
 <section className="product-range-section product-spec-sheet" id="product-range" aria-labelledby="product-overview-title">
 <div className="product-sheet-header"><div><span className="eyebrow">PRODUCT OVERVIEW</span><h2 id="product-overview-title">{p.name}</h2><p>{p.description}</p></div></div>
 <div className="product-sheet-row"><h3>{slug==='industrial-bag-filters'?'Product configuration':'Material'}</h3><p>{p.material}</p></div>
 <div className="product-sheet-row"><h3>Features &amp; options</h3><ul className="product-sheet-features">{p.features.map(f=><li key={f}><span><Check size={15}/></span>{f}</li>)}</ul></div>
 <div className="product-sheet-row"><h3>Industries</h3><div className="product-sheet-industries">{pageCategories.map(c=><Link key={c} href={'/industries/'+toSlug(c)}>{c}<ArrowUpRight size={14}/></Link>)}</div></div>
 </section>



 <section className="specifications" id="technical-options">
  <div className="eyebrow">PRODUCT SPECIFICATIONS</div><h2>Technical options</h2>
  <div className="product-landing-table-scroll"><table><caption>{p.name} catalogue options to confirm</caption><tbody>{technicalRows.map(specification=><tr key={specification.label}><th scope="row">{specification.label}</th><td>{specification.value}</td></tr>)}</tbody></table></div>
  <p className="spec-note">Ranges are listed in the supplied PARK product catalogue and describe available options, rather than a single filter specification. Confirm the selected grade, dimensions, test report and operating conditions before ordering. EN 779 references are retained as catalogue terminology.</p>
 </section>
 <section className="application-box" id="product-applications"><div className="eyebrow">DESIGNED FOR YOUR APPLICATION</div><h2>Where it works</h2><div className="application-tags">{applications.map(a=><span key={a}>{a}</span>)}</div><p>Final media grade, dimensions and performance specifications are selected for the application. {(productSlug==='liquid-filter'||productSlug==='swimming-pool-filter')&&<>For liquids, confirm chemical compatibility, temperature, flow rate and the required particle rating. </>}For air systems, confirm airflow, pressure drop and installation fit.</p></section>
 <section className="product-selection"><div><div className="eyebrow">BEFORE YOU SELECT</div><h2>Specify with confidence.</h2><Link href="/resources/filter-selection" className="underlined-link">Read the filter selection guide <ArrowUpRight size={16}/></Link>{landing?.ctaHeading&&<><h3>{landing.ctaHeading}</h3><p>{landing.ctaText}</p></>}</div><ol>{selectionSteps.map(item=><li key={item}>{item}</li>)}</ol></section>{guideLinks.map(guide=><Link className="product-reading-link" key={guide.href} href={guide.href}>{guide.label}<ArrowUpRight size={16}/></Link>)}
 <section className="product-faq"><h2>Before you enquire</h2>{faqItems.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
 {relatedBuyingGuide&&<section className="product-related-guide" aria-labelledby="product-related-guide-title"><span className="eyebrow">RELATED BUYING GUIDE</span><h2 id="product-related-guide-title">{relatedBuyingGuide.title}</h2><p>{relatedBuyingGuide.description}</p><Link href={relatedBuyingGuide.href}>Read the buying guide <ArrowUpRight size={17}/></Link></section>}
 <section id="product-enquiry" className="product-contact-actions" aria-label="Product enquiry options">
  <ProductContactLinks/>
 </section>


 </main><StructuredData data={productPageJsonLd}/><Footer/></>;
}
