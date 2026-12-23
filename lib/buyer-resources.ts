export type BuyerResource = {
 slug:string; title:string; h1?:string; description:string; kicker:string; readTime:string;
 intro:string; takeaways:string[];
 takeawayHeading?:string;
 takeawayIntro?:string;
 takeawaySteps?:{name:string;grades:string;problem:string;description:string;href:string;linkLabel:string;imageSrc:string}[];
 takeawayAction?:{text:string;label:string;href:string};
 directAnswer?:{heading:string;text:string};
 topTable?:{caption:string;headers:string[];rows:string[][]};
 trustBlock?:{heading:string;text:string;links:{label:string;href:string}[]};
 sections:{title:string;paragraphs:string[];checks?:string[];numberedChecks?:string[];productLink?:{href:string;label:string};paragraphLinks?:{before:string;label:string;href:string;after?:string;external?:boolean}[];illustration?:{src:string;mobileSrc?:string;alt:string;caption?:string;width:number;height:number;frameless?:boolean};table?:{caption:string;headers:string[];rows:string[][];compact?:boolean}}[];
 products:string[]; question:string; answer:string;
 faqs?:{question:string;answer:string}[];
 faqHeading?:string; faqQuestionHeadings?:boolean; hideSourceNote?:boolean;
 callToAction?:{title:string;description:string;label:string;href:string};
};
// Buyer guidance developed from PARK's supplied catalogue and product explanations.
// No prices, measured performance, certifications or service-life claims are inferred.
export const buyerResources:BuyerResource[]=[
 {
  slug:'hybrid-ev-battery-cooling-air-filter-selection-guide',
  title:'Hybrid & EV Battery Cooling Air Filter Selection Guide',
  h1:'Hybrid & EV Battery Cooling Air Filters: OEM Selection Guide',
  description:'Compare catalogue-listed synthetic media grades, PET fabric frame options and fitment checks for hybrid and EV battery cooling air filters.',
  kicker:'AUTOMOTIVE OEM FILTRATION',readTime:'5 min read',
  intro:'A battery cooling air filter helps keep dust, lint and airborne debris out of air-cooled hybrid and EV battery systems and their blowers. For an automotive OEM, selection starts with the required particle capture class and the allowable pressure drop at the specified airflow. Envelope geometry, installation fit and the PET fabric frame option also need validation for the complete cooling-air path.',
  takeaways:[
   'Media grades: synthetic options include ISO Coarse 75%, ePM10 55% / 70% and ePM2.5 65%.',
   'Airflow budget: compare clean and dust-loaded resistance at the OEM’s required flow rates.',
   'Fitment: check the PET fabric frame option, edge seal and installation orientation in the actual housing.',
   'Qualification: send the assembly drawing, target grade, airflow range and required test documents.',
  ],
  sections:[
   {
    title:'Why Battery Cooling-Air Filtration Matters for Automotive OEMs',
    paragraphs:[
     'Some hybrid and electric vehicle designs draw ambient or cabin-conditioned air through a filter and blower toward the battery cooling passages. The filter helps limit dust and debris entering that air path. The intake arrangement and thermal design differ by platform, so confirm where the filter sits and what it must protect.',
     'Dust or lint accumulation at an intake, filter or fan can restrict the available cooling airflow. In an air-cooled system, reduced flow can increase the duty demanded of the blower and affect temperature uniformity. OEM validation should measure these effects at the vehicle’s operating points rather than assume a universal result.',
    ],
    illustration:{src:'/images/battery-cooling-airflow-v2.svg',mobileSrc:'/images/battery-cooling-airflow-mobile-v2.svg',alt:'Illustrative air-cooled battery path: intake, cooling-air filter, blower and battery cooling passages.',width:900,height:236},
   },
   {
    title:'Comparing Nonwoven Media Grades (ISO 16890)',
    paragraphs:[
     'PARK’s battery-filter catalogue lists synthetic material and ISO 16890 options including ISO Coarse 75%, ePM10 55% and 70%, and ePM2.5 65%. These are filtration classifications, not measured pressure-drop figures for a finished battery-filter assembly.',
     'Engineering note: ISO 16890-1 classifies particulate capture for general-ventilation filters; it does not supply a pressure-drop value for this vehicle assembly. Validate the final grade, media area and filter against the OEM airflow range, clean and loaded resistance limits, dust exposure and environmental test protocol.',
    ],
    paragraphLinks:[{before:'Explore PARK’s ',label:'nonwoven filtration media',href:'/filtration-media',after:' alongside the battery-filter grade options.'}],
    table:{
     caption:'Catalogue-listed battery-filter media classes and OEM selection considerations',
     headers:['ISO 16890 option','Particle focus','Possible selection context','Pressure-drop consideration'],
     rows:[
      ['ISO Coarse 75%','Coarse dust, lint, hair and larger debris','Intakes where larger debris is the main concern and available airflow is tightly constrained.','Assess intake open area and lint loading at the specified flow.'],
      ['ISO ePM10 (55% or 70%)','PM10-range particles as well as larger debris','Platforms needing an ePM10 target for the specified intake environment.','Compare the 55% and 70% options within the available media area and blower budget.'],
      ['ISO ePM2.5 (65%)','Finer PM2.5-range particles as well as larger debris','Applications with a defined fine-particle requirement.','Check the effective media area and loaded resistance at peak flow.'],
     ],
    },
   },
   {
    title:'Fitment, Sealing & Integration Requirements',
    paragraphs:[
     'Filter selection is an assembly decision. A listed media class cannot compensate for a filter that does not fit the intake or leaves an unintended bypass path. Send the vehicle or module drawing and an existing part reference where available.',
    ],
    checks:[
     'Envelope dimensions and tolerance: define the mounting opening, available depth, fixing points and permitted variation.',
     'PET fabric frame compatibility: confirm the catalogue-listed frame option against the housing and installation method.',
     'Bypass prevention and edge sealing: specify how the complete assembly closes against the intake and verify it in the installed condition.',
     'Airflow direction and orientation: identify the intake side, insertion direction and service access.',
     'Pressure-drop budget: measure the finished filter at the required airflow, including the loaded condition used in OEM validation.',
    ],
    paragraphLinks:[{before:'Review PARK’s ',label:'Hybrid & EV Battery Air Filters',href:'/products/battery-air-filter',after:' for the catalogue-listed material, grades, sizes and frame option.'}],
    illustration:{src:'/images/products/battery-air-filter.webp',alt:'Catalogue image of a hybrid and EV battery cooling air filter assembly.',width:620,height:620},
   },
   {
    title:'Battery Cooling Air Filter: OEM Selection & Validation Checklist',
    paragraphs:['Share the system requirements before choosing a grade or requesting a prototype. The six items below give engineering and procurement teams a common review list.'],
    numberedChecks:[
     'Operating airflow range: specify nominal and peak flow, including the blower operating points.',
     'Allowable pressure drop: state clean and loaded limits for the installed assembly.',
     'Target dust and environmental profile: describe the expected dust, lint, humidity and vehicle-use conditions.',
     'Media and frame construction: select a catalogue-listed grade and confirm PET fabric frame fitment against the drawing.',
     'Service life and maintenance interval: define the OEM target and test method; do not infer an interval from the catalogue.',
     'Validation and quality standards: list the required test reports, dimensional checks, PPAP documents where applicable and production acceptance criteria.',
    ],
   },
   {
    title:'Custom OEM Development with a Vertically Integrated Manufacturer',
    paragraphs:[
     'PARK develops and manufactures nonwoven filtration materials. Start an OEM battery-filter enquiry with the vehicle platform, drawing dimensions or envelope, cooling-air path, nominal and peak airflow, resistance limits and particle target.',
     'The battery-filter range includes synthetic media grades, standard or special sizes on request and a PET fabric frame option. Review the proposed assembly against the housing drawing, then request fitment samples for qualification. Define dimensional checks, clean and loaded resistance tests, environmental validation, quality documents and forecast quantities in the RFQ.',
    ],
    paragraphLinks:[
     {before:'Explore ',label:'PARK’s filtration technology',href:'/#technology',after:' for the wider media and process overview.'},
     {before:'Review ',label:'plant certification documents',href:'/certifications',after:' by legal entity, site and scope when setting qualification requirements.'},
     {before:'See the wider ',label:'mobility filtration applications',href:'/industries/mobility',after:' for the automotive range.'},
    ],
   },
  ],
  products:['battery-air-filter'],
  question:'What media grades are used in hybrid and EV battery cooling air filters?',
  answer:'PARK’s catalogue lists synthetic battery-filter media options including ISO Coarse 75%, ePM10 55% and 70%, and ePM2.5 65%. Confirm the exact selected assembly and its test evidence against the OEM specification.',
  faqs:[
   {question:'What media grades are used in hybrid and EV battery cooling air filters?',answer:'PARK’s catalogue lists synthetic battery-filter media options including ISO Coarse 75%, ePM10 55% and 70%, and ePM2.5 65%. Confirm the exact selected assembly and its test evidence against the OEM specification.'},
   {question:'Why is synthetic nonwoven media preferred over traditional cellulose for battery cooling intakes?',answer:'PARK specifies synthetic material for this filter range. For an OEM intake, compare synthetic and cellulose assemblies at the required particle class, airflow, humidity and vibration conditions. The finished filter’s test results establish which construction meets the vehicle specification.'},
   {question:'What is the advantage of a PET fabric frame in automotive battery air filters?',answer:'A PET fabric frame gives engineers a fabric-frame construction option for a vehicle-specific intake. Check its outer dimensions, retention and edge seal in the actual housing; a frame material alone does not establish bypass performance.'},
   {question:'Can PARK Nonwoven Filtration supply custom sizes and media grades for automotive OEMs?',answer:'The catalogue lists standard and special sizes on request and several ISO 16890 grades for hybrid and EV battery filters. Share the OEM drawing, airflow target, required grade, quantity and validation plan to confirm the selected construction and supply.'},
  ],
  faqHeading:'Frequently Asked Questions (OEM Technical FAQs)',faqQuestionHeadings:true,hideSourceNote:true,
  callToAction:{title:'Request Technical Specs or OEM Prototype Samples',description:'Send the cooling-air layout, drawing, target grade, airflow and pressure-drop requirements so PARK can review the selected battery-filter assembly.',label:'Contact PARK Nonwoven Filtration for OEM Enquiries & TDS',href:'/contact'},
 },
 {
  slug:'paint-booth-filter-guide',
  title:'Paint Booth Filters in India: Ceiling Filters & Filter Mats',
  description:'Compare PARK paint booth ceiling filters and PET/PES filter mats. Check their listed roles, grades and roll or customer-specific cut options, then prepare a product enquiry.',
  kicker:'PAINT BOOTH FILTRATION',readTime:'6 min read',
  intro:'Need a paint booth filter? Start with its position and job, then check the booth maker’s fit and airflow requirements. PARK’s catalogue lists synthetic PET/PES nonwoven ceiling filters for final-stage air filtration in paint and spray booths, plus filter mats listed for paint-booth applications. The two product families have different listed roles, so choose for the stage your booth actually uses.',
  takeaways:[
   'Ceiling filters and filter mats have different listed functions; choose by filter stage, not name alone.',
   'Both PARK product families list synthetic PET/PES nonwoven media, rolled goods and customer-specific cuts.',
   'Confirm the filter location, dimensions, requested grade and booth requirements before asking for a quote.',
  ],
  sections:[
   {
    title:'Start with the filter position in your paint booth',
    paragraphs:[
     '“Paint booth filter” can mean different things depending on where a filter sits and what the booth requires there. Before choosing a product, identify the exact filter position and the function specified for that stage.',
     'This guide focuses on PARK’s catalogue-listed ceiling filters and filter mats for paint-booth applications. If you are replacing another type of booth filter, name that stage in your enquiry so the product can be checked against the equipment specification.',
    ],
   },
   {
    title:'Ceiling filters and filter mats have different listed roles',
    paragraphs:[
     'PARK describes ceiling filters for final-stage air filtration in applications that include paint booths, spray booths, cleanrooms and ventilation systems. The presentation says these filters are designed to capture fine dust, paint particles and other airborne contaminants.',
     'PARK describes filter mats as a pre-filter option for dust, pollen and larger airborne particles, including use in paint booths, ventilation systems and air purification. The listed purpose also includes protecting finer filters and extending their service life.',
     'Those descriptions are useful starting points, not a substitute for the booth maker’s design. A ceiling filter and a filter mat are not automatically interchangeable. Confirm the stage, assembly and requested grade before ordering.',
    ],
    checks:[
     'Ceiling filters: listed for final-stage air filtration; paint booths and spray booths are among the applications.',
     'Filter mats: listed for pre-filtration and paint-booth applications, among others.',
    ],
   },
   {
    title:'PARK ceiling filters for paint and spray booths',
    paragraphs:[
     'PARK’s catalogue lists ceiling filters made from synthetic PET/PES nonwoven fabric. The listed supply formats are rolled goods and customer-specific cuts, with the clean-air side mechanically compressed.',
     'The presentation lists ISO Coarse and ePM10 classes, along with EN 779 grades G2, G3, G4, M5 and M6. Treat those as catalogue-listed classifications, not as a claim that every grade is interchangeable or suited to every booth. Confirm the exact grade required for your equipment.',
    ],
    productLink:{href:'/products/ceiling-filter',label:'Explore PARK ceiling filters'},
   },
   {
    title:'PARK filter mats for paint-booth applications',
    paragraphs:[
     'PARK’s filter mats are also listed as synthetic PET/PES nonwoven fabric. The catalogue includes rolled goods and customer-specific cuts, and notes a mechanically compressed clean-air side.',
     'Listed classifications include ISO Coarse and EN 779 grades G2, G3, G4 and M5. The catalogue names paint booths and painting, paint-spraying and drying systems among the applications. Share the filter stage and required specification so the right option can be checked.',
    ],
    productLink:{href:'/products/filter-mats',label:'Explore PARK filter mats'},
   },
   {
    title:'How to choose a paint booth filter for your setup',
    paragraphs:[
     'Once you know whether you need a ceiling filter or filter mat, match the product details to your actual booth. Use the equipment documentation and the existing filter as references; a product name or grade by itself does not confirm fit.',
     'If the booth specification uses a particular classification, quote that classification as written. PARK’s catalogue lists both ISO 16890 and EN 779 terms for these product families; do not assume one grade is a direct conversion of another.',
    ],
    checks:[
     'Booth make, model and filter position or stage',
     'Existing filter label, reference number, photo or drawing',
     'Frame opening and filter dimensions, including depth',
     'Required grade or standard from the booth documentation',
     'Airflow or pressure requirements stated by the equipment maker',
     'Roll or cut format, quantity and delivery location',
    ],
   },
   {
    title:'Avoid these common buying mistakes',
    paragraphs:[
     'Ordering by “paint booth filter” alone leaves out the information that determines which product family to consider. Add the filter location and current part reference to your request.',
     'Do not select only by a grade label, appearance or a claim that one filter is “better.” The booth design, requested specification and physical fit all matter. A higher or different listed class does not automatically make a suitable replacement.',
     'Finally, send dimensions and format requirements before asking for a custom cut. A clear enquiry helps the team discuss the catalogue option that best matches your application.',
    ],
   },
  ],
  products:['ceiling-filter','filter-mats'],
  question:'What information should I send when asking about a paint booth filter?',
  answer:'Include the booth make and model, filter position, existing filter reference, dimensions, required grade or standard, quantity and a photo or drawing if available. Add airflow or pressure requirements from the booth documentation when you have them.',
  faqs:[
   {question:'What is a paint booth ceiling filter?',answer:'PARK’s catalogue describes ceiling filters as final-stage air filters for applications including paint booths and spray booths. Confirm the filter stage and required grade against your booth documentation.'},
   {question:'Are ceiling filters and filter mats the same product?',answer:'No. PARK lists ceiling filters for final-stage filtration and filter mats for pre-filtration, including paint-booth applications. Check the required stage before choosing between them.'},
   {question:'Which grade should I choose for my paint booth?',answer:'There is no single grade for every booth. Use the class or standard specified by the booth maker, then confirm the selected product and grade with PARK. The catalogue lists multiple classifications for each family.'},
   {question:'What details do I need to request a paint booth filter quote?',answer:'Send the booth model, filter location, existing part or label, exact dimensions, required grade, format and quantity. A photo or drawing can help clarify the assembly.'},
  ],
  callToAction:{
   title:'Need a ceiling filter or filter mat for your booth?',
   description:'Send PARK the booth model, filter position, dimensions and requested grade. The team can review the listed options with you before you specify a product.',
   label:'Discuss your paint-booth filter requirement',href:'/#contact',
  },
 },
 {
  slug:'panel-pocket-hepa-air-filters',title:'Panel vs Pocket vs HEPA Filters: HVAC Selection Chart',
  h1:'Panel vs Pocket vs HEPA Filters: HVAC Selection Chart',
  description:'Compare panel, pocket and HEPA air filters for industrial AHUs by stage, classification standard, particle target, pressure drop and system fit.',
  kicker:'HVAC & CONTROLLED AIR',readTime:'5 min read',
  intro:'For an industrial air handling unit (AHU), choose panel, pocket and HEPA filters by the stage and class specified for the system. Keep ISO 16890 and EN 1822 references distinct, then confirm the selected filter’s pressure drop, dimensions, seal and airflow before changing the arrangement.',
  directAnswer:{heading:'How do panel, pocket and HEPA filters differ in an AHU?',text:'Panel filters typically serve as the upstream coarse stage, pocket filters provide a larger media area for finer general-ventilation filtration, and HEPA filters are installed where the specified final particle classification requires them. Select each stage from the AHU schedule; verify the exact grade, pressure drop at design airflow, dimensions, seal and housing suitability before changing a filter.'},
  topTable:{caption:'Panel, pocket and HEPA air filters: compare by AHU stage and project specification',headers:['Filter type','Catalogue-listed classification references','Particle target','Pressure drop','Typical AHU stage'],rows:[
   ['Panel filter','ISO Coarse 75% and EN 779 references including G4 are listed separately; do not infer a direct conversion.','Coarser airborne dust at the pre-filter position, as specified in the AHU schedule.','Request data for the selected size, grade and design airflow.','Upstream or intake pre-filter where the AHU schedule specifies it.'],
   ['Pocket filter','ISO Coarse 75%, ePM10 55% / 70%, ePM2.5 65%, ePM1 70% / 80%; EN 779 G4, M5, M6, F7, F8 and F9 are listed separately.','General-ventilation particle class required by the project; use the stated ISO or EN reference.','Request data for the selected pocket configuration and design airflow.','Intermediate or fine-filtration stage where specified in the AHU schedule.'],
   ['HEPA filter','EN 1822 classes E10, E11, E12, H13, H14 and U15 are listed; H13 and H14 are shown here as examples, not the full range.','Very fine particles at the specified final filtration class; confirm the required test evidence.','Confirm filter-specific data at the required airflow and housing arrangement.','Final filtration position in a housing designed for the selected filter and seal.'],
  ]},
  takeawayHeading:'In 30 Seconds: How AHU Filtration Stages Work',
  takeawayIntro:'The AHU filter stages move from larger dust toward the final particle class. A pre-filter protects downstream stages; the specified final filter meets the project’s required classification.',
  takeaways:[],
  takeawaySteps:[
   {
    name:'AHU pre-filter / panel filter',
    grades:'G4 panel or G2–G4 filter mat',
    problem:'How do I keep outdoor dust away from the coils?',
    description:'Catch coarse dust and lint at the intake to protect coils and slow dust buildup on downstream filters.',
    href:'/products/panel-filters',
    linkLabel:'View PARK panel filters',
    imageSrc:'/images/products/panel-filter.webp',
   },
   {
    name:'Pocket / bag filter for AHU',
    grades:'ISO 16890 and EN 779 options are listed separately; confirm the required reference.',
    problem:'How do I capture finer dust and reduce change-outs?',
    description:'Extended pockets spread the dust load across more media. Compare pressure drop at the same airflow and dust-holding capacity at the same change-out limit to assess fan electricity and service life.',
    href:'/products/pocket-filters',
    linkLabel:'View PARK pocket filters',
    imageSrc:'/images/products/pocket-filter.webp',
   },
   {
    name:'HEPA / fine filter',
    grades:'EN 1822 options include E10, E11, E12, H13, H14 and U15.',
    problem:'Which filter handles very fine particles at the final stage?',
    description:'Match the specified final grade and housing seal for pharmaceutical cleanrooms, laboratories and medical equipment.',
    href:'/products/hepa-filters',
    linkLabel:'Industrial HEPA Air Filters',
    imageSrc:'/images/products/hepa-filter.webp',
   },
  ],
  takeawayAction:{text:'Replacing an existing AHU filter? Share its drawing or photo, frame dimensions, required grade and airflow. Add pocket count and depth if it is a bag filter.',label:'Ask PARK to review your filter',href:'/contact'},
  sections:[
   {
    title:'What do the different types of AHU filter do?',
    paragraphs:[
     'An air handling unit (AHU) draws in air, filters it and sends it through ductwork to the areas it serves. In a staged system, air can pass through a panel pre-filter first and a pocket filter next. The pre-filter catches larger dust before it loads the finer media.',
     'A cleanroom or other controlled area may also need a final filter. Its position and grade come from the project’s filter schedule. For a replacement, record the filter position and copy the grade from that schedule.',
    ],
    illustration:{
     src:'/images/ahu-filter-stages-horizontal.webp',
     alt:'Left-to-right AHU airflow diagram. Incoming air passes through a panel pre-filter that catches coarse dust, a pocket filter that catches finer dust, and a HEPA filter if specified, before leaving as filtered air.',
     caption:'Air moves left to right through an example AHU filter sequence. Check your AHU drawing for the required stages and the location of the final filter.',
     width:1536,
     height:1024,
     frameless:true,
    },
   },
   {
    title:'AHU pre filter: protect coils and downstream filters',
    paragraphs:[
     'The Stage 1 AHU pre-filter catches coarse dust and lint at the intake. This keeps coils cleaner and slows dust buildup on higher-grade pocket and final filters.',
     'PARK manufactures pleated synthetic panel filters with metal or plastic frames. For Stage 1, specify a G4 panel or a G2–G4 filter mat according to the AHU drawing. Match the width, height, depth, seal and design airflow before ordering.',
    ],
    paragraphLinks:[
     {before:'Review PARK ',label:'panel filters',href:'/products/panel-filters',after:' for grades and frame options.'},
     {before:'If the intake uses roll media or cut pads, review PARK ',label:'filter mats',href:'/products/filter-mats',after:'.'},
    ],
   },
   {
    title:'Bag filter for AHU systems: capture finer dust',
    paragraphs:[
     'A pocket air filter uses extended pockets to spread the dust load over more media. At the same airflow, a lower pressure drop reduces the resistance the fan works against. Higher dust-holding capacity extends the time between changes at a given pressure-drop limit. Use the selected filter’s test data at your design airflow to compare these benefits.',
     'PARK manufactures synthetic pocket filters for applications including hospitals, paint booths and industrial ventilation. Confirm frame dimensions, pocket count and depth, and the required grade. An HVAC pocket filter fits an air handling unit. An industrial dust-collection bag filter fits a process dust collector.',
    ],
    paragraphLinks:[{before:'Review PARK ',label:'pocket filters',href:'/products/pocket-filters',after:' for frame and grade options.'}],
   },
   {
    title:'HEPA AHU filter: match the final grade and seal',
    paragraphs:[
     'PARK manufactures fine filters for controlled air in pharmaceutical cleanrooms, laboratories and medical equipment. The EN 1822 range from E10 to U15 includes E10, E11, E12, H13, H14 and U15. PARK also offers grades under ISO 29463. Specify the exact grade and standard from the project and request the test report for your selected filter.',
     'Match the filter dimensions and seal to the housing, then check the seal around the full frame. A sound seal directs air through the filter media and prevents bypass around the edges.',
    ],
    paragraphLinks:[
     {before:'See PARK ',label:'HEPA air filters',href:'/products/hepa-filters',after:' for grade and seal options.'},
     {before:'For the final stage, compare ',label:'cleanroom HEPA filter grades, sizes and seal checks',href:'/resources/cleanroom-hepa-filter-grades-sizes-guide',after:' before specifying a replacement.'},
    ],
   },
   {
    title:'Compare the whole filtration stage',
    paragraphs:[
     'Use the comparison above to match each AHU position to the project specification. PARK’s catalogue lists ISO 16890 and EN 779 options for panel and pocket filters, and EN 1822 and ISO 29463 options for HEPA filters. These references are listed separately; do not assume a direct grade conversion.',
     'Before changing filter grade or format, share the installed arrangement, required airflow and pressure-drop limit with PARK. Confirm media construction for the selected filter rather than assuming a listed material applies to every grade.',
    ],
    checks:['Overall frame size, depth and sealing arrangement','Required airflow and acceptable pressure drop','Selected grade and filter-specific technical evidence','System drawing or existing part reference','Quantity and standard or custom format'],
    paragraphLinks:[{before:'Send the AHU drawing and filter requirements through the ',label:'contact form',href:'/contact',after:' for a product-specific review.'},{before:'Review PARK’s ',label:'nonwoven filtration media',href:'/filtration-media',after:' page for the listed materials and processes.'}],
   },
   {
    title:'How do you know when an AHU filter needs replacing?',
    paragraphs:[
     'Measure pressure drop across each filter bank at the specified airflow. Record the reading after a filter change and compare later readings against the change-out limit in the approved filter or AHU documentation.',
     'If airflow drops, inspect the intake filter and check the pressure drop at each stage to locate the restriction. If you find dust downstream, check for gaps around the frame, damaged media or a loose seal. Note what you find and share it with the filter schedule when you request a replacement.',
    ],
   },
  ],products:['panel-filter','pocket-filter','hepa-filter','filter-mats'],question:'Can I upgrade to a finer filter without changing anything else?',answer:'Suitability depends on the housing, airflow, fan capability, pressure-drop allowance and required grade. Share the current filter and system details so these can be checked before selecting a replacement.',
  faqs:[
   {question:'How do panel, pocket and HEPA filters differ in an AHU?',answer:'A panel filter is commonly used as an upstream pre-filter, a pocket filter as a general-ventilation fine-filter stage, and a HEPA filter where the design specifies a final high-efficiency class. Follow the AHU schedule and verify filter, housing and airflow data.'},
   {question:'How should I compare ISO 16890 and EN 1822 classifications?',answer:'Use the classification standard specified for the filter position. PARK lists ISO 16890 and EN 779 references for panel and pocket filters, and EN 1822 and ISO 29463 references for HEPA filters. Do not assume a direct conversion between standards.'},
   {question:'How can I compare pressure drop across AHU filters?',answer:'Request pressure-drop data for the selected filter at the design airflow and compare filters under the same conditions. Confirm the allowable limit with the AHU schedule and system designer.'},
   {question:'What should an OEM include in an AHU filter enquiry?',answer:'Provide the AHU model or drawing, filter stage, dimensions, required grade and standard, design airflow, allowable pressure drop, seal details and quantity. Include the existing filter label or reference when available.'},
  ],hideSourceNote:true,
  trustBlock:{heading:'PARK manufacturing and in-house testing',text:'Founded in 1997, PARK Group operates 12+ manufacturing plants in India and uses in-house laboratory testing. PARK manufactures industrial filters with synthetic nonwoven and glass-fibre media options. Review the ISO certificates for individual plants.',links:[{label:'About PARK Group',href:'/about'},{label:'View plant certificates',href:'/certifications'}]},
  callToAction:{title:'Need to replace an AHU filter?',description:'Send the current filter reference or drawing, frame dimensions, airflow and required grade. Include pocket count and depth for a bag filter so PARK can review the fit and suitable product range.',label:'Send your AHU filter details',href:'/contact'},
 },
 {
  slug:'bag-vs-cartridge-dust-collection',title:'Baghouse vs Cartridge Filters: Industrial Selection Guide',
  h1:'Baghouse Filter vs. Cartridge Dust Collector: Industrial Selection Guide',
  description:'Compare baghouse bags and cartridge filters for dust type, airflow, temperature, cleaning, footprint and collector fit. For industrial B2B teams.',
  kicker:'INDUSTRIAL DUST COLLECTION',readTime:'5 min read',
  intro:'Baghouse filter bags and cartridge dust collector filters differ in shape, media area, mounting and collector requirements. The better fit depends on dust behavior, airflow, temperature, cleaning method and available space. Compare data for the actual collector and operating conditions, then confirm dimensions, media and fit before specifying a replacement.',
  directAnswer:{heading:'How do baghouse filter bags compare with cartridge filters?',text:'Baghouse filter bags and cartridge dust collector filters differ in shape, media area, mounting and collector requirements. The better fit depends on dust behavior, airflow, temperature, cleaning method and available space. Compare data for the actual collector and operating conditions, then confirm dimensions, media and fit before specifying a replacement.'},
  topTable:{caption:'Industrial baghouse filter bags vs cartridge dust collector filters',headers:['Selection factor','Baghouse filter bags','Cartridge dust collector filters'],rows:[
   ['Form and collector fit','Tubular bag assembly; confirm length, diameter, support and mounting.','Pleated element; confirm dimensions, end-cap, seal and collector mounting.'],
   ['Airflow and sizing','Confirm collector airflow, filter area and design air-to-cloth ratio.','Confirm collector airflow, element count, filter area and operating limits.'],
   ['Dust characteristics','Describe particle size, loading, moisture, stickiness and abrasiveness; verify the selected media.','Describe particle size, loading, moisture, stickiness and abrasiveness; verify the selected media and cleaning arrangement.'],
   ['Operating temperature','Confirm the process conditions and limits for the selected bag medium and assembly.','Confirm the process conditions and limits for the selected cartridge medium and assembly.'],
   ['Footprint and access','Check housing space, access for bag removal and replacement clearance.','Check housing space, access for element removal and replacement clearance.'],
   ['Pressure drop and cleaning','Request data for the selected bag and collector at the specified airflow and cleaning conditions.','Request data for the selected cartridge and collector at the specified airflow and cleaning conditions.'],
  ]},
  takeaways:['Choose for the collector, not the product name alone.','Dust properties and operating conditions guide media selection.','Neither format is a universal replacement for the other.'],
  sections:[
   {title:'Understand the dust and the collection point',paragraphs:['Describe where the dust is generated: cement handling, power generation, chemical processing, metalworking, powder handling or another production process. Include whether conditions vary during start-up, normal operation or cleaning.','Record the dust characteristics and the operating information you have. If the process has a documented fire, combustible-dust or other safety requirement, include that specification in the enquiry so equipment and media suitability can be assessed by the responsible system specialist.']},
   {title:'Industrial bag filters: media shaped for the collector',paragraphs:['PARK lists industrial bag filters for continuous industrial dust collection. The catalogue includes PET, PPS, PTFE, glass fibre, aramid, polypropylene, homopolymer acrylic and P84 media options. Availability of a material does not confirm its suitability for a particular process.','A bag assembly needs the correct dimensions, mounting, ring and supporting arrangement. Share a drawing or existing part details. Confirm the selected medium against the actual process conditions rather than assuming all listed media have the same operating limits.'],paragraphLinks:[{before:'Review the ',label:'industrial dust collector filter bags',href:'/products/industrial-bag-filters',after:' page for the listed media and frame options.'}]},
   {title:'Cartridge filters: match the collector',paragraphs:['PARK lists cartridge filters for industrial dust collection and high-dust-load applications, including cement, steel and metals, power plants, chemical processing and general manufacturing.','Confirm the selected cartridge construction with our team. The fit and performance depend on the collector design, dust load, cleaning method and chosen media. Confirm the mounting and seal as well as the overall diameter and length.'],paragraphLinks:[{before:'Review PARK ',label:'dust collector cartridge filters',href:'/products/cartridge-filter',after:' and send the collector model for a fit check.'}]},
   {title:'Compare what the collector can actually accept',paragraphs:['A bag collector and a cartridge collector can have different mounting and cleaning arrangements. A filter that appears similar may still be incompatible with the support, end cap, seal or available installation clearance.','Use the comparison above as an RFQ checklist. Provide the collector manufacturer or model, existing filter reference and cleaning arrangement, then confirm the assembly rather than treating the two formats as interchangeable. An HVAC pocket filter is a separate product family, despite the similar bag-shaped appearance.'],paragraphLinks:[{before:'Use the ',label:'dust collector filter bag selection guide',href:'/resources/dust-collector-filter-bag-selection',after:' to prepare bag media and fit details.'},{before:'Share your drawing and process details through the ',label:'contact page',href:'/contact',after:' for a product-specific review.'},{before:'Review PARK’s ',label:'filtration media overview',href:'/filtration-media',after:' for listed materials and processes.'}]},
   {title:'Build a complete enquiry',paragraphs:['The quotation should identify both the assembly and the process conditions. This gives the team a useful basis for selecting an available medium and confirming the construction.','Plan inspection and replacement around the equipment guidance and operating evidence. Dust loads and conditions vary; a catalogue description cannot establish a fixed service interval for every site.'],checks:['Dust or process description and collector model','Existing filter dimensions, mounting and seal details','Temperature and relevant chemical exposure','Flow requirement and pressure conditions, if available','Cleaning method, quantity and an existing drawing'],paragraphLinks:[{before:'For a cartridge replacement, send the existing element details with a ',label:'cartridge filter enquiry',href:'/products/cartridge-filter',after:'.'}]},
  ],products:['bag-filter','cartridge-filter'],question:'Which format lasts longer?',answer:'Service life depends on the selected media, dust load, operating conditions, cleaning arrangement and maintenance. A universal bag-versus-cartridge life comparison would be misleading. Compare the assemblies under the conditions of your collector.',
  callToAction:{title:'Review your dust collector specification',description:'Share the collector model, dust, current filter drawing, temperature and cleaning arrangement for a product-specific review.',label:'Request Industrial Dust Filter Audit / Quote',href:'/contact'},
  faqs:[
   {question:'How do I choose between baghouse and cartridge dust collector filters?',answer:'Start with the collector design, dust characteristics, airflow, process conditions, cleaning method and available space. Confirm the selected filter assembly and media against the equipment specification rather than choosing by format name alone.'},
   {question:'Can a cartridge filter replace a bag in the same dust collector?',answer:'Not by default. Confirm collector compatibility, mounting, support, seal, clearance, cleaning arrangement and the selected media before specifying a replacement.'},
   {question:'How should I compare airflow and pressure drop?',answer:'Use product-specific data at the required airflow and collector conditions. For bag collectors, confirm the design air-to-cloth ratio; for cartridges, check the collector and element configuration. Compare values under the same operating conditions.'},
   {question:'What should an industrial dust filter RFQ include?',answer:'Include the collector make and model, existing filter reference, dimensions, mounting and seal, airflow, dust description and loading, process temperature, cleaning method, quantity and available drawing.'},
  ]
 },
 {
  slug:'dust-collector-filter-bag-selection',
  title:'Dust Collector Filter Bags Manufacturer: Materials and Selection Guide',
  description:'A practical guide to PARK industrial bag filters: catalogue-listed media, size and frame options, buyer quote details, and product-specific data to confirm.',
  kicker:'INDUSTRIAL DUST COLLECTION',readTime:'8 min read',
  intro:'Choosing industrial bag-filter media starts with the collector and process conditions, not a fibre name alone. If your team is comparing a dust collector filter bags manufacturer, begin with the current bag assembly, dimensions, material requirement and dust-collection application. A replacement that matches only a label or approximate size still needs to be checked against the collector. PARK lists Industrial Bag Filters for industrial dust collection, with several material options, standard and special sizes, and metal or plastic frame options. The catalogue does not provide a model-by-model pressure-drop curve, operating-temperature limit or efficiency report for this guide. This page explains what PARK lists, what buyers should send with a request, and which performance details need written confirmation before purchase. Use the collector documentation and product-specific data for final selection.',
  takeaways:[
   'PARK lists industrial bag filters for dust collection, with multiple media options and metal or plastic frame options.',
   'Standard and special sizes are listed; provide a drawing or current bag dimensions for fit review.',
   'Confirm performance labels and operating limits against a product-specific document before specifying a bag.',
  ],
  sections:[
   {
    title:'Industrial bag filters and HVAC pocket filters serve different systems',
    paragraphs:[
     'Buyers may see the words bag filter and pocket filter used for different products. PARK lists industrial bag filters for process dust collection. Its pocket filters are a separate product family used in HVAC and air-handling systems. The outline of a filter alone does not confirm its collector, mounting or duty. Start with the equipment nameplate, the current filter reference and the collection point, then identify the product family you are replacing.',
     'This guide covers process-dust bags. Use the separate HVAC guide for panel, pocket and HEPA filters, and the existing bag-versus-cartridge guide for collector-format questions.',
    ],
    paragraphLinks:[
     {before:'Read the ',label:'panel, pocket and HEPA filter guide',href:'/resources/panel-pocket-hepa-air-filters',after:' for the separate HVAC product families.'},
     {before:'See ',label:'bag vs. cartridge filters for industrial dust collection',href:'/resources/bag-vs-cartridge-dust-collection',after:' for collector-format questions.'},
    ],
   },
   {
    title:'What PARK lists for industrial bag filters',
    paragraphs:[
     'PARK’s product range includes Industrial Bag Filters for industrial dust collection. The product information lists PET (polyester), PPS, PTFE, glass fibre, aramid, polypropylene (PP), homopolymer acrylic (HPA) and P84 as media options. These are catalogue-listed materials, not a claim that every material suits every dust stream or collector.',
     'The current product information also lists standard and special sizes, with metal or plastic ring/frame options. The exact assembly still needs to match the collector. Confirm the required media and construction with the system information before requesting a quotation. The table below separates what PARK lists from details that need a product-specific confirmation.',
    ],
    table:{
     caption:'PARK industrial bag filter information and confirmation points',
     headers:['Specification area','What PARK lists','What to confirm for your collector'],
     rows:[
      ['Media options','PET/polyester, PPS, PTFE, glass fibre, aramid, PP, HPA and P84.','Which listed medium is specified for the actual dust and operating conditions.'],
      ['Size','Standard and special sizes.','Bag dimensions, drawing, and collector or replacement reference.'],
      ['Ring/frame','Metal or plastic options are listed.','The exact top, support and mounting interface for the assembly.'],
      ['Performance evidence','The catalogue lists class labels for the range.','The grade, test basis and report for the exact product configuration.'],
      ['Operating limits','No model-specific pressure-drop or temperature figures are given here.','Written limits and test data for the selected bag before approval.'],
     ],
    },
    paragraphLinks:[
     {before:'View the ',label:'Industrial Bag Filters product page',href:'/products/industrial-bag-filters',after:' for the listed product details.'},
     {before:'Explore the wider ',label:'PARK product range',href:'/products',after:' when you are comparing other filtration families.'},
     {before:'For media used across the range, see ',label:'PARK filtration media',href:'/filtration-media',after:'.'},
    ],
   },
   {
    title:'Build the specification from collector and process information',
    paragraphs:[
     'A useful filter-bag request connects the replacement part to the system that uses it. Share the collector make and model where available, the existing bag reference, the number of bags required and a clear drawing or photograph. Add the application and the process description so the team can check whether the request matches the industrial bag-filter family.',
     'For process review, provide the operating information your plant engineer already uses: dust type, relevant moisture or chemical exposure, normal and peak temperature, and the collector cleaning arrangement. These details are buyer inputs, not published performance limits for PARK bags. Ask the supplier to confirm which information is needed for the selected medium and assembly. Do not substitute a general material name for approval against a specific process.',
     'If the old filter failed early, describe the observed condition and send a photograph of the bag, top connection and wear. Keep the collector specification, reference bag and new quotation together so the review uses the same assembly throughout.',
    ],
    checks:[
     'Collector make, model and current filter reference',
     'Bag dimensions, mounting details, drawing or clear photographs',
     'Application, dust description and relevant operating conditions',
     'Requested material, quantity and any required test documentation',
    ],
    paragraphLinks:[
     {before:'Use the broader ',label:'industrial filter selection guide',href:'/resources/filter-selection',after:' to organize the information for an enquiry.'},
    ],
   },
   {
    title:'Read filter grades and test claims in context',
    paragraphs:[
     'A grade label is useful only when the test method, product configuration and intended application are clear. The product presentation supplied for this project includes class references for the industrial bag-filter range, but it does not map each class to a specific bag construction or include a report for an individual item. Ask for the technical document tied to the exact medium and assembly you are considering.',
     'For cleanable filter media used in dry-gas cleaning, ISO 11057 describes a comparative characterization test method. A standard’s existence does not show that a specific bag has been tested to it. Request the report, sample configuration and conditions behind any quoted efficiency, pressure-drop or durability result, then compare suppliers on the same basis.',
     'Treat HVAC class labels as separate from a dust-collector test result. If your plant specification names EN 779, ISO 16890, MERV or another class, quote it exactly and request evidence for the selected industrial bag. Compare pressure drop, temperature and particle performance only when the test report identifies the same configuration.',
    ],
    paragraphLinks:[
     {before:'See the scope of ',label:'ISO 11057:2011',href:'https://www.iso.org/standard/50020.html',after:' when reviewing cleanable-media test reports.',external:true},
    ],
   },
   {
    title:'Specify dimensions and construction without guessing',
    paragraphs:[
     'PARK lists standard and special sizes for industrial bag filters. The supplied product information does not give a universal dust-collector bag dimension or a roll-width schedule. Send the actual dimensions or drawing for the collector under review. Do not copy a size from a pocket-filter or HVAC specification into a dust-collection enquiry unless the equipment documentation confirms that it is the required assembly.',
     'Metal or plastic ring/frame options are listed. Confirm the opening, support and mounting against the collector drawing or current part. The available catalogue does not provide a complete cuff, seam, gasket or finish schedule, so request details for your specific assembly.',
    ],
    table:{
     caption:'Buyer-side checklist for a comparable filter-bag quotation',
     headers:['Information to send','Why it helps','Confirmation to request'],
     rows:[
      ['Collector model and filter reference','Connects the request to the equipment and current assembly.','Confirm compatibility with the collector and mounting.'],
      ['Drawing, dimensions and photographs','Clarifies the requested size and visible connection details.','Confirm the final dimensions and frame/ring configuration.'],
      ['Application and dust description','Gives context for reviewing the catalogue-listed media.','Confirm the proposed material against the process.'],
      ['Operating data and cleaning arrangement','Provides the plant’s current technical requirements.','Request product-specific operating limits and supporting evidence.'],
      ['Quantity and required documentation','Helps define the commercial request and approval records.','Confirm availability, quotation scope and documents with the supplier.'],
     ],
    },
   },
   {
    title:'Match the product to PARK’s listed applications',
    paragraphs:[
     'PARK’s industrial bag-filter information names applications across cement and construction, steel and metals, power plants, chemical and pharmaceutical processing, mining and minerals, food processing, wood and furniture, automotive and general manufacturing, and paint and coating. These are the catalogue’s stated application areas. A listed industry is a starting point for an enquiry, not proof that one material or bag construction fits every process within it.',
     'Include the operation inside the plant, dust description and collector details; an industry name alone cannot determine material, dimensions or performance. For an application outside the listed examples, send the process details and request a suitability review.',
    ],
   },
   {
    title:'What to confirm with a dust collector filter bags manufacturer',
    paragraphs:[
     'Compare quotations against the same dimensions, mounting, material designation and requested documents. A price comparison is useful when the proposed assemblies address the same collector and specification. Ask suppliers to identify and explain any change in material or construction.',
     'Keep the source of each performance value in your approval record. Confirm whether a test result applies to the exact medium and finished bag or only to a media specimen. Get tolerances, frame details and approval documents in writing before releasing a purchase order.',
     'Start with PARK’s listed Industrial Bag Filters and include the collector information. The team can review the available options and identify specifications needing confirmation. Product-specific service life, efficiency, minimum-order and sample terms require separate confirmation.',
    ],
    paragraphLinks:[
     {before:'Start with the ',label:'Industrial Bag Filters product page',href:'/products/industrial-bag-filters',after:' and share your project details through the enquiry section.'},
    ],
   },
  ],
  products:['bag-filter'],
  question:'What should I send to a dust collector filter bags manufacturer for a quotation?',
  answer:'Send the collector make and model, current bag reference, dimensions or drawing, application and dust description, relevant operating information, requested material, quantity and any required technical documents. Ask the supplier to confirm fit and product-specific limits in writing.',
  faqs:[
   {question:'Which materials are listed for PARK industrial bag filters?',answer:'PARK lists PET (polyester), PPS, PTFE, glass fibre, aramid, polypropylene (PP), homopolymer acrylic (HPA) and P84. Confirm the material for your collector and process before ordering.'},
   {question:'Can I request a special size for a dust collector bag?',answer:'PARK’s product information lists standard and special sizes. Send the collector reference, dimensions or drawing so the requested size and assembly can be reviewed.'},
   {question:'Which frame options are listed for PARK bag filters?',answer:'The product information lists metal or plastic ring/frame options. Confirm the exact mounting and support arrangement against your dust collector.'},
   {question:'Which industries are listed for PARK industrial bag filters?',answer:'The catalogue lists cement and construction, steel and metals, power plants, chemical and pharmaceutical processing, mining and minerals, food processing, wood and furniture, automotive and general manufacturing, and paint and coating.'},
   {question:'What should I send to a dust collector filter bags manufacturer for a quotation?',answer:'Include the collector make and model, current filter reference, dimensions or drawing, application, dust description, relevant operating conditions, requested media, quantity and any technical-document requirements. Ask for written confirmation of fit and performance data for the selected assembly.'},
  ],
  callToAction:{
   title:'Discuss an industrial bag-filter requirement',
   description:'Share your collector reference, current bag dimensions, application and requested material. PARK can review the listed Industrial Bag Filter options and identify the product details that need confirmation.',
   label:'Send your dust-collection enquiry',href:'/#contact',
  },
 },
 {
  slug:'liquid-bag-filter-selection',title:'How to Specify a Liquid Bag Filter for Your Process',
  description:'Choose a liquid bag filter by fluid, micron rating, flow, housing dimensions and sealing ring. Prepare an enquiry for process water, coolant or particle removal.',
  kicker:'LIQUID & PROCESS FILTRATION',readTime:'4 min read',
  intro:'A micron value is only one part of a liquid-filter specification. The fluid, operating temperature, flow, housing and sealing arrangement also matter. PARK offers polypropylene liquid bag filters with customer-specific formats and sealing-ring options for particle-removal applications.',
  takeaways:['Identify the liquid and particles before choosing a rating.','Confirm the complete bag and ring fit in the housing.','Particle removal is different from dissolved-contaminant treatment.'],
  sections:[
   {title:'Define what needs to be removed',paragraphs:['Describe the suspended particles or contamination in the liquid and the downstream equipment you want to protect. Catalogue applications include process water, machine coolants, wastewater, and food or pharmaceutical processes.','A bag filter retains particles as the liquid passes through the media. It should not be described as removing every dissolved substance or replacing all other water-treatment stages. Share any specific quality requirement so the filtration role can be confirmed.']},
   {title:'Treat micron ratings as a specification to verify',paragraphs:['The supplied PARK liquid-filter entry lists 1.5, 2.5, 7.5, 10 and 34 micrometre options. Confirm the available selected rating, the test basis and the retention required by your process. These values describe catalogue options, not one fixed performance level.','A smaller listed number alone does not confirm the best filter. Discuss the contaminant load, required flow and pressure conditions, as well as the performance evidence for the selected medium.']},
   {title:'Match media to the actual fluid conditions',paragraphs:['PARK lists polypropylene media for liquid bag filters. Confirm compatibility with the liquid identity, concentration where relevant, temperature and any chemical exposure. Do not infer compatibility from a broad industry category.','For food, pharmaceutical or another controlled process, include the application-specific documentation requirements in the enquiry. A listed application is not a substitute for confirming the selected product and the evidence your process requires.'],paragraphLinks:[{before:'See PARK ',label:'polypropylene liquid bag filters',href:'/products/liquid-bag-filters',after:' for catalogue options and enquiry details.'}]},
   {title:'Check the bag, ring and housing together',paragraphs:['The catalogue includes polypropylene or stainless-steel sealing-ring options and customer-specific bag sizes. Record the housing make or model, bag diameter and length, ring dimensions and the installation arrangement.','Include an existing drawing or part reference if you have one. The seal needs to suit the housing; bypass around an incorrectly fitted bag can undermine the intended particle-removal function.']},
   {title:'Send the details that move a quotation forward',paragraphs:['A useful enquiry combines fluid conditions with the exact assembly. If some information is not known, say which details are available and which need confirmation.','Replacement planning depends on the process and operating evidence. Ask for the selected product information and follow the equipment guidance rather than assuming a fixed replacement interval.'],checks:['Liquid identity, temperature and relevant concentration','Contaminant description and required particle rating','Flow and pressure information','Housing reference, bag dimensions and ring arrangement','Quantity and process documentation requirements']},
  ],products:['liquid-filter'],question:'Does a liquid bag filter remove dissolved chemicals?',answer:'The catalogue liquid bags are described for suspended-particle removal. Do not assume removal of dissolved chemicals or all microbial contaminants. Specify the contaminant and required treatment result so the filtration role can be confirmed.'
 },
];
export const resourceForProduct=(slug:string)=>buyerResources.find(resource=>resource.products.includes(slug));
