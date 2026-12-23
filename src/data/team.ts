// Team members shown on /team/. Edit names, roles and quotes here.
// story: leave empty until each person sends their short bio.
export interface Member {
  name: string;
  role: string;
  quote: string;
  story?: string;
  tone: string;
  photo?: string; // e.g. '/team/brandi.jpg' once headshots are added to public/team/
  division?: string;
}

export const leaders: Member[] = [
  { name: 'Brandi England', role: 'Founder & GM', quote: 'I believe every actor deserves someone who answers the phone.', tone: '#3A332B' },
  { name: 'Lisiane (Liz) Biset', role: 'Partner & Head of Marketing', quote: 'Connection is the heart of everything we do.', tone: '#2A2420' },
  { name: 'Kathryn MacMillan', role: 'Principal Agent', quote: 'Details matter. People more.', tone: '#5B4A3A' },
];

export const agents: Member[] = [
  { name: 'Annette Chan', role: 'Principal Agent', quote: 'Strategy today, opportunity tomorrow.', tone: '#2F2A26' },
  { name: 'Tori Hunter', role: 'Principal Agent', quote: 'Kindness. Clarity. Commitment.', tone: '#7A6450' },
  { name: 'Annie Nelson', role: 'Principal Agent', quote: 'People first. Always.', tone: '#3E3530' },
  { name: 'Ariana Chan', role: 'AG Agent / Manager', quote: 'Bringing the right people together.', tone: '#4A3F36' },
  { name: 'Phil Keohavong', role: 'AG Agent / Manager', quote: 'Relationships build careers.', tone: '#5B4A3A' },
];

export const divisions: Member[] = [
  { name: 'Ariana Chan', role: 'Background Manager', quote: 'The right fit makes all the difference.', tone: '#4A3F36', division: 'Background Division' },
  { name: 'Annie Nelson', role: 'Creator Division Lead', quote: 'Supporting creators at every stage.', tone: '#3E3530', division: 'Creator Division' },
  { name: 'Joanna Ranelli', role: 'Administration Manager', quote: 'Keeping everything running smoothly.', tone: '#6A5846', division: 'Admin & Support' },
];

export const initials = (n: string) => n.replace(/\(.*?\)/g, '').split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
