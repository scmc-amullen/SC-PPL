export type AudienceTabId = 'enrichment' | 'career' | 'youth';

export type CourseCategory =
  | 'Personal Enrichment'
  | 'Career & Professional'
  | 'Kids on Campus'
  | 'Fitness & Aquatics'
  | 'Online (Ed2Go)';

export interface PPLCourse {
  id: string;
  code: string;
  title: string;
  tab: AudienceTabId;
  category: CourseCategory;
  term: 'Winter 2026' | 'Spring/Summer 2026';
  dates: string;
  schedule: string;
  location: string;
  tuition: number;
  seatsLeft: number;
  summary: string;
  image: string;
  imageAlt: string;
  audienceNote: string;
}

export interface PPLNewsItem {
  id: string;
  date: string;
  title: string;
  category: string;
  summary: string;
  actionLabel: string;
  targetCategory?: CourseCategory;
}

export interface PPLUpcomingDate {
  id: string;
  date: string;
  title: string;
  detail: string;
  targetTab?: AudienceTabId;
  targetCourseId?: string;
}

export const PPL_IMAGES = {
  artisan: '/src/assets/images/ppl_hero_artisan_1796238363398.jpg',
  culinary: '/src/assets/images/ppl_hero_culinary_1796238363391.jpg',
  tech: '/src/assets/images/ppl_community_tech_1796238364162.jpg',
  wellness: '/src/assets/images/ppl_community_wellness_1796238364619.jpg',
  youthStem: '/src/assets/images/ppl_course_youth_stem_1796238364918.jpg',
  lifelong: '/src/assets/images/ppl_course_lifelong_1796238365565.jpg',
} as const;

export const ENRICHMENT_TRACKS: string[] = [
  'Culinary Arts & Artisan Baking',
  'Ceramics, Painting & Fine Arts',
  'Aquatics, Yoga & Fitness',
  'World Languages & Conversation',
  'Digital Photography & Design',
  'Personal Finance & Investing',
  'Home, Garden & Woodworking',
  'Music, Dance & Performing Arts',
  'Lifelong Learning Lectures',
  'Motorcycle & Outdoor Safety',
  'Online Self-Paced Hobbies',
];

export const PPL_COURSES: PPLCourse[] = [
  // Personal Enrichment (Tab: enrichment)
  {
    id: 'ces-wheel-ceramics',
    code: 'CES-2104',
    title: 'Wheel-Thrown Ceramics',
    tab: 'enrichment',
    category: 'Personal Enrichment',
    term: 'Winter 2026',
    dates: 'Jan 20 – Mar 10',
    schedule: 'Tue, 6:00 PM – 9:00 PM',
    location: 'Liberal Arts Studio 118',
    tuition: 195,
    seatsLeft: 6,
    summary:
      'Learn centering, throwing, trimming, and studio glazing from working ceramicists. Clay and firing included.',
    image: PPL_IMAGES.artisan,
    imageAlt: 'Adult learner shaping clay on a pottery wheel in a sunlit studio',
    audienceNote: 'Open to beginners & returning makers',
  },
  {
    id: 'ces-artisan-culinary',
    code: 'CES-1408',
    title: 'Weeknight Bistro Cooking',
    tab: 'enrichment',
    category: 'Personal Enrichment',
    term: 'Winter 2026',
    dates: 'Jan 29 – Feb 26',
    schedule: 'Thu, 6:30 PM – 9:00 PM',
    location: 'VisTaTech Culinary Lab',
    tuition: 165,
    seatsLeft: 4,
    summary:
      'Hands-on knife skills, pan sauces, and seasonal entrees taught in Schoolcraft’s commercial teaching kitchens.',
    image: PPL_IMAGES.culinary,
    imageAlt: 'Woman preparing fresh vegetables in a bright culinary teaching kitchen',
    audienceNote: 'All ingredients & aprons provided',
  },
  {
    id: 'ces-watercolor-studio',
    code: 'CES-1822',
    title: 'Botanical Watercolor Studio',
    tab: 'enrichment',
    category: 'Personal Enrichment',
    term: 'Spring/Summer 2026',
    dates: 'Apr 07 – May 19',
    schedule: 'Tue, 1:00 PM – 3:30 PM',
    location: 'McDowell Center Room 204',
    tuition: 135,
    seatsLeft: 9,
    summary:
      'Explore wet-on-wet washes, color mixing, and botanical illustration in a relaxed, supportive daytime studio.',
    image: PPL_IMAGES.lifelong,
    imageAlt: 'Lifelong learners painting watercolors around a bright studio table',
    audienceNote: 'Ideal for adults & lifelong learners',
  },
  {
    id: 'ces-mindful-vinyasa',
    code: 'CES-3041',
    title: 'Morning Vinyasa & Mobility',
    tab: 'enrichment',
    category: 'Fitness & Aquatics',
    term: 'Winter 2026',
    dates: 'Jan 19 – Mar 16',
    schedule: 'Mon & Wed, 8:30 AM – 9:30 AM',
    location: 'PE Building Studio B',
    tuition: 98,
    seatsLeft: 11,
    summary:
      'Build functional strength, joint mobility, and steady breathing with an experienced campus wellness instructor.',
    image: PPL_IMAGES.wellness,
    imageAlt: 'Wellness instructor smiling inside a sunlit timber fitness studio',
    audienceNote: 'All fitness levels welcome',
  },

  // Career & Professional (Tab: career)
  {
    id: 'cpd-applied-analytics',
    code: 'CPD-4102',
    title: 'Applied Data & Excel BI',
    tab: 'career',
    category: 'Career & Professional',
    term: 'Winter 2026',
    dates: 'Feb 03 – Mar 24',
    schedule: 'Tue, 6:00 PM – 8:30 PM',
    location: 'Biomedical Tech Center 210',
    tuition: 285,
    seatsLeft: 7,
    summary:
      'Turn operational spreadsheets into automated Power Query models and executive dashboards for immediate workplace impact.',
    image: PPL_IMAGES.tech,
    imageAlt: 'Professional holding a tablet inside a modern technology training lab',
    audienceNote: '2.0 CEUs · Certificate of Completion',
  },
  {
    id: 'cpd-project-leadership',
    code: 'CPD-4215',
    title: 'Practical Project Management',
    tab: 'career',
    category: 'Career & Professional',
    term: 'Spring/Summer 2026',
    dates: 'Apr 09 – May 28',
    schedule: 'Thu, 6:00 PM – 8:30 PM',
    location: 'VisTaTech Center 305',
    tuition: 310,
    seatsLeft: 12,
    summary:
      'Master scope planning, risk tracking, and agile sprint cadences built for Southeast Michigan managers and team leads.',
    image: PPL_IMAGES.lifelong,
    imageAlt: 'Adult professionals collaborating around a table in a sunlit seminar room',
    audienceNote: 'Employer tuition sponsorship eligible',
  },
  {
    id: 'cpd-scech-educators',
    code: 'CPD-4480',
    title: 'STEM Design for K–12 Educators',
    tab: 'career',
    category: 'Career & Professional',
    term: 'Spring/Summer 2026',
    dates: 'May 02 – May 16',
    schedule: 'Sat, 9:00 AM – 1:00 PM',
    location: 'Manufacturing & Eng. Center',
    tuition: 175,
    seatsLeft: 8,
    summary:
      'Earn Michigan SCECH recertification credits through hands-on engineering design challenges ready for your classroom.',
    image: PPL_IMAGES.youthStem,
    imageAlt: 'Hands-on robotics kit and tools on a clean engineering workbench',
    audienceNote: '12 Michigan SCECH hours approved',
  },
  {
    id: 'cpd-ed2go-medical',
    code: 'CPD-5019',
    title: 'Medical Billing & Coding Prep',
    tab: 'career',
    category: 'Online (Ed2Go)',
    term: 'Winter 2026',
    dates: 'Starts Monthly (12 Weeks)',
    schedule: 'Self-Paced Online',
    location: 'Ed2Go Online Portal',
    tuition: 349,
    seatsLeft: 18,
    summary:
      'Prepare for national outpatient coding certification with flexible online modules, instructor Q&A, and practice exams.',
    image: PPL_IMAGES.tech,
    imageAlt: 'Technology professional reviewing digital training modules',
    audienceNote: '100% Online · Flexible schedule',
  },

  // Kids on Campus (Tab: youth)
  {
    id: 'koc-robotics-academy',
    code: 'KOC-1105',
    title: 'Autonomous Robotics Lab',
    tab: 'youth',
    category: 'Kids on Campus',
    term: 'Spring/Summer 2026',
    dates: 'Jun 15 – Jun 19',
    schedule: 'Mon–Fri, 9:00 AM – 3:00 PM',
    location: 'Manufacturing & Eng. Center',
    tuition: 265,
    seatsLeft: 5,
    summary:
      'Grades 5–8 build, wire, and program sensor-guided robots using college fabrication labs and team design sprints.',
    image: PPL_IMAGES.youthStem,
    imageAlt: 'Youth students building a programmable robot together at summer camp',
    audienceNote: 'Entering Grades 5–8',
  },
  {
    id: 'koc-junior-chefs',
    code: 'KOC-1240',
    title: 'Junior Pastry & Kitchen Craft',
    tab: 'youth',
    category: 'Kids on Campus',
    term: 'Spring/Summer 2026',
    dates: 'Jun 22 – Jun 26',
    schedule: 'Mon–Fri, 9:00 AM – 12:30 PM',
    location: 'VisTaTech Culinary Lab',
    tuition: 225,
    seatsLeft: 3,
    summary:
      'Young bakers learn kitchen safety, dough shaping, and seasonal recipes alongside Schoolcraft culinary instructors.',
    image: PPL_IMAGES.culinary,
    imageAlt: 'Fresh culinary ingredients prepared in a bright teaching kitchen',
    audienceNote: 'Entering Grades 4–7',
  },
  {
    id: 'koc-young-sculptors',
    code: 'KOC-1318',
    title: 'Clay, Sketch & Printmaking',
    tab: 'youth',
    category: 'Kids on Campus',
    term: 'Spring/Summer 2026',
    dates: 'Jul 06 – Jul 10',
    schedule: 'Mon–Fri, 1:00 PM – 4:00 PM',
    location: 'Liberal Arts Studio 118',
    tuition: 185,
    seatsLeft: 8,
    summary:
      'Explore hand-built ceramics, block printing, and sketchbook storytelling in a real college fine arts studio.',
    image: PPL_IMAGES.artisan,
    imageAlt: 'Ceramic studio wheel and handmade pottery pieces',
    audienceNote: 'Entering Grades 3–6',
  },
  {
    id: 'koc-swim-athletics',
    code: 'KOC-1452',
    title: 'Youth Swim & Movement Camp',
    tab: 'youth',
    category: 'Kids on Campus',
    term: 'Spring/Summer 2026',
    dates: 'Jul 13 – Jul 17',
    schedule: 'Mon–Fri, 9:00 AM – 12:00 PM',
    location: 'PE Building Aquatics Center',
    tuition: 160,
    seatsLeft: 10,
    summary:
      'Stroke technique, water safety confidence, and indoor field games led by certified Schoolcraft aquatics coaches.',
    image: PPL_IMAGES.wellness,
    imageAlt: 'Campus wellness instructor inside a bright timber fitness studio',
    audienceNote: 'Ages 7–12 · All swim levels',
  },
];

export const PPL_NEWS_ITEMS: PPLNewsItem[] = [
  {
    id: 'news-spring-catalog',
    date: 'DEC 02, 2026',
    title: 'Spring & Summer PPL Class Schedule Now Open for Preview',
    category: 'Schedules',
    summary:
      'Browse over 120 non-credit personal enrichment courses, evening professional workshops, and aquatics sessions on the Livonia campus and online. Early registration ensures first-choice lab and studio seats.',
    actionLabel: 'Browse Spring Courses',
    targetCategory: 'Personal Enrichment',
  },
  {
    id: 'news-koc-preview',
    date: 'NOV 24, 2026',
    title: 'Kids on Campus Expands STEM Labs at Manufacturing Center',
    category: 'Kids on Campus',
    summary:
      'This summer adds six new robotics, CAD prototyping, and electronics camps for Grades 3–12 inside Schoolcraft’s Manufacturing & Engineering Center, plus full-day care combinations.',
    actionLabel: 'Explore Youth Camps',
    targetCategory: 'Kids on Campus',
  },
  {
    id: 'news-culinary-series',
    date: 'NOV 18, 2026',
    title: 'New Evening Culinary & Artisan Baking Workshops Added',
    category: 'Culinary Arts',
    summary:
      'Led by Schoolcraft Culinary Arts faculty inside the VisTaTech Center teaching kitchens, new single-evening and 4-week courses cover sourdough, regional Italian pasta, and knife fundamentals.',
    actionLabel: 'Register for Culinary',
    targetCategory: 'Personal Enrichment',
  },
  {
    id: 'news-scech-pathways',
    date: 'NOV 10, 2026',
    title: 'Approved Michigan SCECH & Workforce Credential Tracks',
    category: 'Career & Tech',
    summary:
      'Educators and local professionals can complete state-approved SCECH hours, data analytics certificates, and flexible Ed2Go online programs without applying to a degree track.',
    actionLabel: 'View Career Courses',
    targetCategory: 'Career & Professional',
  },
];

export const PPL_UPCOMING_DATES: PPLUpcomingDate[] = [
  {
    id: 'date-winter-reg',
    date: 'DEC 05, 2026',
    title: 'Winter PPL Open Registration & Walk-In Support',
    detail: 'Online registration open 24/7; Answer Center phone support 8 a.m.–5 p.m.',
    targetTab: 'enrichment',
  },
  {
    id: 'date-aquatics',
    date: 'DEC 12, 2026',
    title: 'Aquatics & Fitness Priority Seat Release',
    detail: 'Lap swim passes, water aerobics, and morning studio classes.',
    targetCourseId: 'ces-mindful-vinyasa',
  },
  {
    id: 'date-koc-preview',
    date: 'FEB 06, 2027',
    title: 'Kids on Campus Summer Camp Catalog Launch',
    detail: 'Full Pre-K through Grade 12 camp schedule opens for family enrollment.',
    targetTab: 'youth',
  },
  {
    id: 'date-ed2go',
    date: 'JAN 14, 2027',
    title: 'Ed2Go Online Career Cohort Start Date',
    detail: 'Monthly instructor-led and self-paced online professional certificates.',
    targetCourseId: 'cpd-ed2go-medical',
  },
];
