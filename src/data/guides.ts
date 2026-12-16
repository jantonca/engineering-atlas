// The 18 guides in study order, from docs/plan.md.
// `href` is set only when a page exists, so menus never link to missing pages.
interface Guide {
  number: string;
  title: string;
  href?: string;
  state: 'done' | 'in-progress' | 'not-written';
  optional?: boolean;
}

export const guides: Guide[] = [
  { number: '01', title: 'Frontend system design', href: '/frontend-system-design/', state: 'done' },
  { number: '02', title: 'AI-assisted engineering', href: '/ai-assisted-engineering/', state: 'done' },
  { number: '03', title: 'Web platform foundations', href: '/web-platform-foundations/', state: 'done' },
  { number: '04', title: 'Rendering and app architecture', href: '/rendering-and-app-architecture/', state: 'done' },
  { number: '05', title: 'State and real-time data', href: '/state-and-real-time-data/', state: 'done' },
  { number: '06', title: 'Web performance', href: '/web-performance/', state: 'done' },
  { number: '07', title: 'Testing and quality', href: '/testing-and-quality/', state: 'done' },
  { number: '08', title: 'Accessibility', href: '/accessibility/', state: 'done' },
  { number: '09', title: 'Web security and privacy', href: '/web-security-and-privacy/', state: 'done' },
  { number: '10', title: 'Technical leadership and strategy', href: '/technical-leadership-and-strategy/', state: 'done' },
  { number: '11', title: 'Design systems', href: '/design-systems/', state: 'done' },
  { number: '12', title: 'Delivery and developer experience', href: '/delivery-and-developer-experience/', state: 'done' },
  { number: '13', title: 'Monitoring and reliability', href: '/monitoring-and-reliability/', state: 'done' },
  { number: '14', title: 'Backend, API and cloud basics', href: '/backend-api-and-cloud-basics/', state: 'done' },
  { number: '15', title: 'How LLMs work', href: '/how-llms-work/', state: 'done' },
  { number: '16', title: 'Building AI features', href: '/building-ai-features/', state: 'done' },
  { number: '17', title: 'Product experiments', href: '/product-experiments/', state: 'done' },
  { number: '18', title: 'Graphics on the web', href: '/graphics-on-the-web/', state: 'done', optional: true },
];

export const stateLabel: Record<Guide['state'], string> = {
  done: 'Published',
  'in-progress': 'Being written',
  'not-written': 'Not written yet',
};

export const nextGuide = (number: string) => {
  const i = guides.findIndex((g) => g.number === number);
  return i >= 0 ? guides[i + 1] : undefined;
};
