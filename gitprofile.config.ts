// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'cjnew', // Hidden for now, but kept here for future GitHub display.
    display: false,
  },
  profile: {
    name: 'Christian Marbury',
    bio: 'Software Engineering graduate with experience in academic technology, student services, and administrative systems.',
    location: 'Los Angeles County, CA',
    avatar: 'local-profile-image',
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/gitprofile/',
  projects: {
    github: {
      display: false, // GitHub projects are replaced by the work experience section.
      header: 'Work Experience',
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['arifszn/gitprofile', 'arifszn/pandora'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [],
    },
  },
  seo: {
    title: 'Portfolio of Christian Marbury',
    description:
      'Christian Marbury, Software Engineering student based in Los Angeles County.',
    imageURL: '',
  },
  social: {
    linkedin: '',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '', // example: 'pewdiepie'
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    discord: '',
    telegram: '',
    website: '',
    phone: '',
    email: 'cjmarbury03@gmail.com',
  },
  resume: {
    fileUrl: '', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'Software Engineering',
    'PowerShell',
    'Help Desk Ticketing',
    'Hardware Inventory',
    'Software Inventory',
    'Banner',
    'OnBase',
    'Smartsheet',
    'Excel',
    'Microsoft Teams',
    'SARS',
    'Student Records',
  ],
  experiences: [
    {
      company: 'Citrus College',
      position: 'EOPS & CARE Student Services Assistant',
      from: 'August 2024',
      to: 'March 2025',
      highlights: [
        'Evaluated student transcripts for academic progress and program eligibility.',
        'Supported student records, registration, tutoring arrangements, and office workflows.',
        'Updated student information across Smartsheet, Banner, OnBase, Excel, Microsoft Teams, and SARS.',
        'Coordinated with counselors and staff to connect students with resources.',
      ],
    },
    {
      company: 'Mount San Antonio College Admissions and Records',
      position: 'Admissions Assistant Level II',
      from: 'August 2021',
      to: 'November 2023',
      highlights: [
        'Answered student questions at the front counter and over the phone.',
        'Used Banner, OnBase, and Smartsheet to retrieve and update student records.',
        'Assisted students with transcript orders and important document retrieval.',
        'Collaborated with academic advisors to support students navigating academic programs.',
      ],
    },
    {
      company: 'Mount San Antonio College Academic Technology',
      position: 'IT/Academic Technology Intern',
      from: 'August 2022',
      to: 'October 2023',
      highlights: [
        'Logged, triaged, and updated help desk tickets with clear case notes.',
        'Maintained hardware and software inventory spreadsheets for auditing.',
        'Archived loaner device agreements and check-in/out logs.',
        'Connected PowerShell scripts with the centralized software inventory platform.',
      ],
    },
    {
      company: 'DataAnnotation',
      position: 'Software Engineer',
      from: 'March 2024',
      to: 'August 2024',
      highlights: [
        'Optimized AI models to enhance data analysis capabilities, resulting in a 30% improvement in accuracy.',
        'Conducted thorough code reviews, identifying and resolving issues early, which reduced deployment errors by 20%.',
        'Authored extensive, high-level documentation, facilitating quicker development cycles and code reviews by 50%.',
      ],
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Cloud Practitioner',
      body: 'Amazon Web Services certification',
      year: 'Earned April 2026',
      link: 'aws-certificate-pdf',
    },
    {
      name: 'ITIL 4 Foundations',
      body: 'IT service management foundation certification',
      year: 'Earned April 2026',
      link: 'itil4-certificate-pdf',
    },
  ],
  educations: [
    {
      institution: 'Western Governors University',
      degree: 'Bachelor of Science, Software Engineering',
      from: 'Graduated',
      to: 'May 2026',
    },
  ],
  publications: [
    // Publications are not displayed in this customized layout.
  ],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: '', // to hide blog section, keep it empty
    limit: 2, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'business',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: '',

  enablePWA: false,
};

export default CONFIG;
