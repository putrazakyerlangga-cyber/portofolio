export type WhatIDoTab = {
  id: string;
  label: string;
  heading: string;
  text: string;
  items?: { title: string; desc: string }[];
};

export const whatIDoTabs: WhatIDoTab[] = [
  {
    id: 'ui-design',
    label: 'UI Design',
    heading: 'I am a product designer who helps startups turn rough ideas into products people enjoy using.',
    text: 'I work from research to final interface, with a focus on clear structure, calm visuals and fast delivery. Every project starts with a conversation and ends with something you can ship.'
  },
  {
    id: 'ux-research',
    label: 'UX Research',
    heading: 'I dig into how people think, so every design decision is backed by real insight.',
    text: 'From interviews and usability tests to surveys and analytics, I uncover what users actually need.',
    items: [
      { title: 'User Interviews', desc: 'One-on-one conversations to understand goals and pain points.' },
      { title: 'Usability Testing', desc: 'Watching real people use your product to spot friction early.' },
      { title: 'Surveys & Analytics', desc: 'Quantitative data that confirms what interviews suggest.' },
      { title: 'Personas & Journey Maps', desc: 'Shared artifacts that keep the team aligned on the user.' }
    ]
  },
  { id: 'design-system', label: 'Design System', heading: 'Design System', text: 'Isi nanti.' },
  { id: 'prototyping', label: 'Prototyping', heading: 'Prototyping', text: 'Isi nanti.' },
  { id: 'branding', label: 'Branding', heading: 'Branding', text: 'Isi nanti.' },
  { id: 'webflow', label: 'Webflow', heading: 'Webflow', text: 'Isi nanti.' }
];