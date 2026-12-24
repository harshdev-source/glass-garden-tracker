export const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'] as const;
export type Status = typeof statuses[number];
export interface Application {
  id: string; company: string; jobId: string; title: string; location: string;
  type: string; salary: string; description: string; link: string; deadline: string;
  applied: string; status: Status; notes: string;
  resume: File | null; timeline: { status: Status; date: string }[];
}
export const blankApplication: Omit<Application, 'id'> = {
  company: '', jobId: '', title: '', location: '', type: '', salary: '', description: '',
  link: '', deadline: '', applied: '', status: 'Applied', notes: '', resume: null, timeline: [],
};
const job = (id: string, company: string, title: string, location: string, status: Status, applied: string, salary: string, deadline = ''): Application => ({
  ...blankApplication, id, company, title, location, status, applied, salary, deadline,
  type: 'Full-time', jobId: `JOB-${id.padStart(3, '0')}`, link: `https://example.com/jobs/${id}`,
  description: 'Help a thoughtful team create products that make everyday life a little better. Collaborate across design and engineering, bring fresh ideas to the table, and turn complex problems into simple, delightful experiences.',
  notes: '', timeline: status === 'Applied' ? [{ status, date: applied }] : [{ status: 'Applied', date: applied }, { status, date: '2026-12-23' }],
});
export const sampleApplications: Application[] = [
  job('1', 'Notion', 'Product Designer', 'San Francisco, CA · Remote', 'Interview', '2026-12-21', '$140,000 – $180,000', '2026-12-28'),
  job('2', 'Spotify', 'Senior UX Designer', 'New York, NY · Hybrid', 'Applied', '2026-12-20', '$135,000 – $165,000', '2026-12-30'),
  job('3', 'Linear', 'Brand Designer', 'Remote', 'Offer', '2026-12-18', '$120,000 – $155,000'),
  job('4', 'Figma', 'Product Designer', 'San Francisco, CA', 'Applied', '2026-12-17', '$150,000 – $190,000', '2027-01-05'),
  job('5', 'Airbnb', 'Experience Designer', 'Remote', 'Interview', '2026-12-15', '$130,000 – $170,000'),
  job('6', 'Headspace', 'Visual Designer', 'Los Angeles, CA · Hybrid', 'Applied', '2026-12-14', ''),
  job('7', 'Pinterest', 'UX Designer', 'Remote', 'Applied', '2026-12-12', '$125,000 – $160,000'),
  job('8', 'Dropbox', 'Product Designer', 'Remote', 'Rejected', '2026-12-10', '$135,000 – $175,000'),
];
export function simulateAutofill(link: string): Omit<Application, 'id'> {
  const url = new URL(link);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Enter a complete job link beginning with https://.');
  return { ...blankApplication, company: 'Notion', title: 'Product Designer', location: 'San Francisco, CA · Remote', type: 'Full-time', salary: '$140,000 – $180,000', description: sampleApplications[0]?.description ?? '', link };
}
export function filterApplications(items: Application[], query: string, status: string) {
  const q = query.trim().toLowerCase();
  return items.filter(item => (status === 'All' || item.status === status) && `${item.company} ${item.title} ${item.location} ${item.jobId}`.toLowerCase().includes(q));
}
export function validateResume(file: Pick<File, 'name'>): boolean { return /\.(pdf|docx)$/i.test(file.name); }
export function dateLabel(date: string) { return date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not added'; }
