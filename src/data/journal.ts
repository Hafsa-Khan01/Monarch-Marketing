export type JournalPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  focus: string;
};

export const journalPosts: JournalPost[] = [
  {
    slug: 'building-trust-across-islamabad',
    category: 'COMPANY PROFILE & MILESTONES',
    title: 'Building Trust Across Islamabad: Monarch Marketing and Builders’ Journey to 100+ Closed Deals',
    excerpt: 'A look at Monarch’s real estate consultancy, construction work and milestones across Islamabad’s leading communities.',
    image: 'photo-1600607687939-ce8a6c25118c',
    imageAlt: 'Contemporary residential home in an Islamabad community',
    body: [
      'In Islamabad’s rapidly evolving real estate landscape, trust and proven execution set true industry leaders apart. Monarch Marketing and Builders has firmly established itself as a premier name in real estate consultancy and development, proudly celebrating over 100 successfully closed deals across three of the capital’s most sought-after housing societies: Faisal Margalla City (FMC), Faisal Hills, and Multi Gardens B-17.',
      'Whether assisting families in finding their dream residence or guiding investors toward high-yield opportunities, Monarch’s success is rooted in transparent advisory, deep market knowledge, and personalized client service. Beyond brokerage, the company demonstrates its commitment to quality urban living on the ground, currently managing 6 active construction sites across these prime communities.',
      'Each active site reflects meticulous planning, modern architectural aesthetics, and unwavering attention to structural integrity. By seamlessly combining real estate marketing expertise with hands-on building execution, Monarch Marketing and Builders offers clients a reliable, end-to-end property experience. As Faisal Margalla City, Faisal Hills, and B-17 continue to flourish, Monarch remains dedicated to shaping exceptional homes and delivering lasting value—one milestone and one satisfied client at a time.'
    ],
    focus: '100+ closed deals · 6 active construction sites · FMC, Faisal Hills & Multi Gardens B-17'
  },
  {
    slug: 'excellence-in-every-brick',
    category: 'CONSTRUCTION & BUILDERS SERVICES',
    title: 'Excellence in Every Brick: Premium Construction Delivered Ahead of Schedule',
    excerpt: 'The construction principles behind dependable project delivery: skilled teams, A-quality materials and disciplined schedules.',
    image: 'photo-1600585154340-be6161a56a0c',
    imageAlt: 'Modern home construction with quality architectural detailing',
    body: [
      'Constructing a home or commercial space is one of life’s most significant investments, requiring skilled craftsmanship, dependable timelines, and uncompromising material quality. At Monarch Marketing and Builders, our construction and builders services are designed to exceed expectations at every stage of the building process.',
      'Our core expertise rests on three fundamental pillars: top-tier teams, A-quality materials, and on-time delivery. Every project is executed by experienced engineers, architects, and dedicated site supervisors who ensure precision from foundation excavation to final handover. We strictly use certified, best A-quality construction materials—including high-grade steel, cement, bricks, and electrical and plumbing fittings—guaranteeing durability, safety, and long-term structural resilience.',
      'What truly distinguishes our service is our discipline with schedules. While delays are common in the construction industry, Monarch prides itself on completing and delivering projects before the agreed deadline without ever cutting corners on quality. Through rigorous site management, proactive supply chain planning, and transparent client updates, we turn complex blueprints into finished landmarks smoothly and efficiently. When you build with Monarch, you invest in peace of mind, superior craftsmanship, and a space delivered ready for tomorrow.'
    ],
    focus: 'Best A-quality materials · Delivered before deadline · Expert construction teams'
  },
  {
    slug: 'elevating-spaces-luxury-interior-design',
    category: 'INTERIOR DESIGNING & FINISHING SERVICES',
    title: 'Elevating Spaces: Luxury Interior Design and Finishing for Villas and Offices',
    excerpt: 'How tailored layouts, lighting, materials and finishing bring residential villas and professional workspaces to life.',
    image: 'photo-1600210492486-724fe5c67fb0',
    imageAlt: 'Refined contemporary living room with premium interior finishes',
    body: [
      'A well-built structure truly comes to life through thoughtful interior design and refined finishing. Monarch Marketing and Builders offers bespoke interior designing and finishing services to discerning clients across Islamabad, with a primary focus on Faisal Margalla City, Faisal Hills, and Multi Gardens B-17.',
      'Our core expertise lies in premium office finishing and luxury residential villas. From sleek, modern corporate workspaces that enhance productivity and brand presence to warm, elegant villa interiors crafted for comfortable family living, our design team blends aesthetics with everyday functionality. Every detail—including custom woodwork, lighting layouts, false ceilings, flooring, and color palettes—is tailored to reflect the client’s unique vision and lifestyle.',
      'Backing every project is a powerhouse team bringing over 30 years of combined experience in the construction and finishing industry. Actively serving FMC, Faisal Hills, and Multi Gardens B-17 since 2018, we understand local architectural trends, climate considerations, and the exact standards expected in Islamabad’s premier communities. Whether transforming a shell structure into a turnkey villa or giving a commercial office an executive edge, Monarch delivers timeless elegance, superior finishes, and craftsmanship built to inspire for decades.'
    ],
    focus: 'Premium villas & office finishing · 30+ years team experience · Active since 2018'
  }
];
