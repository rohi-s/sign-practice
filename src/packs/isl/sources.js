// Where every ISL reference comes from. See CLAUDE.md "Content rules".

export const ISLRTC_CREDIT =
  'Indian Sign Language Research and Training Centre (ISLRTC), Department of Empowerment of Persons with Disabilities (DEPwD), Ministry of Social Justice and Empowerment, Government of India';

export const sources = {
  islrtc: {
    name: 'ISLRTC (Indian Sign Language Research and Training Centre)',
    url: 'https://islrtc.nic.in/',
    channel: 'https://www.youtube.com/channel/UC3AcGIlqVI4nJWCwHgHFXtg',
    terms: 'https://islrtc.nic.in/faq/',
    // ISLRTC FAQ (Q23): the ISL Dictionary may be used for teaching and research with
    // acknowledgement to ISLRTC, DEPwD and MSJE, and must not be resold or used for profit.
    // We never copy the videos: they play through YouTube's own embedded player, with credit.
    license: 'Teaching use with acknowledgement, not for resale (ISLRTC FAQ Q23). Played via YouTube embed, never copied.',
    embedAllowed: true,
    credit: ISLRTC_CREDIT,
  },
  nios: {
    name: 'NIOS Indian Sign Language course (230)',
    url: 'https://nios.ac.in/online-course-material/secondary-courses/indian-sign-language-(230).aspx',
    license: 'Linked only (NIOS terms ask for prominent acknowledgement on reproduction; we link instead).',
    embedAllowed: false,
    credit: 'National Institute of Open Schooling (NIOS), Indian Sign Language course 230',
  },
};
