// Team members shown on /team/. Edit names, roles and quotes here.
// quote and story are optional: leave them out until each person sends theirs.
export interface Member {
  name: string;
  role: string;
  quote?: string;
  story?: string; // full bio for their own page
  imdb?: string; // their IMDbPro link
  photo?: string; // file in public/team/
  tone: string; // placeholder colour if there's no photo
  division?: string;
}

export const leaders: Member[] = [
  { name: 'Brandi England', role: 'Founder & GM', quote: 'They’ll tell you it’s a crazy dream. I’m here to help you prove them wrong.', photo: '/team/brandi-england.jpg', tone: '#3A332B' },
  { name: 'Lisiane (Liz) Biset', role: 'Co-Founder & Partner', quote: 'Connection is the heart of everything we do.', photo: '/team/lisiane-biset.jpg', tone: '#2A2420' },
  { name: 'Kathryn (Katie) MacMillan', role: 'Inclusive Division Lead', quote: 'Details matter. People more.', photo: '/team/kathryn-macmillan.jpg', tone: '#5B4A3A' },
];

export const agents: Member[] = [
  { name: 'Annette Kwok', role: 'Agent', photo: '/team/annette-kwok.jpg', tone: '#2F2A26' },
  { name: 'Katie Goett', role: 'Agent', photo: '/team/katie-goett.jpg', tone: '#6A5846' },
  { name: 'Tori Hunter', role: 'Principal Agent', quote: 'Kindness. Clarity. Commitment.', photo: '/team/tori-hunter.jpg', tone: '#7A6450' },
];

export const divisions: Member[] = [
  { name: 'Annie Crangulescu', role: 'Background Division Lead', photo: '/team/annie-crangulescu.jpg', tone: '#3E3530', division: 'Background Division' },
  { name: 'Annika Chan', role: 'Inclusive Roster', photo: '/team/annika-chan.jpg', tone: '#4A3F36', division: 'Inclusive Division' },
  { name: 'Phil Keohavong', role: 'Payments', quote: 'Relationships build careers.', photo: '/team/phil-keohavong.jpg', tone: '#5B4A3A', division: 'Payments & Admin' },
  { name: 'Robyn Ross', role: 'Payments', photo: '/team/robyn-ross.jpg', tone: '#6A5846', division: 'Payments & Admin' },
];

export const slugOf = (n: string) => n.replace(/\(.*?\)/g, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const allMembers = () => [...leaders, ...agents, ...divisions];

export const initials = (n: string) => n.replace(/\(.*?\)/g, '').split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
