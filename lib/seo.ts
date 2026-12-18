import type { Metadata } from 'next';

const standaloneOrigin = 'https://www.parknonwoven-filtration.com';
const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || standaloneOrigin).replace(/\/$/, '');
if (!URL.canParse(configuredSiteUrl) || new URL(configuredSiteUrl).origin !== standaloneOrigin || new URL(configuredSiteUrl).pathname !== '/' || new URL(configuredSiteUrl).search || new URL(configuredSiteUrl).hash) {
 throw new Error('NEXT_PUBLIC_SITE_URL must be the standalone PARK Filtration HTTPS origin.');
}
export const siteUrl = standaloneOrigin;

function absoluteUrl(path: string) {
 const url = new URL(path, siteUrl);
 if (url.origin !== siteUrl || url.search || url.hash) throw new Error(`SEO URLs must be canonical paths on ${siteUrl}.`);
 return url.toString();
}

export function pageMetadata(title: string, description: string, path: string, image = '/images/products/panel-filter.webp'): Metadata {
 const url = absoluteUrl(path);
 return {
  title,
  description,
  alternates:{canonical:url},
  openGraph:{title,description,type:'website',url,images:[{url:absoluteUrl(image),alt:title}]},
  twitter:{card:'summary_large_image',title,description,images:[absoluteUrl(image)]},
 };
}

export function breadcrumb(items: {name:string;path:string}[]) {
 return {'@context':'https://schema.org',...breadcrumbList(items)};
}

function breadcrumbList(items: {name:string;path:string}[]) {
 return {'@type':'BreadcrumbList',itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:absoluteUrl(item.path)}))};
}

export function webPageSchema(name: string, description: string, path: string) {
 const url = absoluteUrl(path);
 return {'@context':'https://schema.org','@type':'WebPage','@id':url+'#webpage',url,name,description,isPartOf:{'@id':siteUrl+'/#website'}};
}

export function organizationSchema() {
 return {
  '@type':'Organization',
  '@id':siteUrl+'/#organization',
  name:'Park Nonwoven Filtration',
  legalName:'Park Industries Pvt. Ltd.',
  url:siteUrl+'/',
  email:'sales@parknonwoven.com',
  foundingDate:'1997',
  address:{'@type':'PostalAddress',addressLocality:'Panipat',addressRegion:'Haryana',addressCountry:'IN'},
  sameAs:[
   'https://in.linkedin.com/company/park-non-woven-pvt-ltd',
   'https://www.youtube.com/@parknonwoven5472',
   'https://www.facebook.com/parknonwovenofficial/',
   'https://x.com/ParkWoven',
  ],
 };
}

export function websiteSchema() {
 return {'@context':'https://schema.org','@type':'WebSite','@id':siteUrl+'/#website',name:'Park Nonwoven Filtration',url:siteUrl,publisher:{'@id':siteUrl+'/#organization'}};
}

export function faqPageSchema(faqs: {question:string;answer:string}[]) {
 return {'@context':'https://schema.org',...faqPageNode(faqs)};
}

function faqPageNode(faqs: {question:string;answer:string}[]) {
 return {'@type':'FAQPage',mainEntity:faqs.map(faq=>({'@type':'Question',name:faq.question,acceptedAnswer:{'@type':'Answer',text:faq.answer}}))};
}

export function productPageSchema(options: {
 name: string;
 description: string;
 path: string;
 image: string;
 breadcrumbs: {name:string;path:string}[];
 faqs?: {question:string;answer:string}[];
}) {
 const {name,description,path,image,breadcrumbs,faqs=[]}=options;
 return {
  '@context':'https://schema.org',
  '@graph':[
   organizationSchema(),
   {
    '@type':'WebPage',
    '@id':absoluteUrl(path)+'#webpage',
    url:absoluteUrl(path),
    name,
    description,
    publisher:{'@id':siteUrl+'/#organization'},
    primaryImageOfPage:{'@type':'ImageObject',url:absoluteUrl(image)},
   },
   breadcrumbList(breadcrumbs),
   ...(faqs.length?[faqPageNode(faqs)]:[]),
  ],
 };
}

export function filtrationMediaCollectionSchema() {
 const url = absoluteUrl('/filtration-media');
 const media = [
  ['PET / polyester','pet-polyester'],
  ['PP / polypropylene','pp-polypropylene'],
  ['Glass fibre','glass-fibre'],
  ['Activated carbon','activated-carbon'],
 ];
 return {
  '@context':'https://schema.org',
  '@type':'CollectionPage',
  '@id':url+'#webpage',
  url,
  name:'Nonwoven Filtration Media',
  description:'PARK nonwoven filtration media materials, technologies and treatment options for industrial air filtration and related filter applications.',
  isPartOf:{'@id':siteUrl+'/#website'},
  mainEntity:{'@type':'ItemList',itemListElement:media.map(([name,slug],index)=>({'@type':'ListItem',position:index+1,name,url:url+'#media-'+slug}))},
 };
}
