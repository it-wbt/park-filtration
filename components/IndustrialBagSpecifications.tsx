import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const media = [
  ['Polyester (PET)', 'Listed; needle-felt construction to confirm'],
  ['Polypropylene (PP)', 'Listed; finished-bag construction to confirm'],
  ['Nomex / aramid', 'Listed as Nomex [aramid]; exact grade to confirm'],
  ['PPS', 'Listed; exact grade to confirm'],
  ['PTFE', 'Listed; membrane lamination to confirm'],
];

export default function IndustrialBagSpecifications() {
  return <section className="pocket-reference-section industrial-bag-specifications" aria-labelledby="industrial-bag-specifications-title">
    <h2 id="industrial-bag-specifications-title">Industrial bag-filter media and operating conditions</h2>
    <p>PARK lists these media for industrial dust-collector bags. The supplied catalogue gives no media-specific continuous or peak temperature limits, chemical-resistance ratings or industry-by-media assignments. Request the technical datasheet for the selected bag before approving a substitution.</p>
    <div className="product-landing-table-scroll"><table>
      <caption>Catalogue-listed bag media and information to confirm in the RFQ</caption>
      <thead><tr><th scope="col">Media type</th><th scope="col">Continuous temperature (°C)</th><th scope="col">Peak temperature (°C)</th><th scope="col">Chemical / moisture resistance</th><th scope="col">Target industry</th></tr></thead>
      <tbody>{media.map(([name, note]) => <tr key={name}><th scope="row">{name}<small>{note}</small></th><td>Request selected-media limit</td><td>Request selected-media limit</td><td>Confirm against process dust, gases and moisture</td><td>Confirm against plant and collector duty</td></tr>)}</tbody>
    </table></div>
    <p>Catalogue applications include cement, power generation, steel and foundries, and pharmaceutical and chemical processing. For a pulse-jet or boiler baghouse, send the collector model, bag and cage drawing, cleaning method, normal and peak temperature, dust composition and required quantity.</p>
    <p>Use the <Link href="/resources/dust-collector-filter-bag-selection">dust-collector bag selection guide</Link> and review <Link href="/industries/heavy-duty-industry">heavy-industry filtration applications</Link> before submitting your specification.</p>
    <Link className="button small" href="/contact">Submit Baghouse Specification / RFQ <ArrowUpRight size={16}/></Link>
  </section>;
}
