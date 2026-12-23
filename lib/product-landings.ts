export type LandingFaq = { question: string; answer: string };
export type LandingSection = {
  title: string;
  paragraphs: string[];
  paragraphLinks?: { before: string; label: string; href: string; after?: string }[];
};
export type ProductLandingContent = {
  slug: string;
  baseSlug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: LandingSection[];
  specifications: [string, string][];
  applications: string[];
  faqs: LandingFaq[];
  resources: { label: string; href: string }[];
  ctaHeading?: string;
  ctaText?: string;
};

export const productLandings: Record<string, ProductLandingContent> = {
  'panel-filters': {
    slug:'panel-filters',baseSlug:'panel-filter',
    title:'Panel Air Filters & AHU Pre-Filters | PARK India',
    description:'Specify a pleated panel air filter for an AHU or industrial HVAC duct. Compare grades, metal or plastic frames and sizes with PARK India.',
    h1:'Panel Filters',
    intro:'PARK manufactures pleated air filters using synthetic nonwoven panel media for Heating, Ventilation and Air Conditioning (HVAC) systems, including a commercial Air Conditioning (AC) duct air filter or Air Handling Unit (AHU) pre-filter. For commercial indoor air quality (IAQ), specify the stage, frame dimensions, grade, seal and design airflow for a fit review.',
    sections:[
      {title:'Panel filters for commercial AHUs',paragraphs:[
        'A panel filter places pleated synthetic nonwoven media in a frame. PARK lists HVAC, cleanroom, office, school and hospital ventilation among its applications. Specify the intended stage, collector or housing opening, airflow and downstream filter arrangement before choosing a grade.',
        'For multi-stage air handling, compare the panel specification with the installed pocket or HEPA stage. A catalogue class alone does not establish coil protection, downstream service life or overall system performance; request the selected filter data and review the full AHU schedule.',
      ]},
      {title:'Catalogue grades and construction',paragraphs:[
        'PARK lists EN 779 references G4, M5, M6, F7, F8 and F9, plus ISO 16890 options ISO Coarse 75%, ePM10 55% and 70%, ePM2.5 65%, and ePM1 70% and 80%. Confirm which grade is available for the selected panel construction and size.',
        'Metal and plastic frames, standard and special sizes, and a 70°C temperature-resistance figure are listed. The catalogue does not define GI, aluminium, cardboard, washable media, progressive-density construction or standard thicknesses for this family.',
      ]},
      {title:'Prepare an AHU panel-filter Request for Quotation (RFQ)',paragraphs:[
        'Send the AHU model and filter schedule, current part reference, outside dimensions, depth, mounting direction, required grade, design airflow, allowable pressure drop, operating temperature and quantity. Include a drawing or photographs of the frame and seal.',
        'Ask for the technical datasheet and fit confirmation for the quoted assembly. If the project specifies G2, G3, MERV 4–8 or a washable filter, include that requirement explicitly so availability and test evidence can be checked.',
      ]},
    ],
    specifications:[
      ['Media','Pleated synthetic nonwoven media'],
      ['EN 779 references','G4, M5, M6, F7, F8, F9; confirm selected grade'],
      ['ISO 16890 options','ISO Coarse 75%; ePM10 55% / 70%; ePM2.5 65%; ePM1 70% / 80%'],
      ['Frame options','Metal or plastic; exact material to confirm'],
      ['Sizes','Standard and special sizes on request'],
      ['Catalogue temperature resistance','70°C; confirm selected assembly and test basis'],
    ],
    applications:['Commercial HVAC and AHUs','Cleanrooms','Offices','Schools','Hospitals','Railway coach ventilation'],
    faqs:[
      {question:'What is the difference between a panel filter and a pocket filter?',answer:'A panel filter uses pleated media in a framed, relatively shallow format. A pocket filter uses extended media pockets in an air-handling assembly. A schedule may describe the first stage as a panel pre-filter or pre filter. Check the equipment schedule, available depth, airflow and required grade before choosing either format.'},
      {question:'Which grades are listed for PARK panel filters?',answer:'The catalogue lists EN 779 G4, M5, M6, F7, F8 and F9 and several ISO 16890 options. Confirm the selected grade, size and test data for the exact panel.'},
      {question:'Are PARK panel filters washable?',answer:'The supplied catalogue does not state that these panel filters are washable. Request the cleaning and maintenance instructions for the selected construction before reuse.'},
      {question:'Which frame materials and thicknesses can be specified?',answer:'Metal or plastic frames and standard or special sizes are listed. GI, aluminium, cardboard and 12, 25, 50 or 100 mm thicknesses are not specified; send the AHU drawing for confirmation.'},
      {question:'What should an Air Handling Unit (AHU) Request for Quotation (RFQ) for a panel filter include?',answer:'Send the AHU schedule, housing and frame dimensions, required class, design airflow, temperature, existing part reference and quantity. Ask for the Technical Datasheet (TDS) and fit confirmation for the quoted assembly.'},
    ],
    resources:[{label:'Filter selection guide',href:'/resources/filter-selection'}],
  },
  'pocket-filters': {
    slug: 'pocket-filters', baseSlug: 'pocket-filter',
    title: 'Industrial HVAC Pocket Air Filter Manufacturer India | PFA, PFAH, HV2 & HV3',
    description: 'Synthetic HVAC pocket & AHU bag filters (G4–F9, ISO 16890). Metal or plastic frames, custom sizes. Send dimensions & airflow for B2B quotes.',
    h1: 'Pocket & Pre-Filter Air Filters for HVAC & AHUs',
    intro: 'PARK supplies synthetic pocket air filters for Heating, Ventilation and Air Conditioning (HVAC) systems, including a secondary filter in an Air Handling Unit (AHU). Buyers may call this a fine filter or AHU bag filter; specify the grade, airflow, dimensions, pocket layout and quantity for an original equipment manufacturer (OEM) or business-to-business (B2B) enquiry. Pre-filter pockets and dust-collector bags serve different systems and are not interchangeable.',
    sections: [
      { title: 'What Is a Pocket Air Filter and How Does It Work?', paragraphs: [
        'A pocket air filter is an HVAC filter with flexible media formed into pockets on a supporting frame. Air passes through the media, which retains particles. Pocket depth, layout, grade, frame and airflow affect selection; the word “pocket” alone states neither efficiency nor pressure drop.',
        'For an AHU replacement, match the system schedule and installed part. Confirm face dimensions, depth, header, seal and airflow. HVAC pocket filters are not interchangeable with industrial dust-collector bags.',
      ]},
      { title: 'Choose a Pocket Filter Grade for Your AHU', paragraphs: [
        'PARK lists ISO 16890 references of ISO Coarse 75%, ePM10 55% and 70%, ePM2.5 65%, and ePM1 70% and 80%, plus EN 779 references G4, M5, M6, F7, F8 and F9. These are catalogue options; availability by size or series needs confirmation.',
        'Specify the class in the project documents and request technical data for the exact product. Keep EN 779 references separate from ISO 16890; do not assume direct conversion or transfer a rating between sizes without evidence.',
      ], paragraphLinks: [
        { before: 'For the role of each air-filter format, see the ', label: 'panel, pocket, and HEPA air filters', href: '/resources/panel-pocket-hepa-air-filters', after: '.' },
      ]},
      { title: 'Check OEM Pocket Filter References Before Ordering', paragraphs: [
        'The supplied PARK catalogue does not define PFA, PFAH, HV2, HV3, HVL, HXA, LHF or PBRH as PARK model codes or verified equivalents. Treat them as buyer-supplied references until the exact assembly is checked.',
        'Send the original label, drawing and system specification. Ask PARK to confirm each code, grade, dimensions, pocket layout and intended application before comparing products.',
      ]},
      { title: 'Pocket Filter Media and Seam Construction', paragraphs: [
        'PARK identifies synthetic media but does not specify progressive density, electrostatic meltblown, non-shedding test results or ultrasonic welding for pocket filters. If your specification requires these features, request a product-specific datasheet.',
        'Ultrasonic welding and stitching describe seam methods; neither proves efficiency, leakage control or fibre performance. Ask how pockets are constructed and request supporting tests for the exact size, grade and airflow.',
      ], paragraphLinks: [
        { before: 'Explore the listed materials and processes on the ', label: 'nonwoven filtration media rolls', href: '/filtration-media', after: ' page; confirm raw-roll format and dimensions for your specific requirement.' },
      ]},
      { title: 'Standard Pocket Air Filter Sizes and Configurations', paragraphs: [
        'PARK lists standard and special pocket-filter sizes. For a replacement, provide the measured frame width, height and depth, pocket layout, seal and equipment drawing so the required configuration can be matched.',
        'Metal and plastic frame options are listed. Confirm the selected frame and installation fit against the AHU before ordering.',
      ]},
      { title: 'Applications Listed for PARK Pocket Filters', paragraphs: [
        'PARK lists HVAC and air handling, industrial environments, medical facilities, hospitals, laboratories, shopping centres, public institutions and paint booths. These are stated application areas, not guaranteed fit for every process.',
        'Pharmaceutical cleanroom pre-filtration and gas-turbine intake are not specified for this product. Share operating conditions and required evidence, then request written suitability confirmation.',
      ]},
      { title: 'Airflow, Pressure Drop and Fan Energy', paragraphs: [
        'Evaluate pressure drop at the specified airflow for the selected size, grade and construction. PARK publishes no model-specific initial or final values in the supplied catalogue. Request a curve or test data for the quoted configuration.',
        'Fan energy depends on the AHU, controls, operating hours and filter loading. Compare pressure-drop data at the same airflow and condition; have the system designer assess energy impact.',
      ]},
      { title: 'Prepare a Manufacturer and OEM Enquiry', paragraphs: [
        'Send the AHU make and model, installed filter label, grade, airflow, allowable pressure drop, dimensions, pocket layout, seal and quantity. Attach a drawing or photos for any PFA, PFAH, HV2, HV3, HVL, HXA, LHF or PBRH reference.',
        'Ask the supplier to confirm grade, frame material, dimensions, seam construction and test information. If you need a technical datasheet or sample pocket, request availability and timing; the catalogue does not establish either.',
      ], paragraphLinks: [
        { before: 'Browse the ', label: 'industrial air and liquid filtration products', href: '/products', after: ' catalogue for the wider range.' },
        { before: 'Use the ', label: 'industrial filter selection guide', href: '/resources/filter-selection', after: ' to organize the specification.' },
      ]},
    ],
    specifications: [
      ['Media', 'Synthetic media'],
      ['EN 779 catalogue references', 'G4, M5, M6, F7, F8 and F9'],
      ['ISO 16890 catalogue references', 'ISO Coarse 75%; ePM10 55% / 70%; ePM2.5 65%; ePM1 70% / 80%'],
      ['Frame options', 'Metal or plastic'],
      ['Size availability', 'Standard and special sizes'],
    ],
    applications: ['HVAC and air-handling systems', 'Industrial environments', 'Medical facilities and hospitals', 'Laboratories', 'Shopping centres', 'Public institutions', 'Paint booths'],
    faqs: [
      { question: 'What is a pocket air filter?', answer: 'An HVAC filter with flexible media pockets on a support frame. Match its grade, airflow, dimensions and frame to the AHU.' },
      { question: 'Can PARK cross-reference PFA, PFAH, HV2, HV3, HVL, HXA, LHF or PBRH?', answer: 'PFA, PFAH, HV2 and HV3 are buyer-supplied reference codes; PARK\'s catalogue does not map those codes to product types or verified equivalents. Share the original label, frame dimensions, pocket count and depth, required grade (G4–F9), airflow, and drawing so our team can review compatibility and propose a suitable synthetic pocket filter.' },
      { question: 'Which pocket-filter sizes does PARK list?', answer: 'The catalogue lists standard and special sizes. Provide the measured frame dimensions and equipment drawing to confirm the required configuration and fit.' },
      { question: 'How does ultrasonic-welded synthetic media differ from fiberglass pocket media?', answer: 'These terms describe media type and seam method. PARK lists synthetic media but does not specify fiberglass or ultrasonic seams; request construction and test data.' },
    ],
    ctaHeading: 'Request a pocket-filter specification review',
    ctaText: 'Send the AHU model, filter label, drawing, required grade and airflow. If your approval process needs a technical datasheet or sample pocket, ask us to confirm availability and timing with the proposed OEM quote.',
    resources: [
      { label: 'Panel, pocket and HEPA air-filter selection guide', href: '/resources/panel-pocket-hepa-air-filters' },
      { label: 'Industrial filter selection guide', href: '/resources/filter-selection' },
      { label: 'Paint booth filter selection guide', href: '/resources/paint-booth-filter-guide' },
    ],
  },
  'industrial-bag-filters': {
    slug: 'industrial-bag-filters', baseSlug: 'bag-filter',
    title: 'Dust Collector Filter Bag Manufacturer in India | PARK',
    description: 'Specify industrial dust collector filter bags for cement plants, boiler systems and other process dust duties. Send collector dimensions and operating data.',
    h1: 'Industrial Bag Filters',
    intro: 'PARK supplies industrial dust filters, including dust collector filter bags for factory dust collection in cement, steel, power, pharmaceutical and chemical plants. For a factory dust filter or replacement dust filter bag, share the size, attachment and collector drawing. If the drawing calls for a nonwoven filter bag, include the media and any finish; for boiler duties, add dust, moisture and normal and peak temperatures.',
    sections: [
      { title: 'Industrial filter bags for dust collection', paragraphs: [
        'Industrial bag filters separate particulate matter from process air in a bag filter dust collector. The bag, attachment, support and cleaning arrangement must match the collector. PARK lists this family for cement plants, steel and foundries, power generation, chemical and pharmaceutical processing, mining, food, woodworking, material handling and paint or coating applications.',
        'Plant buyers comparing bag filter suppliers or bag filter manufacturers in India should specify the dust stream and collector duty. A listed industry is a starting point for technical review, not proof that one medium fits every installation.',
      ]},
      { title: 'Catalogue-listed materials', paragraphs: [
        'PARK’s supplied catalogue lists PET (polyester), PPS, PTFE, glass fibre, aramid, polypropylene (PP), homopolymer acrylic (HPA) and P84 among the industrial bag-filter media options. These materials are not interchangeable, and the catalogue does not assign each one to every application, temperature or chemical condition. Request confirmation of the exact medium and finished bag configuration.',
        'Quote the specified material or grade exactly. Include required test documents and ask whether they apply to the proposed assembly; a fibre name alone does not establish performance or operating limits.',
      ]},
      { title: 'Match size and mounting to the collector', paragraphs: [
        'The catalogue lists standard and special sizes, with metal or plastic ring and frame options. A replacement still needs to match the tube sheet, bag filter cage or support arrangement, bag length, attachment and sealing interface. Provide the collector make and model, existing part number, drawing and measured dimensions. Photographs of the top connection and the full bag can clarify the assembly when a drawing is unavailable.',
        'No universal dimensions or tolerance schedule is published. Use the collector drawing to specify bag diameter, length and attachment details, then verify fit before ordering.',
      ]},
      { title: 'Describe the process conditions', paragraphs: [
        'Useful technical inputs include dust composition, particle characteristics, moisture exposure, normal and peak process temperature, chemical exposure, airflow, cleaning method and operating cycle. These are buyer-side requirements; they are not published PARK performance limits. The selected material and assembly must be checked against the actual collector and process conditions.',
        'If a bag failed early, share a photograph, maintenance history and any process change. Describe damage, blinding or abrasion; a diagnosis still needs evidence from the actual installation.',
      ]},
      { title: 'Pulse-jet, boiler and cement-plant RFQs', paragraphs: [
        'For a pulse jet bag filter or boiler bag filter enquiry, include the collector drawing, cleaning sequence, normal and peak temperature, dust composition and any chemical or moisture exposure. These are system requirements; the catalogue does not confirm a universal pulse-jet construction or boiler operating limit.',
        'For a bag filter in a cement plant, steelworks or pharmaceutical collector, request the media and assembly datasheet for the selected duty. If the project calls for a Nomex bag filter, PARK lists Nomex [aramid] among its media options, but the selected grade, construction and operating limits still need written confirmation.',
      ]},
      { title: 'Prepare a comparable quotation request', paragraphs: [
        'Send the collector reference, current bag specification, dimensions, ring or frame requirements, process description, operating information, requested medium and quantity. Attach the drawing and list any documents required for technical approval. Ask the supplier to confirm the exact assembly, selected material and supporting performance evidence in writing.',
        'For a fair comparison, keep any proposed material or construction substitution visible for engineering and procurement review.',
      ]},
    ],
    specifications: [
      ['Catalogue media options', 'PET, PPS, PTFE, glass fibre, aramid, PP, HPA and P84; confirm selected material'],
      ['Sizes', 'Standard and special sizes listed; exact dimensions require confirmation'],
      ['Ring / frame', 'Metal or plastic options listed; confirm collector interface'],
      ['Bag dimensions', '[INSERT EXACT DIAMETER] × [INSERT EXACT LENGTH]'],
      ['Operating temperature', '[INSERT PROCESS TEMPERATURE RANGE]'],
      ['Pressure drop / airflow', '[INSERT REQUIRED AIRFLOW] / [INSERT ALLOWABLE PRESSURE DROP]'],
      ['Efficiency and test evidence', '[INSERT REQUIRED CLASS AND TEST REPORT FOR SELECTED ASSEMBLY]'],
      ['GSM', '[INSERT EXACT GSM FOR SELECTED MEDIA]'],
    ],
    applications: ['Cement and construction', 'Steel and metals', 'Foundries', 'Power plants', 'Chemical and pharmaceutical processing', 'Mining and minerals', 'Food processing', 'Wood and furniture', 'Material handling', 'Automotive and general manufacturing', 'Paint and coating'],
    faqs: [
      { question: 'Which materials are listed for PARK dust-collector bags?', answer: 'The supplied catalogue lists PET, PPS, PTFE, glass fibre, aramid, PP, HPA and P84. Confirm which material is available and appropriate for the specific dust, collector and process conditions.' },
      { question: 'What continuous temperature can a PARK industrial bag filter withstand?', answer: 'The supplied catalogue does not publish continuous or peak temperature limits by material. Share the normal and peak process temperatures and request the selected bag media datasheet before approval.' },
      { question: 'Can I specify a Nomex bag for a pulse-jet or boiler collector?', answer: 'PARK lists Nomex [aramid] as a bag-filter media option. Pulse-jet cleaning compatibility, boiler duty, the exact aramid construction and operating limits need confirmation for the selected collector and filter assembly.' },
      { question: 'What should I send for a dust-collector bag quotation?', answer: 'Send the collector make and model, existing bag reference, dimensions or drawing, attachment details, dust and process description, temperature, cleaning method, requested material, quantity and documentation requirements.' },
    ],
    resources: [
      { label: 'Dust collector filter-bag selection guide', href: '/resources/dust-collector-filter-bag-selection' },
      { label: 'Bag vs cartridge dust-collection guide', href: '/resources/bag-vs-cartridge-dust-collection' },
      { label: 'Industrial filter selection guide', href: '/resources/filter-selection' },
    ],
  },
  'hepa-filters': {
    slug: 'hepa-filters', baseSlug: 'hepa-filter',
    title: 'Industrial HEPA Filter Manufacturer India | Cleanroom & OEM',
    description: 'Pure B2B OEM manufacturer of industrial HEPA filters for pharma cleanrooms, HVAC AHUs & critical facilities. Custom sizes, EN 1822 / ISO 29463 grades & bulk supply.',
    h1: 'HEPA Filters',
    intro: 'PARK supplies High-Efficiency Particulate Air (HEPA) filters for cleanroom (clean room), hospital, laboratory (lab) and pharma air-filter requirements. The catalogue also lists an Ultra-Low Penetration Air (ULPA) U15 option alongside EPA, HEPA and ULPA classes. For an Air Handling Unit (AHU) HEPA filter, share the required class, airflow, housing fit and product-specific test documentation; particle sizes may be stated in micrometres (µm). PARK supplies filters and assemblies, not complete AHUs, laminar air flow cabinets or hoods, or modular operation-theatre suites. We support business-to-business (B2B) and original equipment manufacturer (OEM) enquiries.',
    sections: [
      { title: 'Fine-filtration filters for controlled air', paragraphs: [
        'The PARK HEPA product family is listed for cleanrooms, laboratories, pharmacy, medical equipment, data centres and the food industry. These application areas can have different system requirements and approval processes. Identify the filter stage, the process requirement and the equipment design before choosing a grade or construction.',
        'PARK’s catalogue describes media made from borosilicate micro-glass fibres and synthetic components. Air passes through the fine media and airborne particles are retained. The actual performance depends on the selected grade and finished filter configuration; a general product-family description should not be used as a test result for an individual filter.',
      ]},
      { title: 'Understand the listed grade references', paragraphs: [
        'The supplied product information includes EN 1822 options E10, E11, E12, H13, H14 and U15. It also lists ISO 29463 group references: ISO 15–30 E, ISO 35–45 H and ISO 50 U. These identifiers refer to different classification ranges and should be matched to the project specification. Do not assume every grade, format or seal is available in every dimension.',
        'Ask for the report and classification applicable to the exact filter model and configuration being quoted. If the project names H13 or H14, repeat that requirement precisely and request the corresponding test documentation. Do not apply a numeric efficiency value to the entire product range unless a document supports it for the selected assembly and test basis.',
      ]},
      { title: 'Seal and housing fit are part of the specification', paragraphs: [
        'The catalogue lists different seal types. Confirm the housing interface, filter dimensions, gasket or seal arrangement and installation direction from the equipment drawing. A filter that fits the opening but does not seal correctly may allow air to bypass the media, which can undermine the intended filtration stage.',
        'Provide the equipment manufacturer and model, current filter label, overall dimensions and a drawing or clear photographs. Ask the supplier to verify the frame size, seal profile, depth, airflow, pressure-drop limit and tolerance for the selected unit.',
      ]},
      { title: 'Define airflow and operating requirements', paragraphs: [
        'Share the design airflow and allowable pressure drop from the air-handling specification. Include operating temperature, humidity or other environmental conditions if they are relevant to the application. These figures are system-specific and are not universal PARK product values. Request technical data for the exact grade, size, media pack and seal.',
        'The fine filter may be one stage within a larger air-handling system. Provide information about upstream filtration and installation conditions when they affect the selection. Changes to filter grade or system resistance should be reviewed by the responsible designer or facilities team.',
      ]},
      { title: 'Applications and technical review', paragraphs: [
        'For cleanrooms, laboratories, pharmacy, medical equipment, data centres and food-industry environments, the buyer should identify the relevant process or facility specification. A listed sector does not establish a particular cleanroom class, regulatory approval, sterile condition or contamination-control outcome. Keep the technical claim connected to the approved specification and the filter-specific evidence.',
        'For an enquiry, send the required grade and standard, equipment reference, size, seal type, airflow, pressure-drop limit, quantity and required documents. Request confirmation of the offered construction and the test report before accepting a substitution or releasing an order.',
      ]},
      { title: 'Request a filter-specific quotation', paragraphs: [
        'A complete request allows the proposed product to be checked against the actual housing and specification. Include the drawing, filter label, required classification, operating point and approval-document list. If details are missing, mark them as open requirements rather than relying on an assumed standard size or performance figure.',
        'PARK can discuss the catalogue-listed fine-filtration options and the seal types available for review. The final product specification, technical evidence and system fit should be confirmed in writing for the selected configuration.',
      ]},
    ],
    specifications: [
      ['Media', 'Borosilicate micro-glass fibres with synthetic components'],
      ['Catalogue EN 1822 references', 'E10, E11, E12, H13, H14 and U15'],
      ['Catalogue ISO 29463 references', 'ISO 15–30 E; ISO 35–45 H; ISO 50 U'],
      ['Seal', 'Different seal types listed; confirm required interface'],
      ['Dimensions', '[INSERT EXACT WIDTH × HEIGHT × DEPTH]'],
      ['Airflow / pressure drop', '[INSERT DESIGN AIRFLOW] / [INSERT ALLOWABLE PRESSURE DROP]'],
      ['Operating conditions', '[INSERT TEMPERATURE AND HUMIDITY REQUIREMENTS]'],
      ['Efficiency and report', '[INSERT SELECTED GRADE AND FILTER-SPECIFIC TEST REPORT]'],
    ],
    applications: ['Cleanrooms', 'Laboratories', 'Pharmacy', 'Medical equipment', 'Data centres', 'Food industry'],
    faqs: [
      { question: 'Does every PARK HEPA filter have the same efficiency?', answer: 'No. The catalogue lists multiple EN 1822 and ISO 29463 grade references. Confirm the selected classification and ask for the test report that applies to the exact filter configuration.' },
      { question: 'Can I specify an H13 or H14 HEPA filter?', answer: 'H13 and H14 are among the catalogue-listed options. Provide the required standard, size, airflow, seal and system details, then request product-specific confirmation and supporting test documentation.' },
      { question: 'What information is needed to match a HEPA filter?', answer: 'Provide the equipment model, existing filter label, width, height, depth, seal arrangement, airflow, pressure-drop allowance, required grade and any approval documents needed.' },
      { question: 'Does a HEPA filter remove gases and odours?', answer: 'The PARK HEPA listing describes fine-particle air filtration. Do not assume gas or odour adsorption from a particle-filter grade; specify that function separately and ask which product evidence supports it.' },
    ],
    resources: [
      { label: 'Panel, pocket and HEPA air-filter selection guide', href: '/resources/panel-pocket-hepa-air-filters' },
      { label: 'Industrial filter selection guide', href: '/resources/filter-selection' },
    ],
  },
  'cabin-air-filters': {
    slug: 'cabin-air-filters', baseSlug: 'cabin-air-filter',
    title: 'Car Cabin Air Filter Manufacturer for OEMs | PARK',
    description: 'Compare car cabin air filters and cabin filter media for OEM programmes. Send the vehicle platform, filter drawing and required airflow to PARK.',
    h1: 'Cabin Air Filters',
    intro: 'PARK manufactures automotive cabin air filters for passenger ventilation and vehicle Air Conditioning (AC) systems. A car cabin filter treats passenger air; particle variants capture particles, while activated carbon is listed for odours and certain gases. For a bus or commercial-vehicle cabin-filter enquiry, share the platform, drawing and airflow for an original equipment manufacturer (OEM) or business-to-business (B2B) review. If volatile organic compounds (VOCs) are a target, name them for product-specific confirmation.',
    sections: [
      { title: 'Cabin filtration for vehicle ventilation', paragraphs: [
        'A cabin air filter treats air entering the passenger compartment through the vehicle ventilation system. It is different from an engine intake filter and from a compact filter used inside a separate in-car purifier. Confirm which assembly is being replaced before comparing dimensions or media functions.',
        'The PARK catalogue describes cabin products for passenger vehicles and automotive cabin ventilation. The available variants have different functions, so first identify whether the requirement concerns particles, fine dust, odours or a combination. Vehicle make and model, the current filter part number and the housing dimensions help check the fit.',
      ]},
      { title: 'Compare the listed cabin-filter variants', paragraphs: [
        'The particulate variant is described for dust, pollen and PM10-sized particles. An activated-carbon variant adds an adsorption function for certain gases and odours. The fine-dust option is identified as PM2.5, while the product range also lists bio-functional and HEPA variants. These names identify options in the catalogue; they do not define a single common efficiency or operating range.',
        'If a particular contaminant or performance threshold is important, name it in the enquiry and request evidence for the selected variant. Carbon adsorption depends on the target substance and conditions. Do not infer gas-removal performance from a particle-filter description, or apply one variant’s data to another construction.',
      ]},
      { title: 'Confirm fitment before ordering', paragraphs: [
        'Cabin-filter dimensions and attachment features can differ between vehicles. Provide the vehicle make, model, year or platform where relevant, the existing filter reference, and the filter’s length, width and depth. A drawing or clear photograph can help identify the frame, seal and orientation. Confirm fitment against the vehicle or replacement-part specification before ordering.',
        'The supplied PARK catalogue does not provide a complete vehicle-by-vehicle fitment list or universal dimensions. Confirm the vehicle fitment, filter dimensions, frame and seal against the existing part or drawing before ordering.',
      ]},
      { title: 'Discuss airflow and media requirements', paragraphs: [
        'The cabin ventilation system needs an appropriate airflow through the installed filter. Share any airflow or pressure-drop requirement in the vehicle or system specification and ask for selected-product data. The source material does not establish one pressure-drop figure for every cabin-filter variant or vehicle.',
        'If the requirement is fine-particle filtration, carbon adsorption or another listed function, clarify which is essential and which is optional. The appropriate variant must fit the available housing and operating conditions. Do not rely on a generic model name as proof of a specific removal rate or service life.',
      ]},
      { title: 'Use claims and supporting data carefully', paragraphs: [
        'Product claims should match the selected filter and supporting documents. For a particulate or PM2.5 request, ask which test method and particle-size basis apply. For an activated-carbon request, identify the gas or odour concern and ask what evidence is available for that substance. For a bio-functional or HEPA variant, request the precise product information and report that supports the stated feature.',
        'The product catalogue lists the variants but does not provide every fitment, efficiency value, pressure-drop curve or replacement interval. Do not copy performance information between variants. Confirm the exact product data before publishing a vehicle compatibility or filtration-performance claim.',
      ]},
      { title: 'Prepare a fitment enquiry', paragraphs: [
        'Send the vehicle details, current filter label or part number, dimensions, housing photographs, requested variant and estimated quantity. Include any airflow or performance requirement supplied by the vehicle or ventilation-system documentation. If the filter is a replacement, compare the proposed drawing and fit details with the existing assembly.',
        'PARK can review the listed cabin-filter options and identify which product details need confirmation. Ask for written confirmation of the variant, dimensions, frame, media function and available supporting evidence for the actual requirement.',
      ]},
    ],
    specifications: [
      ['Variants listed', 'Particulate, activated carbon, fine-dust PM2.5, bio-functional and HEPA'],
      ['Particulate description', 'Dust, pollen and PM10-sized particle capture listed'],
      ['Activated carbon', 'Odour and certain-gas adsorption function listed; confirm target and evidence'],
      ['Vehicle fitment', '[INSERT MAKE / MODEL / YEAR OR PLATFORM]'],
      ['Dimensions / frame', '[INSERT EXACT WIDTH × HEIGHT × DEPTH AND SEAL DETAILS]'],
      ['Airflow / pressure drop', '[INSERT VEHICLE SYSTEM REQUIREMENT]'],
      ['Media weight', '[INSERT EXACT GSM, IF APPLICABLE]'],
      ['Performance evidence', '[INSERT VARIANT-SPECIFIC TEST METHOD AND REPORT]'],
    ],
    applications: ['Passenger vehicles', 'Automotive cabin ventilation'],
    faqs: [
      { question: 'Which cabin air-filter variants does PARK list?', answer: 'The supplied product catalogue lists particulate, activated-carbon, fine-dust PM2.5, bio-functional and HEPA cabin-filter variants. Confirm availability and fitment for the vehicle and selected assembly.' },
      { question: 'Does an activated-carbon cabin filter remove all gases?', answer: 'No universal gas-removal claim is established. The catalogue describes adsorption for certain gases and odours. Specify the target substance and request product-specific supporting data.' },
      { question: 'What details are needed to confirm cabin-filter fit?', answer: 'Share the vehicle make and model, current filter part number, dimensions, housing or filter photographs, requested variant and any airflow requirement.' },
      { question: 'Can a cabin air filter replace an engine air filter?', answer: 'No. A cabin filter treats passenger ventilation air; an engine air filter treats engine intake air. Confirm the product family and vehicle assembly before ordering.' },
    ],
    resources: [
      { label: 'Industrial filter selection guide', href: '/resources/filter-selection' },
    ],
  },
  'liquid-bag-filters': {
    slug: 'liquid-bag-filters', baseSlug: 'liquid-filter',
    title: 'PP Liquid Filter Bag Manufacturer in India | PARK',
    description: 'Specify a polypropylene liquid filter bag for process water, coolant or chemical filtration. Choose from listed micron ratings and share your housing details.',
    h1: 'Liquid Bag Filters',
    intro: 'PARK supplies Polypropylene (PP) liquid filter bags for process water and chemical filtration enquiries. The catalogue lists 1.5, 2.5, 7.5, 10 and 34 micron (µm) filter-bag options for industrial liquid filtration. For a process liquid filter or food-industry, beverage or pharmaceutical process enquiry, share fluid compatibility and food-contact requirements for confirmation. Send the fluid, flow, bag dimensions, sealing ring and quantity for a business-to-business (B2B) quotation.',
    sections: [
      { title: 'Liquid bag filtration for process applications', paragraphs: [
        'A liquid bag filter passes fluid through a filter medium that retains suspended particles. PARK lists polypropylene media for liquid bags and applications that include process water, machine coolants, food and pharmaceutical processing, acids and bases, amines, organic solvents, plating solutions, wastewater and other industrial water-treatment processes.',
        'An application name does not establish chemical compatibility or guarantee a particular treatment result. Describe the actual liquid and the contaminant to be retained. Bag filtration for suspended solids should not be represented as removing dissolved chemicals or every biological contaminant unless a separate product-specific specification supports that function.',
      ]},
      { title: 'Select a listed micron option with its test basis', paragraphs: [
        'The supplied product information lists nominal rating options of 1.5, 2.5, 7.5, 10 and 34 micrometres. Confirm which selected rating is available for the requested bag and how the value is defined or tested. A micron number alone does not describe the full filter performance, flow capacity or retention result under every operating condition.',
        'Specify the particle size or downstream protection requirement, fluid cleanliness target and any test method named in the project documents. Ask for evidence linked to the exact media and finished bag. Do not assume that all listed ratings are available in every size or that the smallest number is automatically the right choice.',
      ]},
      { title: 'Check fluid compatibility and operating conditions', paragraphs: [
        'Provide the fluid identity, concentration where relevant, temperature, pressure, flow rate and any cleaning or process-cycle details. For chemical service, identify the substance precisely and include the conditions that could affect the filter. These inputs are needed to review compatibility; the catalogue does not publish a universal operating-temperature, pressure or flow limit for every liquid bag.',
        'If the process is food, pharmaceutical or otherwise controlled, list the documentation and product-contact requirements your approval process needs. Ask which details can be confirmed for the selected assembly. Do not infer a compliance status from the application list alone.',
      ]},
      { title: 'Match bag dimensions and sealing ring to the housing', paragraphs: [
        'The catalogue lists customer-specific bag sizes and polypropylene or stainless-steel sealing-ring options. Provide the housing make and model, existing bag reference, bag length and diameter, ring dimensions and installation arrangement. Include a drawing or photograph of the bag and housing to make fit review more direct.',
        'The sealing interface must match the housing to help prevent bypass. Share the bag dimensions and ring type from the equipment drawing so the required interface can be confirmed for the product being quoted.',
      ]},
      { title: 'Plan the system around flow and contamination load', paragraphs: [
        'Flow rate and the amount of suspended contamination influence how a filter operates in the process. Share the normal and peak flow, pressure conditions, contaminant description and any downstream equipment the bag protects. Request the product data and service guidance for the selected rating, size and fluid rather than assuming a universal replacement interval.',
        'If there is an existing filter, include its label, current performance issue and operating history. A request describing only a micron value may not provide enough information to check housing fit, compatibility or the process objective.',
      ]},
      { title: 'Prepare a complete liquid-filter enquiry', paragraphs: [
        'A useful enquiry includes fluid identity, contaminant, desired micron rating, required flow and pressure, operating temperature, housing reference, bag dimensions, sealing-ring material, quantity and required documentation. Attach the existing part label or drawing where possible. If the process requirement is not yet fixed, identify which details need a technical discussion.',
        'PARK can review the catalogue-listed polypropylene liquid bag options and help identify the values that need product-specific confirmation. Request written confirmation of rating, media, fit, operating limits and any supporting test basis before approving a purchase.',
      ]},
    ],
    specifications: [
      ['Media', 'Polypropylene (PP) listed'],
      ['Catalogue micron options', '1.5, 2.5, 7.5, 10 and 34 µm; confirm selected rating and test basis'],
      ['Bag sizes', 'Customer-specific sizes listed; confirm dimensions'],
      ['Sealing rings', 'Polypropylene or stainless steel listed'],
      ['Flow / pressure', '[INSERT REQUIRED FLOW RATE] / [INSERT OPERATING PRESSURE]'],
      ['Temperature / fluid', '[INSERT EXACT FLUID AND TEMPERATURE CONDITIONS]'],
      ['Bag / ring dimensions', '[INSERT EXACT BAG SIZE AND RING INTERFACE]'],
      ['Performance evidence', '[INSERT SELECTED RATING AND SUPPORTING TEST INFORMATION]'],
    ],
    applications: ['Process water', 'Machine coolants', 'Food and pharmaceutical processes', 'Acids and bases', 'Amines', 'Organic solvents', 'Plating solutions', 'Desalination', 'Wastewater and groundwater treatment'],
    faqs: [
      { question: 'What is micron rating in a liquid filter bag?', answer: 'A micron (µm) rating is the stated particle-size option for a liquid filter bag; it does not by itself describe the full filtration result. PARK lists 1.5, 2.5, 7.5, 10 and 34 µm options. Confirm the selected rating, test basis, fluid, flow and housing fit.' },
      { question: 'Which micron ratings are listed for PARK liquid filter bags?', answer: 'The supplied catalogue lists 1.5, 2.5, 7.5, 10 and 34 micrometre options. Confirm the selected rating, availability and test basis for the specific bag and process.' },
      { question: 'Which sealing rings can I request?', answer: 'The catalogue lists polypropylene and stainless-steel sealing-ring options. Share the housing model and ring dimensions so the required interface can be checked.' },
      { question: 'Will a polypropylene bag work with my process liquid?', answer: 'Compatibility depends on the exact fluid, concentration, temperature and operating conditions. Provide those details and request confirmation for the selected bag; do not assume suitability from a broad application category.' },
      { question: 'Does a liquid bag filter remove dissolved chemicals?', answer: 'The catalogue describes liquid bags for suspended-particle removal. Do not assume dissolved-contaminant removal. Specify the treatment goal so the filtration role and supporting evidence can be reviewed.' },
    ],
    resources: [
      { label: 'Liquid bag filter selection guide', href: '/resources/liquid-bag-filter-selection' },
      { label: 'Industrial filter selection guide', href: '/resources/filter-selection' },
    ],
  },
};
