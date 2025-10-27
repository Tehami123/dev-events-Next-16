export type EventItem = {
  title: string;
  image: string; // path under /public/images (e.g. /images/name.jpg)
  slug: string; // unique slug used for routing or keys
  location: string;
  date: string; // ISO date (YYYY-MM-DD)
  time: string; // human-readable time or time range
};

export const events: EventItem[] = [
  {
    title: 'Next.js Conf 2025',
    image: '/images/event-full.png',
    slug: 'nextjs-conf-2025',
    location: 'Online & San Francisco, CA',
    date: '2025-11-12',
    time: '09:00 - 17:00 (PST)'
  },
  {
    title: 'React Summit 2026',
    image: '/images/event1.png',
    slug: 'react-summit-2026',
    location: 'Amsterdam, Netherlands',
    date: '2026-02-20',
    time: '10:00 - 18:00 (CET)'
  },
  {
    title: 'KubeCon + CloudNativeCon 2025',
    image: '/images/event2.png',
    slug: 'kubecon-2025',
    location: 'Chicago, IL, USA',
    date: '2025-12-02',
    time: '08:30 - 18:00 (CST)'
  },
  {
    title: 'PyCon US 2026',
    image: '/images/event3.png',
    slug: 'pycon-2026',
    location: 'Pittsburgh, PA, USA',
    date: '2026-04-15',
    time: '09:00 - 17:30 (EDT)'
  },
  {
    title: 'AWS re:Invent 2025',
    image: '/images/event4.png',
    slug: 'aws-reinvent-2025',
    location: 'Las Vegas, NV, USA',
    date: '2025-11-25',
    time: '09:00 - 19:00 (PST)'
  },
  {
    title: 'HackMIT 2026',
    image: '/images/event5.png',
    slug: 'hackmit-2026',
    location: 'Cambridge, MA, USA',
    date: '2026-01-24',
    time: '18:00 - 20:00 (EST)'
  },
  {
    title: 'JSConf EU 2026',
    image: '/images/event6.png',
    slug: 'jsconf-eu-2026',
    location: 'Lisbon, Portugal',
    date: '2026-05-10',
    time: '09:30 - 17:30 (WEST)'
  }
];

export default events;
