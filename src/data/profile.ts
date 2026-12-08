/**
 * Structured profile data shown on the awards, experience, education and
 * service pages. Each entry renders as one row of a CV-style card: a date
 * badge (and optional location) on the left, title / subtitle / bullet
 * highlights on the right.
 */
export interface ProfileEntry {
  title: string;
  subtitle?: string;
  location?: string;
  dates?: string;
  highlights?: string[];
  url?: string;
  /** Root-relative path to an institution logo, e.g. '/assets/img/logos/scut.svg'. */
  logo?: string;
  /** Icon shown in a tinted disc when there is no logo (see ProfilePage.astro). */
  icon?: IconKey;
  /** Short tag shown next to the title in the homepage summary, e.g. 'Rank 1/95'. */
  tag?: string;
  /** One line each, with a small icon in front (e.g. IEEE societies). */
  items?: { icon?: IconKey; logo?: string; text: string }[];
}

/** Icon names understood by ProfilePage.astro. */
export type IconKey =
  | 'medal'
  | 'award'
  | 'trophy'
  | 'lightbulb'
  | 'plane'
  | 'math'
  | 'graduation'
  | 'star'
  | 'computer'
  | 'circuit'
  | 'chip'
  | 'antenna';

export interface ProfileSection {
  title: string;
  entries: ProfileEntry[];
}

export const awards: ProfileSection[] = [
  {
    title: 'Scholarships',
    entries: [
      {
        title: 'National Scholarship',
        subtitle: 'Ministry of Education of China',
        icon: 'medal',
        dates: '2024 · 2025 · 2026',
        highlights: ['RMB 10,000 per year, awarded three times.'],
      },
      {
        title: 'First-Class Scholarship',
        subtitle: 'South China University of Technology',
        icon: 'graduation',
        dates: '2024 · 2025 · 2026',
        highlights: ['RMB 30,000 per year, awarded three times.'],
      },
      {
        title: 'World-Class University Visiting Program Grant (highest tier)',
        subtitle: 'South China University of Technology',
        icon: 'plane',
        dates: '2026',
        highlights: ['RMB 40,000, which funded the visiting semester at <a href="https://www.berkeley.edu/" target="_blank" rel="noopener noreferrer">UC Berkeley</a>.'],
      },
      { title: 'Xinhaofang Science and Technology Innovation Award', dates: '2025', icon: 'lightbulb', highlights: ['RMB 3,000.'] },
      { title: 'Huameng Scholarship', dates: '2025', icon: 'award', highlights: ['RMB 30,000.'] },
      { title: 'Xiao Noodles Scholarship', dates: '2025', icon: 'star', highlights: ['RMB 3,000.'] },
    ],
  },
  {
    title: 'Competitions',
    entries: [
      {
        title: 'National Third Prize',
        icon: 'trophy',
        subtitle: '9th China National College Student Integrated Circuit Innovation and Entrepreneurship Competition',
        dates: 'Aug 2025',
        highlights: ['Top 9% of over 7,400 teams.'],
      },
      {
        title: 'First Prize, South China Regional',
        icon: 'medal',
        subtitle: '9th China National College Student Integrated Circuit Innovation and Entrepreneurship Competition',
        dates: '2025',
      },
      {
        title: 'First Prize',
        subtitle: '16th National College Student Mathematics Competition',
        icon: 'math',
        dates: '2024',
      },
    ],
  },
];

export const experience: ProfileSection[] = [
  {
    title: 'Research experience',
    entries: [
      {
        title: 'HKUST FACT Lab',
        subtitle: 'Incoming Ph.D. Student · Advisor: <a href="https://fact-lab.hkust.edu.hk/authors/yuan-xie/" target="_blank" rel="noopener noreferrer">Prof. Yuan Xie</a>',
        location: 'Hong Kong',
        dates: 'Aug 2026 – Present',
        logo: '/assets/img/logos/hkust.svg',
        url: 'https://fact-lab.hkust.edu.hk/',
        highlights: ['Wear leveling for high-bandwidth flash in LLM serving (TAMER).'],
      },
      {
        title: 'Shanghai Jiao Tong University',
        url: 'https://en.sjtu.edu.cn/',
        subtitle: 'Research Intern · Advisor: <a href="https://zjru.github.io/" target="_blank" rel="noopener noreferrer">Prof. Jieru Zhao</a>',
        location: 'Shanghai, China',
        dates: 'Sep 2025 – Aug 2026',
        logo: '/assets/img/logos/sjtu.svg',
        highlights: [
          'Pipeline scheduler of TranSAGE, an MLIR-based framework that generates spatial accelerators for Transformers (ASPLOS 2027).',
        ],
      },
      {
        title: 'South China University of Technology',
        url: 'https://www.scut.edu.cn/en/',
        subtitle: 'Advisors: Prof. Xiang Yi and Prof. Enyi Yao',
        location: 'Guangzhou, China',
        dates: 'May – Sep 2025',
        logo: '/assets/img/logos/scut.svg',
        highlights: ['T-Trans DPD, a neural digital predistortion model for wideband power amplifiers (<a href="https://ieee-icta.org/conference-history-2/" target="_blank" rel="noopener noreferrer">ICTA 2025</a>).'],
      },
      {
        title: 'South China University of Technology',
        url: 'https://www.scut.edu.cn/en/',
        subtitle: 'Advisor: Prof. Guangyin Feng',
        location: 'Guangzhou, China',
        dates: 'Mar – May 2025',
        logo: '/assets/img/logos/scut.svg',
        highlights: ['An 11 mW analog front end for a 112 Gb/s PAM-4 wireline receiver in 65 nm CMOS.'],
      },
      {
        title: 'South China University of Technology',
        url: 'https://www.scut.edu.cn/en/',
        subtitle: 'Advisor: Prof. Li Gao',
        location: 'Guangzhou, China',
        dates: 'Nov 2024 – May 2025',
        logo: '/assets/img/logos/scut.svg',
        highlights: ['Led a funded student team designing a 28/39 GHz reconfigurable low-noise amplifier in 65 nm CMOS.'],
      },
    ],
  },
];

export const education: ProfileSection[] = [
  {
    title: 'Education',
    entries: [
      {
        title: 'Ph.D. in Electronic and Computer Engineering',
        subtitle: '<a href="https://hkust.edu.hk/" target="_blank" rel="noopener noreferrer">The Hong Kong University of Science and Technology</a>',
        location: 'Hong Kong',
        dates: 'Incoming',
        logo: '/assets/img/logos/hkust.svg',
        highlights: [
          'Admitted through early admission to the <a href="https://ece.hkust.edu.hk/" target="_blank" rel="noopener noreferrer">Department of Electronic and Computer Engineering</a>.',
          'Advisor: <a href="https://fact-lab.hkust.edu.hk/authors/yuan-xie/" target="_blank" rel="noopener noreferrer">Prof. Yuan Xie</a>.',
        ],
      },
      {
        title: 'B.Eng. in Microelectronic Science and Engineering',
        tag: 'Rank 1/95',
        subtitle: '<a href="https://www.scut.edu.cn/en/" target="_blank" rel="noopener noreferrer">South China University of Technology</a>',
        location: 'Guangzhou, China',
        dates: '2023 – 2027',
        logo: '/assets/img/logos/scut.svg',
        highlights: ['Ranked 1st of 95 in the major.', 'Expected graduation: 2027.'],
      },
      {
        title: 'Visiting Student, Electrical Engineering and Computer Sciences',
        subtitle: '<a href="https://www.berkeley.edu/" target="_blank" rel="noopener noreferrer">University of California, Berkeley</a>',
        location: 'Berkeley, CA, USA',
        dates: 'Jan – May 2026',
        logo: '/assets/img/logos/berkeley.svg',
      },
    ],
  },
];

export const service: ProfileSection[] = [
  {
    title: 'Leadership',
    entries: [
      {
        title: 'President, Student Union of Mingcheng Residential College',
        subtitle: 'South China University of Technology',
        dates: 'Dec 2024 – Dec 2025',
        logo: '/assets/img/logos/mingcheng.png',
      },
      {
        title: 'Student Assistant Class Advisor',
        subtitle: 'School of Microelectronics, South China University of Technology',
        dates: '2024 – 2025',
        logo: '/assets/img/logos/scut-sme.png',
      },
    ],
  },
  {
    title: 'Professional membership',
    entries: [
      {
        title: 'IEEE Student Member',
        dates: 'Current',
        logo: '/assets/img/logos/ieee.svg',
        items: [
          { logo: '/assets/img/logos/ieee-cs.svg', text: 'IEEE Computer Society' },
          { logo: '/assets/img/logos/ieee-cas.svg', text: 'IEEE Circuits and Systems Society' },
          { logo: '/assets/img/logos/ieee-sscs.png', text: 'IEEE Solid-State Circuits Society' },
          { logo: '/assets/img/logos/ieee-mtt.png', text: 'IEEE Microwave Theory and Technology Society' },
        ],
      },
    ],
  },
];
