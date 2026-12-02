// Everything you are likely to edit lives in this file.
// Anything marked "Name to be added" or "[Replace ...]" is a placeholder.

export const EVENT = {
  nameSi: 'සැළලිහිණි',
  nameEn: 'Salalihini',
  faculty: 'Faculty of Computing and Technology',
  university: 'University of Kelaniya',
  dateLabel: 'Date to be announced',
  venueLabel: 'Venue to be announced',
  email: 'officefct@kln.ac.lk',
  facultySite: 'https://fct.kln.ac.lk',
  address: ['University Drive, Bulugaha Junction', 'Kandy Road, Kelaniya, Sri Lanka'],
};

// Scroll-driven background video. Put the extracted frames in /public/frames (see README).
// If no frames are found the site shows a built-in animated Udarata backdrop instead.
export const FRAMES = { path: '/frames' };

export const SOCIAL = [
  { id: 'youtube', label: 'YouTube', handle: 'Watch the performances', href: '' },
  { id: 'facebook', label: 'Facebook', handle: 'News and announcements', href: '' },
  { id: 'tiktok', label: 'TikTok', handle: 'Behind the scenes', href: '' },
];

export const VISION = {
  si: 'දැක්ම',
  title: 'Vision',
  text: 'A faculty where the living art of Udarata walks beside technology, and where every student can sing, dance and act with pride in the culture they inherit.',
};

export const MISSION = {
  si: 'මෙහෙවර',
  title: 'Mission',
  points: [
    'Give every student of the faculty a stage for talents that live beyond the lab.',
    'Keep Udarata dance, drumming, song and drama alive through workshops and rehearsal.',
    'Bring three departments together as one team behind one performance.',
    'Carry the voice of Salalihini to the wider university and community.',
  ],
};

export const ABOUT = {
  paragraphs: [
    'Salalihini is the annual talent showcase of the Faculty of Computing and Technology at the University of Kelaniya. Students who spend the year with algorithms, networks and circuits step into the light for an evening of natum, sangeethaya and natya.',
    'The name belongs to the Salalihini Sandeshaya, a messenger poem written around the fifteenth century by Thotagamuwe Sri Rahula Thera in the Kotte period. In it a myna is sent on a journey across the island and passes through Kelaniya and its temple. We borrow that bird as our messenger, to carry the voices, movements and colours of our students to everyone who comes to watch.',
  ],
  facts: [
    { to: 7, suffix: 'th', label: 'faculty of the University of Kelaniya' },
    { to: 2015, suffix: '', label: 'established on 30 December' },
    { to: 4, suffix: '', label: 'honours degree programmes' },
    { to: 3, suffix: '', label: 'academic departments' },
  ],
};

export const ARTS = [
  {
    id: 'natum',
    si: 'නැටුම',
    en: 'Natum',
    sub: 'Dance',
    icon: 'dancer',
    text: 'Ves and Pahatha Rata, Sabaragamuwa and folk, beside contemporary choreography. Anklets, drums and the turn of a headdress.',
    tags: ['Udarata', 'Pahatha Rata', 'Sabaragamuwa', 'Contemporary'],
  },
  {
    id: 'sangeethaya',
    si: 'සංගීතය',
    en: 'Sangeethaya',
    sub: 'Music',
    icon: 'drum',
    text: 'Geta bera and thammattama to the Salalihini band, with classical, folk and acoustic voices in between.',
    tags: ['Geta Bera', 'Vocal', 'Band', 'Instrumental'],
  },
  {
    id: 'natya',
    si: 'නාට්‍ය',
    en: 'Natya',
    sub: 'Drama',
    icon: 'mask',
    text: 'Short plays, mime, monologue and verse. Kolam masks and modern stage stories for those who tell tales with the whole body.',
    tags: ['Stage Play', 'Mime', 'Verse', 'Kolam'],
  },
];

// Put photos in /public/gallery/2025/ and set src, for example '/gallery/2025/01.jpg'.
export const GALLERY_2025 = [
  { src: '/gallery/2025/art.jpg', alt: 'Dancers in red and gold Ves costume mid turn', caption: 'Ves dance' },
  { src: '/gallery/2025/dancer.jpg', alt: 'Geta bera drummers on stage', caption: 'Geta bera' },
  { src: '/gallery/2025/gallery-music.jpg', alt: 'The Salalihini band performing', caption: 'The band' },
  { src: '/gallery/2025/image.png', alt: 'Actors under stage lights in a short play', caption: 'Natya' },
  { src: '/gallery/2025/singer.jpg', alt: 'Students in the audience clapping', caption: 'The audience' },
  { src: '/gallery/2025/art.jpg', alt: 'A singer holding a high note', caption: 'Vocal' },
  { src: '/gallery/2025/dancer.jpg', alt: 'Backstage preparations with masks and costumes', caption: 'Backstage' },
  { src: '/gallery/2025/image.png', alt: 'The finale with all performers on stage', caption: 'Finale' },
  { src: '/gallery/2025/singer.jpg', alt: 'Lit oil lamps at the opening ceremony', caption: 'Opening lamps' },
];

export const BAND = {
  intro: 'Seven students from three departments, one sound. The Salalihini band opens and closes the evening and keeps the drums talking to the guitars.',
  members: [
    { name: 'Name to be added', role: 'Lead Vocal', note: 'Short line about this member.', photo: '/gallery/2025/vocal.jpeg' },
    { name: 'Name to be added', role: 'Lead Guitar', note: 'Short line about this member.', photo: '/gallery/2025/gitar.jpeg' },
    { name: 'Name to be added', role: 'Bass Guitar', note: 'Short line about this member.', photo: '' },
    { name: 'Name to be added', role: 'Keyboard', note: 'Short line about this member.', photo: '' },
    { name: 'Name to be added', role: 'Drums', note: 'Short line about this member.', photo: '' },
    { name: 'Name to be added', role: 'Geta Bera and Percussion', note: 'Short line about this member.', photo: '' },
    { name: 'Name to be added', role: 'Violin', note: 'Short line about this member.', photo: '' },
  ],
};

export const MESSAGES = [
  { id: 'dean', tab: 'Dean', role: 'Dean', org: 'Faculty of Computing and Technology', name: 'Name to be added', photo: '/gallery/2025/dean.jpeg', text: ['[Replace this with the Dean’s message for Salalihini.]'] },
  { id: 'counsellor', tab: 'Senior Student Counsellor', role: 'Senior Student Counsellor', org: 'Faculty of Computing and Technology', name: 'Name to be added', photo: '/gallery/2025/dean.jpeg', text: ['[Replace this with the Senior Student Counsellor’s message.]'] },
  { id: 'se', tab: 'Software Engineering', role: 'Head of the Department', org: 'Department of Software Engineering', name: 'Name to be added', photo: '/gallery/2025/dean.jpeg', text: ['[Replace this with the message from the Head of Software Engineering.]'] },
  { id: 'ces', tab: 'Computer Systems Engineering', role: 'Head of the Department', org: 'Department of Computer Systems Engineering', name: 'Name to be added', photo: '/gallery/2025/dean.jpeg', text: ['[Replace this with the message from the Head of Computer Systems Engineering.]'] },
  { id: 'ac', tab: 'Applied Computing', role: 'Head of the Department', org: 'Department of Applied Computing', name: 'Name to be added', photo: '/gallery/2025/dean.jpeg', text: ['[Replace this with the message from the Head of Applied Computing.]'] },
];

const TEAMS = ['Programme', 'Media and Design', 'Logistics', 'Sponsorship and Finance'];
const team = (name) => ({
  name,
  leader: { name: 'Name to be added', position: 'Team Leader', photo: '' },
  members: ['Name to be added', 'Name to be added', 'Name to be added'],
});

export const COMMITTEE = [
  { id: 'se', short: 'SE', name: 'Software Engineering', teams: TEAMS.map(team) },
  { id: 'ces', short: 'CES', name: 'Computer Systems Engineering', teams: TEAMS.map(team) },
  { id: 'ac', short: 'AC', name: 'Applied Computing', teams: TEAMS.map(team) },
];
