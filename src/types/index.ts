// ─── Project ──────────────────────────────────────────────────────────────────

export interface TimelineStep {
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Personal Project' | 'Competition';
  period: string;
  role: string;
  summary: string;
  problem: string;
  process: TimelineStep[];
  /** Full stack, listed in the details view */
  techStack: string[];
  /** Shorter core stack for the project card; falls back to techStack */
  cardStack?: string[];
  outcomes: string[];
  /** Product screenshots shown in the details view, opened in the lightbox */
  screens?: {
    src: string;
    caption: string;
  }[];
  images: string[];
  hoverMedia: {
    type: 'image' | 'video';
    /** Image URL, or the MP4 source for videos */
    src: string;
    /** Optional WebM source, preferred over MP4 when supported */
    webmSrc?: string;
    /** Still frame shown before a video starts playing */
    poster?: string;
    objectPosition?: string;
    objectFit?: 'cover' | 'contain';
    /** Frame colour (or CSS gradient) behind 'contain' media; defaults to white */
    background?: string;
  };
  githubUrl?: string;
  liveUrl?: string;
  status: 'active' | 'placeholder';
  /** Result shown as a badge next to the title, e.g. "Top 10 Finalist" */
  achievement?: {
    label: string;
    tone: 'gold' | 'silver' | 'emerald';
  };
  /** Certificate received for this project, shown in the details view */
  certificate?: {
    /** Section heading in the details view; defaults to "Certificate" */
    heading?: string;
    image: string;
    title: string;
    issuer: string;
  };
  /** Final standings, shown under the certificate in the details view */
  leaderboard?: {
    image: string;
    title: string;
    issuer: string;
  };
  /** Project posters, shown side by side in the details view (landscape first, then portrait) */
  posters?: string[];
  /** Personal projects: the project's own logo, shown where competitions show the organizer's */
  projectLogo?: string;
  competitionName?: string;
  organizer?: string;
  organizerLogo?: string;
  organizerLogos?: string[];
}

// ─── Experience ───────────────────────────────────────────────────────────────

export interface WorkExperience {
  id: string;
  company: string;
  companyLogo?: string;
  companyPhoto?: string;
  location: string;
  role: string;
  type: 'Part-time' | 'Full-time' | 'Internship' | 'Freelance';
  mode: 'Remote' | 'On-site' | 'Hybrid';
  startDate: string;
  endDate: string;
  isActive: boolean;
  responsibilities: string[];
  skills: string[];
  photos?: string[];
  status: 'active' | 'placeholder';
  /** Completion certificate shown under the role on the Journey page */
  certificate?: {
    image: string;
    title: string;
    issuer: string;
  };
}

// ─── Invitations ──────────────────────────────────────────────────────────────

/** A private event I was invited to, shown on the Journey page */
export interface Invitation {
  id: string;
  event: string;
  host: string;
  /** Organiser logos, shown in place of the host name */
  hostLogos?: { src: string; alt: string }[];
  /** Day of the month, shown large ("08") */
  day: string;
  /** Month and year ("October 2026") */
  month: string;
  /** Weekday and time ("Thursday · 08:00 – 12:30") */
  when: string;
  venue: string;
  invitedAs: string;
  summary: string;
  highlights?: string[];
  /** Photos from the event; the first is the large one */
  photos: { src: string; alt: string; /** CSS object-position for the cropped tile */ position?: string }[];
  /** Proof of the invitation, opened only on request */
  proof: { src: string; caption: string }[];
}

// ─── Milestones ───────────────────────────────────────────────────────────────

export interface Milestone {
  id: string;
  type: 'education' | 'competition';
  /** Display string, e.g. "June 2026" */
  date: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image?: string;
  highlight?: string;
  /** Education only: current GPA, e.g. "3.86 / 4.00" */
  gpa?: string;
  /** Education only: small note under the GPA, e.g. the original scale it was converted from */
  gpaNote?: string;
  /** Education only: academic honours such as a Dean's List */
  honours?: string[];
}
