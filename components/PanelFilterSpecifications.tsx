import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function PanelFilterSpecifications() {
  return <section className="pocket-reference-section panel-filter-specifications" aria-labelledby="panel-filter-specifications-title">
    <h2 id="panel-filter-specifications-title">AHU panel-filter specifications for RFQs</h2>
    <p>PARK lists the options below for panel filters. Confirm the selected grade, dimensions and frame against the AHU schedule and request a product-specific technical datasheet.</p>
    <div className="product-landing-table-scroll"><table>
      <caption>Catalogue-listed panel-filter options and dimensions to confirm</caption>
      <tbody>
        <tr><th scope="row">Media type</th><td>Pleated synthetic nonwoven media. Progressive-density or washable construction is not specified.</td></tr>
        <tr><th scope="row">Filtration class</th><td>EN 779 G4, M5, M6, F7, F8 and F9; ISO 16890 ISO Coarse 75%, ePM10 55% / 70%, ePM2.5 65% and ePM1 70% / 80%. G2, G3 and MERV 4–8 are not listed.</td></tr>
        <tr><th scope="row">Frame options</th><td>Metal or plastic. GI, aluminium and cardboard are not specified; provide the required frame material and housing drawing.</td></tr>
        <tr><th scope="row">Thickness and size</th><td>Standard and special sizes on request. No 12, 25, 50 or 100 mm thickness schedule is published; submit the required depth and face dimensions.</td></tr>
        <tr><th scope="row">Operating temperature</th><td>The catalogue lists 70°C temperature resistance. Confirm the rating and selected assembly for the installation.</td></tr>
      </tbody>
    </table></div>
    <p>For multi-stage AHUs, compare the panel stage with PARK <Link href="/products/pocket-filters">pocket filters</Link> and <Link href="/products/hepa-filters">HEPA filters</Link>. Each stage requires its own grade, fit and airflow review.</p>
    <Link className="button small" href="/contact">Submit AHU Filter Schedule / RFQ <ArrowUpRight size={16}/></Link>
  </section>;
}
