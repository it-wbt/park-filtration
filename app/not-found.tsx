import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
export default function NotFound(){return <><Header/><main id="main-content" className="section empty"><div className="eyebrow">404 / PAGE NOT FOUND</div><h1>Let’s find the right solution.</h1><p>This page isn’t available.</p><Link href="/products" className="button">Explore products</Link></main><Footer/></>}
