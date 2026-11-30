import Home from '../components/Home';
import StructuredData from '../components/StructuredData';
import { organizationSchema, pageMetadata } from '../lib/seo';
export const metadata = {
  ...pageMetadata('Industrial Air Filter Manufacturer in India | PARK Filtration','Park Nonwoven Filtration manufactures nonwoven filtration media and air, dust-collection and liquid filters for commercial and industrial buyers in India and worldwide.','/'),
  title: 'Nonwoven Filtration Media & Industrial Filter Manufacturer',
  description: 'In-house manufacturer of nonwoven filter media rolls, pocket filters, HEPA, cabin, dust collector & liquid filter bags. Request TDS & OEM quote.',
};
export default function Page(){return <><Home/><StructuredData data={organizationSchema()}/></>}
