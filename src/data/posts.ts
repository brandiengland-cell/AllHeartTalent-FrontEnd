// Blog posts. To publish a full post on the site, add src/posts/<slug>.md (the card then opens it).
// Talent spotlights are posts too: use topic 'Spotlight', the talent's photo as `image`.
export type Post = { slug: string; title: string; date: string; topic: string; image?: string; excerpt: string; tone: string; link?: string };
export const posts: Post[] = [
  { slug: 'actra-commercials-info-for-parents', title: 'ACTRA Commercials: Info for Parents', date: 'July 21, 2026', topic: 'Unions', image: '/blog/actra-commercials-parents.jpg', excerpt: 'What parents need to know when their child books a union commercial: payment, paperwork, residuals and what happens after the shoot.', tone: '#3A332B' },
  { slug: 'voice-over-work-in-canada', title: 'Getting Into Voice Over Work in Canada: Reels, Home Studios & Where to Submit', date: 'June 30, 2026', topic: 'Voice', image: '/blog/voice-over-canada.jpg', excerpt: 'A beginner’s guide to demo reels, home studio basics, Source-Connect, Casting Workbook and contract red flags.', tone: '#5B4A3A' },
  { slug: 'the-10-minute-daily-actor-workout', title: 'The 10-Minute Daily Actor Workout', date: 'June 22, 2026', topic: 'Craft', image: '/blog/daily-actor-workout.jpg', excerpt: 'Breathwork, voice warm-ups, physical release and reflection: ten minutes a day to stay audition-ready.', tone: '#2F2A26' },
  { slug: 'how-to-memorize-lines-fast', title: 'How to Memorize Lines FAST', date: 'June 16, 2026', topic: 'Craft', image: '/blog/memorize-lines.jpg', excerpt: 'Break the script into beats, use movement and repetition, record yourself and analyse the text.', tone: '#7A6450' },
  { slug: 'the-inner-circle-every-actor-needs-to-thrive', title: 'The Inner Circle Every Actor Needs to Thrive', date: 'June 1, 2026', topic: 'Career', image: '/blog/inner-circle.jpg', excerpt: 'Success takes more than talent: the mentors, coaches and mental health advocates who keep actors going.', tone: '#3E3530' },
  { slug: 'headshots-101', title: 'Headshots 101', date: 'May 18, 2026', topic: 'Materials', image: '/blog/headshots-101.jpg', excerpt: 'Your headshot’s job isn’t to be the prettiest photo. It’s to show casting exactly where you fit.', tone: '#6A5846' },
  { slug: 'self-tape-set-up-101', title: 'Self-Tape Set-up 101', date: 'May 1, 2026', topic: 'Self-tapes', excerpt: 'Lighting, clear sound and a neutral background: the basics that make a self-tape look professional.', tone: '#4A3F36' },
  { slug: 'slating-101', title: 'Slating 101', date: 'April 27, 2026', topic: 'Self-tapes', image: '/blog/slating-101.jpg', excerpt: 'Your slate is your first impression: confidence, professionalism and on-camera presence in seconds.', tone: '#2A2420' },
  { slug: 'acting-foundations', title: 'Acting Foundations', date: 'April 7, 2026', topic: 'Career', image: '/blog/acting-foundations.jpg', excerpt: 'A hard truth about getting auditions, and the foundations that change it.', tone: '#5B4A3A' },
];

export const currentBlog = 'https://www.allhearttalent.ca/vancouver-film-tv-blog';
