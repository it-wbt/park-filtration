import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BrochureFeature from '../../components/BrochureFeature';
import StructuredData from '../../components/StructuredData';
import {pageMetadata, breadcrumb, organizationSchema} from '../../lib/seo';
import './about.css';

export const metadata = pageMetadata('About Park Nonwoven Filtration | Industrial Filters India','PARK Nonwoven Filtration (Panipat, Haryana — est. 1997, 12+ plants). Nonwoven filtration media & B2B air, dust & liquid filters in India.','/about');

// Company facts: reference/company-content-sources.json.
export default function AboutPage() {
  return <><Header/><main id="main-content" className="section park-about-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>About us</span></nav>
    <div className="eyebrow">ABOUT PARK NONWOVEN FILTRATION</div>
    <h1>Park Nonwoven Filtration.<br/><span>Industrial media and filters.</span></h1>
    <p className="lead">Park Nonwoven Pvt. Ltd. manufactures nonwoven filtration media and air, dust-collection and liquid-filter products for industrial applications. Its manufacturing locations include Panipat, Haryana, and Madurantakam, Tamil Nadu.</p>
    <div className="park-about-facts" aria-label="PARK Group at a glance"><div><strong>1997</strong><span>Year founded</span></div><div><strong>Panipat</strong><span>Group headquarters</span></div><div><strong>12+</strong><span>Manufacturing plants</span></div></div>
    <div className="park-about-sections">
      <section><h2>Industrial filter manufacturing in India</h2><p>PARK Group operates more than 12 manufacturing plants, with a network spanning Delhi NCR, Chennai, Pune, Gujarat and Bangalore. For OEM or bulk industrial filter supply, share the application, specification and quantity with the filtration team.</p><Link href="/contact" className="underlined-link">Discuss an OEM or bulk enquiry <ArrowUpRight size={16}/></Link></section>
      <section><h2>Processes supported by testing</h2><p>Manufacturing capabilities include needle punching, stitch bonding, thermo-bonding and lamination. In-house laboratory testing supports the group’s focus on quality and responsible manufacturing.</p></section>
      <section><h2>Supporting the wider community</h2><p>PARK’s community initiatives include health check-ups and eye-care camps, alongside its commitment to environmentally responsible business practices.</p></section>
    </div>
    <BrochureFeature headingId="park-brochure-title" embedded/>
    <section className="park-about-certificates"><div><div className="eyebrow">DOCUMENTED BY PLANT</div><h2>Certificates &amp; recognition</h2><p>Explore the supplied certificates for PARK Group entities and their named locations, including ISO and IATF documents, plus export awards presented to P.A.R.K. Industries Private Limited.</p></div><Link href="/certifications" className="underlined-link">View certificates &amp; awards <ArrowUpRight size={18}/></Link></section>
    <div className="park-about-actions"><Link href="/products" className="button">Explore filtration products <ArrowUpRight size={18}/></Link><Link href="/#contact" className="underlined-link">Talk to our team <ArrowUpRight size={18}/></Link></div>
  </main><StructuredData data={organizationSchema()}/><StructuredData data={breadcrumb([{name:'Home',path:'/'},{name:'About us',path:'/about'}])}/><Footer/></>;
}
