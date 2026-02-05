export type Event = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: Event[] = [
  {
    title: 'JSConf EU 2026',
    image: '/images/event1.png',
    slug: 'jsconf-eu-2026',
    location: 'Berlin, Germany',
    date: 'May 15–17, 2026',
    time: '09:00–18:00 CET',
  },
  {
    title: 'React Summit Amsterdam',
    image: '/images/event2.png',
    slug: 'react-summit-amsterdam-2026',
    location: 'Amsterdam, Netherlands',
    date: 'June 6–7, 2026',
    time: '09:30–18:30 CET',
  },
  {
    title: 'Next.js Global Conf',
    image: '/images/event3.png',
    slug: 'nextjs-global-conf-2026',
    location: 'San Francisco, CA, USA',
    date: 'July 22–23, 2026',
    time: '10:00–17:30 PT',
  },
  {
    title: 'Global DevRel & DX Summit',
    image: '/images/event4.png',
    slug: 'global-devrel-dx-summit-2026',
    location: 'London, United Kingdom',
    date: 'September 10–11, 2026',
    time: '09:00–17:00 BST',
  },
  {
    title: 'AI & Web Hackathon Weekend',
    image: '/images/event5.png',
    slug: 'ai-web-hackathon-weekend-2026',
    location: 'Remote / Online',
    date: 'October 4–6, 2026',
    time: '48-hour hackathon',
  },
  {
    title: 'Open Source Festival Lagos',
    image: '/images/event6.png',
    slug: 'open-source-festival-lagos-2026',
    location: 'Lagos, Nigeria',
    date: 'November 14–15, 2026',
    time: '09:00–18:00 WAT',
  },
];

