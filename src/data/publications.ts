export interface PublicationAuthor {
  name: string;
  /** The site owner, set in the heading weight used for names on the page */
  self?: boolean;
}

export interface PublicationStep {
  label: string;
  date: string;
  state: 'done' | 'current' | 'upcoming';
}

export interface Publication {
  id: string;
  title: string;
  authors: PublicationAuthor[];
  venue: string;
  /** Formal venue line under the authors */
  venueFull: string;
  status: string;
  role: string;
  place: string;
  when: string;
  /** Public paper and project pages, once released */
  links?: { label: string; url: string }[];
  /** Official main-track call, not a paper PDF */
  callUrl: string;
  /** Review progress, left out once the paper is accepted */
  timeline?: PublicationStep[];
}

/**
 * AAC-BENCH was accepted to the Findings of AAMAS 2027 (not the main proceedings), notified Dec 2026.
 * https://warwick.ac.uk/fac/sci/dcs/aamas2027/guidelines-and-policies/findings/
 * Camera-ready 25 Jan 2027, conference 3–7 May 2027 in Hanoi.
 */
export const publications: Publication[] = [
  {
    id: 'aac-bench',
    title: 'AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents',
    authors: [
      { name: 'The Hieu Pham' },
      { name: 'Phuc Huynh' },
      { name: 'Long Quan Ton', self: true },
      { name: 'Duc Dung Nguyen' },
    ],
    venue: 'AAMAS 2027',
    venueFull: 'CORE A conference · Findings of the 26th International Conference on Autonomous Agents and Multiagent Systems',
    status: 'Accepted',
    role: 'Co-author',
    place: 'Hanoi, Vietnam',
    when: '3–7 May 2027',
    links: [
      { label: 'Paper (arXiv)', url: 'https://arxiv.org/abs/2612.40235' },
      { label: 'Project page', url: 'https://hieugiaosu.github.io/AAC-Bench/' },
    ],
    callUrl: 'https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/',
  },
  {
    // ACIIDS 2027 calendar: https://aciids.pwr.edu.pl/2027/dates.html (deadline extended to 14 Nov 2026, AoE).
    // Notification, camera-ready and registration are only announced as January 2027.
    id: 'driftdx',
    title: 'DriftDx: Diagnosing How Small Language Models Break When the Tool Catalog Changes',
    authors: [
      { name: 'Long Quan Ton', self: true },
      { name: 'Khanh Tuong Huynh' },
      { name: 'Thanh Loi Tran' },
      { name: 'Duc Dung Nguyen' },
      { name: 'Vi Ngoc-Nha Tran' },
    ],
    venue: 'ACIIDS 2027',
    venueFull: 'CORE B conference · 19th Asian Conference on Intelligent Information and Database Systems · Springer LNAI',
    status: 'Under Review',
    role: 'First author',
    place: 'Bali, Indonesia',
    when: '5–7 Apr 2027',
    callUrl: 'https://aciids.pwr.edu.pl/2027/',
    timeline: [
      { label: 'Submitted', date: '14 Nov 2026', state: 'done' },
      { label: 'Peer review', date: 'Nov 2026 – Jan 2027', state: 'current' },
      { label: 'Notification', date: 'Jan 2027', state: 'upcoming' },
      { label: 'Camera-ready', date: 'Jan 2027', state: 'upcoming' },
      { label: 'Conference', date: '5–7 Apr 2027', state: 'upcoming' },
    ],
  },
];
