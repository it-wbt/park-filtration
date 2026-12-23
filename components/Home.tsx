import {ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import HomeBanner from './HomeBanner';
import MediaArchitecture from './MediaArchitecture';
import Header from './Header';
import Footer from './Footer';
import ProductHighlights from './ProductHighlights';
import BrochureFeature from './BrochureFeature';
import Contact from './Contact';
import './home-compact.css';

export default function Home() {
  return <><Header/><main id="main-content" className="home-compact">
    <HomeBanner/>
    <div id="technology" className="home-media-open"><MediaArchitecture/></div>
<section id="about" className="section intro partner-intro" aria-labelledby="about-title"><div><div className="eyebrow">ABOUT PARK GROUP</div><h2 id="about-title">Material innovation.<br/><span>Built on experience.</span></h2></div><div>
  <p>Founded in 1997 by Pankaj Kapoor, PARK Group manufactures nonwoven textiles and polymer materials. Headquartered in Panipat, Haryana, the group grew from its beginnings in automotive materials into a manufacturing business serving industries in India and overseas.</p>
  <p>PARK Group’s manufacturing network spans Delhi NCR, Chennai, Pune, Gujarat and Bangalore. In-house laboratory testing supports its manufacturing work. PARK is an industrial air filter manufacturer in India, supporting commercial and factory air filtration for Air Handling Unit (AHU) and Heating, Ventilation and Air Conditioning (HVAC) systems. The High-Efficiency Particulate Air (HEPA) range is available for Original Equipment Manufacturer (OEM) and business-to-business (B2B) enquiries. PARK supplies filters and media, not complete AHUs or dust-collector machines. Explore <Link href="/products/pocket-filters">HVAC pocket filters</Link>, <Link href="/products/hepa-filters">Industrial HEPA Air Filters</Link>, the <Link href="/resources/panel-pocket-hepa-air-filters">panel, pocket and HEPA guide</Link>, <Link href="/filtration-media">filtration media</Link>, <Link href="/industries/mobility">mobility filtration</Link>, and the <Link href="/resources/bag-vs-cartridge-dust-collection">bag versus cartridge guide</Link>.</p>
  <p>PARK combines processes such as needle punching, stitch bonding, thermo-bonding and lamination with a focus on quality and responsible manufacturing. Its community initiatives include health check-ups and eye-care camps.</p>
  <div className="park-about-links"><Link className="underlined-link" href="/about">Learn more about PARK Group <ArrowUpRight size={18}/></Link><Link className="underlined-link" href="/certifications">View certificates &amp; awards <ArrowUpRight size={18}/></Link></div>
  <div className="range-proof" aria-label="PARK Group at a glance"><div><strong>1997</strong><span>Year founded</span></div><div><strong>Panipat</strong><span>Group headquarters</span></div><div><strong>12+</strong><span>Manufacturing plants</span></div></div>
</div></section>

<ProductHighlights/>

<BrochureFeature headingId="home-brochure-title"/>

<Contact/>
</main><Footer/></>;
}
