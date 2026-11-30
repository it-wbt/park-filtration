import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import StructuredData from '../../../components/StructuredData';
import ProductEnquiry from '../../../components/ProductEnquiry';
import Product3D from '../../../components/Product3D';
import ProductVariants from '../../../components/ProductVariants';
import { resourceForProduct } from '../../../lib/buyer-resources';
import { productLandings } from '../../../lib/product-landings';
import { baseProductSlugByLandingSlug, productHref } from '../../../lib/product-routes';
import { productPresentation } from '../../../lib/product-presentation';
import { productDetails } from '../../../lib/product-details';
import { products, toSlug } from '../../../lib/products';
import { pageMetadata, breadcrumb, faqPageSchema, productSchema, webPageSchema } from '../../../lib/seo';
export function generateStaticParams(){return [...products.map(p=>({slug:p.slug})),...Object.keys(productLandings).map(slug=>({slug}))]}
const productSeo:Record<string,{title:string;description:string}>={
 'panel-filter':{title:'Panel Filter Manufacturer in India | HVAC & Railway | PARK',description:'PARK makes synthetic nonwoven panel air filters for HVAC, railway ventilation, cleanrooms and commercial buildings. Choose listed metal or plastic frames and standard or special sizes.'},
 'pocket-filter':{title:'HVAC Pocket Filter Manufacturer in India | PARK',description:'PARK pocket filters serve HVAC air handling units, hospitals, laboratories, paint booths and industrial ventilation. Review the media, frame, dimensions and airflow for your application.'},
 'hepa-filter':{title:'HEPA Filter Manufacturer in India | Cleanroom Filters | PARK',description:'PARK HEPA filters list E10–U15 grades with EN 1822 and ISO 29463 references. Discuss the selected grade, dimensions, seal and airflow for your controlled-air application.'},
 'cabin-air-filter':{title:'Cabin Air Filter Manufacturer in India | PARK',description:'Compare particulate, activated carbon, fine-dust PM2.5, bio-functional and HEPA cabin air filter options for passenger vehicles. Share your vehicle fitment and requirement.'},
 'engine-air-filter':{title:'Engine Air Filter Manufacturer in India | PARK',description:'PARK engine air filters include synthetic nonwoven options for two-wheelers and cellulose options for passenger cars. Discuss standard or special sizes and catalogue grades.'},
 'battery-air-filter':{title:'Hybrid & EV Battery Air Filters | PARK',description:'Explore air-filter options for hybrid and electric vehicle battery cooling systems. Share the required grade, installation dimensions and fitment details for your application.'},
 'car-purifier-filter':{title:'Car Air Purifier Filters for Console Units | PARK',description:'Explore particulate and activated carbon filters for in-car console air purifiers. Confirm the purifier format, PET fabric frame option and dimensions before specification.'},
 'filter-mats':{title:'Paint Booth Filter Media & Nonwoven Air Filter Mats | PARK',description:'PARK PET/PES nonwoven air filter mats support paint booths, railway ventilation and control cabinets. Ask about listed roll or customer-specific cut options.'},
 'ceiling-filter':{title:'Paint Booth Filter Media in India | Ceiling Filters | PARK',description:'PARK synthetic PET/PES ceiling filter media is listed for paint booths, spray booths and paint-drying systems. Compare roll goods or custom cuts and confirm grade and fit.'},
 'bag-filter':{title:'Industrial Bag Filter Manufacturer in India | PARK',description:'Industrial dust collector filter bags for cement, mining, metals, power and chemical processes. Compare PET, PPS, PTFE, glass fibre, aramid, polypropylene, acrylic and P84 media.'},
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
 return slug==='pocket-filters'?{
  ...metadata,
  title:'Pocket Air Filter Manufacturer | PFA, PFAH & HV3 References',
  description:'OEM synthetic pocket air filters for HVAC and AHU systems. Review grades, frames and sizes; confirm PFA, PFAH or HV3 references, then request TDS and a quote.',
 }:metadata;
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const landing=productLandings[slug];
 const productSlug=landing ? baseProductSlugByLandingSlug[slug] : slug;
 const p=products.find(p=>p.slug===productSlug);if(!p)notFound();
 const presentation=productPresentation[productSlug];const explanation=productDetails[productSlug];const buyingGuide=resourceForProduct(productSlug);
 const related=products.filter(item=>item.slug!==productSlug && item.categories.some(c=>p.categories.includes(c))).slice(0,3);
 const faqItems=landing?.faqs??[
  {question:explanation.question,answer:explanation.answer},
  {question:'Can I request a custom size?',answer:productSlug==='swimming-pool-filter'?'Send the housing dimensions and pool-system details so the team can confirm available formats.':'The catalogue lists standard or customer-specific formats. Share the filter dimensions and system details to confirm availability.'},
  {question:'What information should I include in my enquiry?',answer:'Include the application, existing filter dimensions, required media or grade, operating conditions and estimated quantity. Attach an existing drawing or specification when available.'},
 ];
 const specifications=(landing
  ? landing.specifications.map(([label,value])=>({label,value}))
  : p.specifications??[]
 ).filter(specification=>! /\[(?:INSERT|CONFIRM)\b/i.test(specification.value));
 const applications=landing?.applications??p.applications;
 const guideLinks=[...(landing?.resources??[]),...(buyingGuide?[{label:buyingGuide.title,href:'/resources/'+buyingGuide.slug}]:[])]
  .filter((resource,index,resources)=>resources.findIndex(item=>item.href===resource.href)===index);
 const pageTitle=landing?.h1??p.name;
 const pageDescription=landing?.description??p.description;
 const pageIntro=landing?.intro??presentation.context;
 return <><Header/><main id="main-content" className="section detail-page"><nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{p.name}</span></nav>
 <div className="product-top-layout"><section className="product-first-view" aria-label={p.name+" product viewer"}><Product3D slug={p.slug} name={p.name} image={p.image}/></section>
 <section className="product-introduction" aria-labelledby="product-title"><div className="product-introduction-copy"><span className="eyebrow">{p.categories[0].toUpperCase()} FILTRATION</span><h1 id="product-title">{pageTitle}</h1><p className="product-introduction-context">{pageIntro}</p><a href="#product-enquiry" className="button small">Discuss your requirement <ArrowUpRight size={16}/></a></div></section>
 </div>
 {explanation.variants ? <ProductVariants key={p.slug} variants={explanation.variants}/> : p.variants && <section className="application-box" id="product-variants"><h2>Available variants</h2><div className="application-tags">{p.variants.map(v=><span key={v}>{v}</span>)}</div></section>}
 <ProductVariants key={p.slug+"-related"} id="related-products" heading="Related filtration products" related variants={related.map(r=>({name:r.name,image:r.image,explanation:r.description,href:productHref(r.slug)}))}/>
 <nav className="product-page-nav" aria-label="Product page sections"><a href="#understand-product">The solution</a><a href="#product-range">Product overview</a>{(explanation.variants || p.variants)&&<a href="#product-variants">Media options</a>}<a href="#technical-options">Technical options</a><a href="#product-applications">Applications</a><a href="#product-enquiry">Contact our team</a></nav>
 <section className="product-explanation" id="understand-product"><div className="explanation-columns"><div><h2>What is this filter?</h2><p>{explanation.definition}</p></div><div><h2>How it works</h2><p>{explanation.operation}</p></div></div><div className="product-benefit-grid">{explanation.benefits.map((b,index)=><article key={b.title}><span>0{index+1}</span><h3>{b.title}</h3><p>{b.text}</p></article>)}</div>
 {landing&&<div className="explanation-columns">{landing.sections.map(section=><div key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.paragraphLinks?.map(link=><p key={link.href}>{link.before}<Link href={link.href}>{link.label}</Link>{link.after}</p>)}</div>)}</div>}
 </section>
 <section className="product-range-section product-spec-sheet" id="product-range" aria-labelledby="product-overview-title">
 <div className="product-sheet-header"><div><span className="eyebrow">PRODUCT OVERVIEW</span><h2 id="product-overview-title">{p.name}</h2><p>{p.description}</p></div><Link href="#product-enquiry" className="button">Discuss this filter <ArrowUpRight size={18}/></Link></div>
 <div className="product-sheet-row"><h3>Material</h3><p>{p.material}</p></div>
 <div className="product-sheet-row"><h3>Features &amp; options</h3><ul className="product-sheet-features">{p.features.map(f=><li key={f}><span><Check size={15}/></span>{f}</li>)}</ul></div>
 <div className="product-sheet-row"><h3>Industries</h3><div className="product-sheet-industries">{p.categories.map(c=><Link key={c} href={'/industries/'+toSlug(c)}>{c}<ArrowUpRight size={14}/></Link>)}</div></div>
 </section>



 <section className="specifications" id="technical-options"><div className="eyebrow">PRODUCT SPECIFICATIONS</div><h2>Technical options</h2>{specifications.length ? <dl>{specifications.map(s=><div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl> : <p>Request confirmation of the selected filter material, dimensions, grade and operating conditions. Send your equipment model and application details for technical confirmation.</p>}<p className="spec-note">Ranges are listed in the supplied PARK product catalogue and describe available options, rather than a single filter specification. Confirm the selected grade, dimensions, test report and operating conditions before ordering. EN 779 references are retained as catalogue terminology.</p></section>
 <section className="application-box" id="product-applications"><div className="eyebrow">DESIGNED FOR YOUR APPLICATION</div><h2>Where it works</h2><div className="application-tags">{applications.map(a=><span key={a}>{a}</span>)}</div><p>Final media grade, dimensions and performance specifications are selected for the application. For liquids, confirm chemical compatibility, temperature, flow rate and the required particle rating. For air systems, confirm airflow, pressure drop and installation fit.</p></section>
 <section className="product-selection"><div><div className="eyebrow">BEFORE YOU SELECT</div><h2>Specify with confidence.</h2><Link href="/resources/filter-selection" className="underlined-link">Read the filter selection guide <ArrowUpRight size={16}/></Link>{landing?.ctaHeading&&<><h3>{landing.ctaHeading}</h3><p>{landing.ctaText}</p></>}</div><ol>{explanation.selection.map(item=><li key={item}>{item}</li>)}</ol></section>{guideLinks.map(guide=><Link className="product-reading-link" key={guide.href} href={guide.href}>{guide.label}<ArrowUpRight size={16}/></Link>)}
 <section className="product-faq"><h2>Before you enquire</h2>{faqItems.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
 <ProductEnquiry product={p.name} variants={explanation.variants?.map(v=>v.name)||p.variants}/>


 </main><StructuredData data={breadcrumb([{name:'Home',path:'/'},{name:'Products',path:'/products'},{name:p.name,path:'/products/'+slug}])}/><StructuredData data={webPageSchema(pageTitle,pageDescription,'/products/'+slug)}/><StructuredData data={productSchema(p,'/products/'+slug)}/><StructuredData data={faqPageSchema(faqItems)}/><Footer/></>;
}
