// Team members shown on /team/ and their own pages at /team/<name>/.
// quote, story (bio) and imdb are optional. Separate bio paragraphs with a blank line.
export interface Member {
  name: string;
  role: string;
  quote?: string;
  story?: string;
  imdb?: string;
  photo?: string; // file in public/team/
  tone: string; // placeholder colour if there's no photo
  division?: string;
}

export const leaders: Member[] = [
  { name: 'Brandi England', role: 'Founder & GM', quote: 'They’ll tell you it’s a crazy dream. I’m here to help you prove them wrong.', photo: '/team/brandi-england.jpg', tone: '#3A332B',
    story: `Brandi dreamed up All Heart over 10 years ago after seeing talented artists navigate the industry without the advocacy they deserved. With a background in business and mental health, she approaches representation through strategy, negotiation, and human insight, balancing contracts with care.

She leads All Heart with a focus on ethical advocacy, long-term career building, and protecting the well-being of the artists she represents.` },
  { name: 'Lisiane (Liz) Biset', role: 'Co-Founder & Content Lead', quote: 'Connection is the heart of everything we do.', photo: '/team/lisiane-biset.jpg', tone: '#2A2420',
    story: `Lisiane’s connection to All Heart began years before its official launch, built on a trusted actor-agent relationship with Brandi. After pausing her acting career, she partnered in building the agency, bringing firsthand industry experience and an actor’s perspective.

She leads with empathy, steadiness, and a deep understanding of the advocacy performers need to thrive.` },
  { name: 'Kathryn (Katie) MacMillan', role: 'Disability Inclusion Division Lead', quote: 'Details matter. People more.', photo: '/team/kathryn-macmillan.jpg', tone: '#5B4A3A',
    story: `A former high school teacher of 15 years, Katie is the lead of All Heart’s Disability Inclusion Division. As the parent of a child with Cerebral Palsy, she brings both professional and lived experience to her work in disability advocacy and authentic representation.

Katie has been an absolute blessing to our agency and her roster. She continues to advance accessible pathways and meaningful inclusion across the film and television industry. Her leadership is grounded in lived experience, determination, and the belief that talent should never be limited by disability.` },
];

export const agents: Member[] = [
  { name: 'Annette Kwok', role: 'Agent · TV / Film / Commercial', photo: '/team/annette-kwok.jpg', tone: '#2F2A26',
    story: `With over a decade of professional experience across creative, corporate, and digital media industries and an interdisciplinary education in the literary arts, Annette combines her passion for the craft of storytelling and psychology with an analytical understanding of narrative and appreciation for performance.

She has cultivated a strong background in project administration, talent acquisition, recruiting, and operations that she applies to her work as an agent, and believes in fostering personalised relationships with her diverse roster as well as industry leaders. As a certified Behavioural Change Specialist and Talent Management Practitioner, Annette is deeply invested in empowering, coaching, and developing artists at every stage of their career on screen, and is driven by a commitment to authentic and meaningful representation in the entertainment landscape.` },
  { name: 'Katie Goett', role: 'Agent · TV / Film / Commercial', photo: '/team/katie-goett.jpg', tone: '#6A5846',
    story: `As a Special FX Makeup Artist, Katie spent years working closely with actors through long hours on set, developing not only her craft but a deep understanding of the industry from the inside out. That hands-on experience now informs her work as an Agent, giving her a unique perspective on both the creative and business sides of the profession.

Becoming an Agent was a natural evolution for Katie. Guiding and advocating for artists brings her fulfilment beyond set artistry, allowing her to support talent as they navigate the complexities of the industry. While her focus is now at the agency, she is still a recognised and requested SFX Makeup Artist within Vancouver’s film community, and you may occasionally find her back on set collaborating.

When she isn’t working at the agency or on set, Katie is likely at a local movie theatre or taking an analog filmmaking class, because at heart, she will always be an artist first.` },
  { name: 'Anna-Lisa', role: 'Agent · TV / Film / Commercial / Voice', photo: '/team/anna-lisa.jpg', tone: '#4A3F36',
    story: `Anna-Lisa had been growing a boutique talent agency with her sister for the past four years. But now that her sis is jumping back into the voice world, Anna-Lisa made the move to All Heart Talent, and she couldn’t be happier.

Anna-Lisa’s other industry experience is as a writer. She created the concept for The Lucy Gray Agency, a comedic series set in an ageist fashion industry, and wrote the script with her sister. Anna-Lisa is also the Creative Associate for a UK-based series whose working title is Pyjama Man.

Anna-Lisa has “lots of” formal education. Let’s just say she can help you find your character in the script, for the screen, and on the mic, with confidence, and has a serious knack for marketing. Two of her favourite tasks as an agent are matching her talents’ hits to each casting breakdown and making talent calls to say, “You booked it!”

Outside the agency, Anna-Lisa is happiest at her family’s cabin in the woods near Mission, surrounded by fellow Scandinavians, crafting, dancing, and tending her vibrant dahlia garden.` },
  { name: 'Nicole Biernaski', role: 'Commercial Agent & Talent Coordinator', photo: '/team/nicole-biernaski.jpg', tone: '#7A6450',
    story: `Nicole brings more than 15 years of public-sector leadership to All Heart Talent, where she has led both global projects and local initiatives. Having worked abroad and alongside diverse teams, she knows how to adapt to changing terrain and advocate thoughtfully for the people she represents.

Nicole approaches representation with structure, clarity and care. She focuses on protecting artists’ well-being while helping them build lasting, sustainable careers.

Away from her laptop, Nicole is happiest with her fingers in the dirt and her toes in the grass. Fun fact: she’s a wild child at heart who was potty-trained in an outhouse, and she has a deep-rooted fear of spiders to show for it.` },
];

export const divisions: Member[] = [
  { name: 'Annie Crangulescu', role: 'Background Lead', photo: '/team/annie-crangulescu.jpg', tone: '#3E3530', division: 'Background Division',
    story: `Annie began her career as an actor, working from ages 14 to 18 before pursuing film production studies to better understand the industry from behind the camera. While moving into production, she found herself continually drawn back to the talent side of the business.

Working alongside background casting directors, Annie discovered a passion for building strong relationships with performers. Supporting and advocating for talent felt like a natural fit, making her transition into an agent role both seamless and intentional.` },
  { name: 'Tori Hunter', role: 'Inclusive Support', quote: 'Kindness. Clarity. Commitment.', photo: '/team/tori-hunter.jpg', tone: '#7A6450', division: 'Disability Inclusion Division',
    story: `Tori supports our Disability Inclusion Division, stepping in to cover the roster whenever Katie is away so our performers always have someone in their corner.` },
  { name: 'Annika Chan', role: 'Admin & Commercials Assist', photo: '/team/annika-chan.jpg', tone: '#4A3F36', division: 'Admin',
    story: `Annika is a graduate of the UBC Theatre and Film department with over seven years of experience in the film industry. As the child of a blind parent, Annika brings both personal insight and professional experience to her work, grounding her creative practice in empathy, accessibility, and authentic representation.

Growing up alongside disability shaped her understanding of how media influences perception, and it continues to inform her commitment to inclusive storytelling.` },
  { name: 'Phil Keohavong', role: 'Payments Team', quote: 'Relationships build careers.', photo: '/team/phil-keohavong.jpg', tone: '#5B4A3A', division: 'Payments',
    story: `Phil has worked in the TV and film industry since 2013, primarily as a background performer, with additional experience as a SOC actor, stand-in, and special ability performer. Over the years, he has built a strong reputation for reliability, preparedness, and on-set awareness, qualities that have consistently contributed to steady work in front of the camera.

In 2024, Phil transitioned into representation, working as a background agent through 2026. He also spent time working under casting directors, further expanding his understanding of production and performer expectations.

He is currently a full member of UBCP and stays actively informed by reviewing each new British Columbia Master Production Agreement (BCMPA) and attending industry meetings whenever possible.

Phil values discipline and professionalism and aims to represent talent who share that same work ethic. He remains available to answer general industry questions within his scope of experience and is committed to helping performers better understand the realities of working on set.` },
  { name: 'Robyn Ross', role: 'Payments Team', photo: '/team/robyn-ross.jpg', tone: '#6A5846', division: 'Payments',
    story: `Robyn joined All Heart’s payments team with a sharp eye for detail and a strong organizational mindset.

She manages payment tracking and background processing with structure and care, ensuring performers are supported smoothly behind the scenes.` },
  { name: 'Geno Mendoza', role: 'Bookkeeping', photo: '/team/geno-mendoza.svg', tone: '#5B4A3A', division: 'Payments' },
];

export const slugOf = (n: string) => n.replace(/\(.*?\)/g, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const allMembers = () => [...leaders, ...agents, ...divisions];

export const initials = (n: string) => n.replace(/\(.*?\)/g, '').split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
