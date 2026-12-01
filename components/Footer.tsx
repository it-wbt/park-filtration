import { Brand } from './Header';
import Image from 'next/image';
import Link from 'next/link';
import './footer-social.css';
const socialLinks = [
 {name:'LinkedIn',href:'https://in.linkedin.com/company/park-non-woven-pvt-ltd',icon:'linkedin'},
 {name:'YouTube',href:'https://www.youtube.com/@parknonwoven5472',icon:'youtube'},
 {name:'Facebook',href:'https://www.facebook.com/parknonwovenofficial/',icon:'facebook'},
 {name:'X',href:'https://x.com/ParkWoven',icon:'x'},
];
const certificationMarks = [
 {label:'ISO 9001:2015',image:'iso-9001-logo.png',href:'/certifications#karnal-certificates',iso:true},
 {label:'ISO 14001:2015',image:'iso-14001-transparent.png',href:'/certifications#karnal-certificates',iso:true},
 {label:'ISO 45001:2018',image:'iso-45001-transparent.png',href:'/certifications#karnal-certificates',iso:true},
 {label:'MSME ZED Gold',image:'zed-gold-logo.png',href:'/certifications#karnal-certificates'},
 {label:'IATF 16949',image:'iatf-16949-logo.png',href:'/certifications#other-plant-certificates'},
];
export default function Footer(){return <footer><div className="footer-main"><div><Brand/><p>Air filters, liquid filters and nonwoven media.<br/>Let’s find the right option for your system.</p><div className="footer-credentials"><div className="footer-credential-logos" aria-label="PARK certifications">{certificationMarks.map(mark=><Link key={mark.label} href={mark.href} aria-label={`View ${mark.label} certificate and its scope`}><Image className={mark.iso?'footer-cert-logo footer-cert-logo-iso':'footer-cert-logo'} src={`/certificates/marks/${mark.image}`} alt={`${mark.label} certification logo`} width={140} height={110} sizes="(max-width: 760px) 18vw, 72px"/><span>{mark.label}</span></Link>)}</div></div></div><div><h4>Explore</h4><Link href="/about">About us</Link><Link href="/#industries">Industries we serve</Link><Link href="/products">Products &amp; comparison</Link><Link href="/certifications">Certificates &amp; awards</Link><a href="/brochures/park-group-brochure.pdf" target="_blank" rel="noopener noreferrer">PARK Group brochure (PDF)</a><Link href="/resources/filter-selection">Filter selection guide</Link><Link href="/resources">Filtration buying guides</Link><Link href="/filtration-media">Filtration media</Link><Link href="/#technology">Our technology</Link></div><div><h4>Connect with us</h4><Link href="/contact">Contact us</Link><a href="mailto:sales@parknonwoven.com">sales@parknonwoven.com</a><Link href="/products">Explore filtration products ↗</Link><nav className="footer-social" aria-label="PARK social media">{socialLinks.map(social=><a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`PARK on ${social.name} (opens in a new tab)`} title={social.name}><img src={`/icons/social/${social.icon}.svg`} width={20} height={20} alt=""/><span>{social.name}</span></a>)}</nav></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PARK Nonwoven. All rights reserved.</span><span>Engineered for a cleaner tomorrow.</span></div></footer>}
