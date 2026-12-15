export const profile = {
  name: "Bonnie Ferdinand Akbar",
  location: "Jakarta, Indonesia",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bonnieferdinand", icon: "ph:linkedin-logo-duotone" },
    { label: "Behance", href: "https://www.behance.net/bonnieferdinand", icon: "ph:behance-logo-duotone" },
    { label: "Dribbble", href: "https://dribbble.com/bonnieferdinand", icon: "ph:dribbble-logo-duotone" },
    { label: "Instagram", href: "https://www.instagram.com/bonnieferdinand", icon: "ph:instagram-logo-duotone" },
    { label: "X", href: "https://x.com/bonnieferdinand", icon: "ph:x-logo-duotone" },
  ],
};

export interface Role {
  title: string;
  period: string;
  location: string;
  type?: string;
  points?: string[];
}

export interface Company {
  name: string;
  logo?: { src: string; wide?: boolean };
  monogram?: string;
  roles: Role[];
}

export const experience: Company[] = [
  {
    name: "Telkomsel",
    logo: { src: "logos/telkomsel.svg", wide: true },
    roles: [
      {
        title: "Home Wireless Broadband Product Management",
        period: "Sep 2025 to present",
        location: "Jakarta",
        type: "Full-time",
        points: [
          "Lead the product roadmap for Telkomsel Orbit and EZnet Hotspot, home internet on 4G and 5G.",
          "Run competitive analysis and work with engineering, marketing, sales and operations on launches.",
        ],
      },
      { title: "Home LTE Product Management", period: "Dec 2024 to Sep 2025", location: "Jakarta", type: "Full-time" },
    ],
  },
  {
    name: "Telkom Foundation",
    logo: { src: "logos/telkom-foundation.png" },
    roles: [
      {
        title: "System Analyst & UI/UX Designer",
        period: "May 2023 to Nov 2024",
        location: "Bandung",
        type: "Contract",
        points: [
          "Analysed department workflows and turned them into web and mobile apps.",
          "Redesigned user flows and interfaces, and built design systems for shared use cases.",
          "Designed social, motion, presentation and print work within the brand guidelines.",
        ],
      },
    ],
  },
  {
    name: "Telkom University Surabaya",
    logo: { src: "logos/telkom-university.png" },
    roles: [
      {
        title: "Public Relations Student Staff, Executive Secretariat",
        period: "Oct 2022 to Apr 2023",
        location: "Surabaya",
        type: "Part-time",
        points: [
          "Planned social content around celebrations and holidays, and filmed and edited official events.",
        ],
      },
      {
        title: "Public Relations Intern, Executive Secretariat",
        period: "Aug 2022 to Oct 2022",
        location: "Surabaya",
        type: "Internship",
        points: [
          "Designed the wireframes and prototype for Coma, a content management site for the PR division, and helped build its front end in HTML and CSS.",
          "Redesigned the presentation template that lecturers and staff now use as the university standard.",
        ],
      },
      {
        title: "Mobile UX Designer",
        period: "Jun 2020 to Sep 2020",
        location: "Surabaya",
        type: "Contract",
        points: ["Researched the applicant journey and designed Beebit, from journey map to high-fidelity prototype."],
      },
      {
        title: "Digital Media Student Staff, Admission & Marketing",
        period: "Nov 2019 to May 2021",
        location: "Surabaya",
        type: "Part-time",
        points: ["Made video and print material for admission roadshows and the university's social channels."],
      },
    ],
  },
  {
    name: "Yayasan Sagasitas Indonesia",
    monogram: "S",
    roles: [
      {
        title: "Graphic Design Mentor",
        period: "Aug 2018 to Aug 2019",
        location: "Yogyakarta",
        type: "Part-time",
        points: [
          "Mentored high school students on design projects for a national competition.",
          "Volunteered at and monitored Sagasitas regional science exhibitions.",
        ],
      },
    ],
  },
];

export interface Credit {
  title: string;
  by: string;
  date: string;
}

export const awards: Credit[] = [
  { title: "3rd winner, Science Paper Competition", by: "Institut Teknologi Telkom Surabaya", date: "Mar 2020" },
  { title: "1st winner, Sagasitas Research Exhibition 2018", by: "Sagasitas", date: "Jun 2018" },
  { title: "Best Concept, Sagasitas Research Exhibition 2017", by: "Sagasitas", date: "Jun 2017" },
];

export const publications: Credit[] = [
  {
    title: "CETEER: A Full Featured IoT-Software Solution for a Better Driving Experience and Transportation Ecosystem",
    by: "Institut Teknologi Telkom Surabaya",
    date: "Apr 2020",
  },
  { title: "CETUS: An All-in-one Consultant Platform for Startups", by: "Institut Teknologi Telkom Surabaya", date: "Nov 2019" },
  { title: "SPOCIAL: An Innovative Social Fitness Tracking App", by: "Yayasan Sagasitas Indonesia", date: "Jul 2018" },
];

export const certifications: Credit[] = [
  { title: "Project Management Specialization", by: "Google", date: "Aug 2024" },
  { title: "Belajar Dasar Pemrograman Web", by: "Dicoding Indonesia", date: "Aug 2023" },
  { title: "Junior Mobile Programmer", by: "Badan Nasional Sertifikasi Profesi", date: "Jul 2022" },
  { title: "Memulai Pemrograman Dengan Java", by: "Dicoding Indonesia", date: "Apr 2022" },
  { title: "Kickstart UI UX Design Journey", by: "Rakamin Academy", date: "Apr 2022" },
  { title: "Memulai Pemrograman Dengan Dart", by: "Dicoding Indonesia", date: "Mar 2022" },
  { title: "UI/UX Design: Gestalt Principle", by: "BuildWithAngga", date: "Mar 2022" },
  { title: "Complete UI Designer: Visual Design, Prototype, Usability Testing", by: "BuildWithAngga", date: "Jan 2022" },
  { title: "Learn Figma: UI/UX Design Essential Training", by: "Udemy", date: "May 2020" },
];

export const education = [
  {
    school: "Telkom University",
    detail: "Bachelor's degree, Information Systems",
    period: "2019 to 2023",
    points: [
      "Graduated early, in 3.5 years, with a GPA of 3.56.",
      "Assistant lecturer for the Interaction Design course, teaching Figma and UI/UX each year.",
      "Thesis: a UX evaluation and UI redesign of the XGracias app using Design Thinking and Maze usability testing.",
    ],
  },
  { school: "Asia University, Taiwan", detail: "Non-degree, Investment and Fintech", period: "Jul to Aug 2022" },
  { school: "SMAN 10 Yogyakarta", detail: "High school", period: "2016 to 2019" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Product", items: ["Product management", "Product marketing", "Marketing", "Product design"] },
  {
    group: "Design and research",
    items: [
      "User interface design",
      "UX research",
      "Qualitative and quantitative research",
      "Mobile app design",
      "Web design",
      "Prototyping",
      "Graphic design",
    ],
  },
  {
    group: "Build",
    items: ["Web development", "HTML", "CSS", "Mobile app development", "Game development", "Content management"],
  },
  { group: "Languages", items: ["Indonesian (native)", "English (professional)"] },
];

export const organisations: { name: string; role: string; period: string; points?: string[] }[] = [
  {
    name: "CODER, Telkom University",
    role: "Head of UI/UX Division",
    period: "Aug 2020 to Dec 2021",
    points: [
      "Designed CODER's logo and brand identity as the club was founded.",
      "Planned and ran redesigns of the XGracias mobile app and the e-learning site with the university's IT department, coaching members through flows, wireframes and prototypes.",
    ],
  },
  {
    name: "ECITTS, Entrepreneur Club",
    role: "Head of IT Development Division",
    period: "Nov 2019 to Jul 2020",
    points: ["Designed the club's logo and brand identity, and planned its Instagram content."],
  },
  {
    name: "Student Council, SMAN 10 Yogyakarta",
    role: "Head of Media & IT Division",
    period: "Oct 2016 to Sep 2018",
  },
];
