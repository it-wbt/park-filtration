import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function LiquidBagSpecifications() {
  return <section className="pocket-reference-section liquid-bag-specifications" aria-labelledby="liquid-bag-specifications-title">
    <h2 id="liquid-bag-specifications-title">Liquid filter bag specifications for process RFQs</h2>
    <p>Use the catalogue options below to prepare a housing-specific enquiry. Confirm chemical compatibility, rating test basis and operating limits for the selected assembly before approval.</p>
    <div className="product-landing-table-scroll"><table>
      <caption>PARK liquid-bag options and specifications requiring confirmation</caption>
      <tbody>
        <tr><th scope="row">Media options</th><td>Polypropylene (PP) is listed. Polyester (PET) felt and nylon monofilament mesh are not listed for this liquid-bag family.</td></tr>
        <tr><th scope="row">Micron ratings</th><td>Catalogue options: 1.5, 2.5, 7.5, 10 and 34 µm. The requested 1, 5, 25, 50, 100 and 200 µm values are not stated for this product.</td></tr>
        <tr><th scope="row">Sealing ring</th><td>Polypropylene or stainless steel. Polyloc, GI, SS-304 grade and drawstring construction are not specified; provide the housing interface for review.</td></tr>
        <tr><th scope="row">Bag size</th><td>Customer-specific sizes. Size 1 (7 × 16 in), Size 2 (7 × 32 in), Size 3 and Size 4 are not stated; send a bag and housing drawing.</td></tr>
        <tr><th scope="row">Maximum operating temperature</th><td>No limit stated. Supply the normal and peak fluid temperature and request confirmation for the quoted bag.</td></tr>
        <tr><th scope="row">Process applications</th><td>Process water, machine coolants, acids and bases, food and pharmaceutical processes, plating solutions and wastewater are listed. Confirm the exact fluid and product-contact requirements.</td></tr>
      </tbody>
    </table></div>
    <p>Use the <Link href="/resources/liquid-bag-filter-selection">liquid bag filter selection guide</Link> and review PARK’s <Link href="/industries/liquid">industrial liquid filtration applications</Link> before submitting your specification.</p>
    <Link className="button small" href="/contact">Request Sample / Bulk Quote <ArrowUpRight size={16}/></Link>
  </section>;
}
