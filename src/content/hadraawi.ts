import type { Poet } from './types';

/**
 * Facts from the Wikipedia article "Mohamed Ibrahim Warsame",
 * rewritten in simple words for children aged 8–12.
 */
export const hadraawi: Poet = {
  id: 'hadraawi',
  name: 'Hadraawi',
  fullName: 'Maxamed Ibraahim Warsame',
  born: '1943',
  died: '18 August 2022',
  knownAs: 'The Somali Shakespeare',
  intro:
    'A Somali poet, thinker and songwriter. His poems are read all over the world in many languages, and some people call him the Somali Shakespeare.',
  timeline: [
    { year: 1943, text: 'Born in Balli-Alanle, near Qorilugud in the Togdheer region. Some sources say he was born in Burao.' },
    { year: 1953, text: 'At nine years old he moves to Aden, in Yemen, to live with his uncle. At school there he gets the nickname Hadraawi.' },
    { year: 1963, text: 'Becomes a primary school teacher.' },
    { year: 1967, text: 'Moves to Mogadishu and works for Radio Mogadishu. Later he studies and teaches at Lafoole University.' },
    { year: 1968, text: 'His first play, Hadimo, is performed at the National Theatre. He acts in it himself.' },
    { year: 1973, text: 'Writes the poem Siinley and the play Tawaawac. The government of the time did not like his words and put him in prison until 1978.' },
    { year: 1978, text: 'Becomes director of the arts at the Academy of Science, Arts and Literature.' },
    { year: 1982, text: 'Joins the Somali National Movement, and keeps writing about the lives of Somali people.' },
    { year: 1993, text: 'Moves to the United Kingdom for five years and travels to poetry festivals in Europe and North America.' },
    { year: 2001, text: 'Comes home and settles in Hargeisa.' },
    { year: 2003, text: 'Travels across Somalia to speak for peace and against violence.' },
    { year: 2012, text: 'Wins the Prince Claus Award for bringing peace through poetry.' },
    { year: 2022, text: 'Dies in Hargeisa on 18 August, aged 79.' },
  ],
  works: [
    "Hooya la'anta",
    'Beled Wayn',
    'Hablaha geeska',
    'Gudgude',
    'Siinley',
    'Sirta nolosha',
    'Tawaawac',
    'Aqoon iyo afgarad',
    'Deeley',
    'Hawaale warran',
    'Bulshooy',
  ],
  songs: [
    { title: 'Baladweyn', note: 'Sung by Hasan Adan Samatar in 1974' },
    { title: 'Jacayl Dhiig ma Lagu Qoraa?', note: 'Sung by Magool. In English: "Is Love Written in Blood?"' },
  ],
  family: 'His younger brother, Hurre Walanwal, was also a poet and songwriter.',
  award: 'Prince Claus Award, 2012',
  source: 'Source: Wikipedia, "Mohamed Ibrahim Warsame" (CC BY-SA 4.0)',
};
