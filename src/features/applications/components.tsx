import { Link } from '@tanstack/react-router';
import { ArrowUpRight, MapPin, BriefcaseBusiness, ArrowRight, Sprout, CircleCheck, Clock3 } from 'lucide-react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { dateLabel, type Application, type Status } from './sample-data';
export function StatusBadge({ status }: { status: Status }) { return <span className={`status-badge status-${status.toLowerCase()}`}><span />{status}</span>; }
export function CompanyMark({ company }: { company: string }) { return <div className={`company-mark company-${company.toLowerCase()}`} aria-hidden="true">{company === 'Notion' ? 'N' : company === 'Spotify' ? <span className="spotify-lines">≋</span> : company === 'Linear' ? <span className="linear-mark">◒</span> : company.charAt(0)}</div>; }
export function ApplicationCard({ app }: { app: Application }) {
  return <Link to="/applications/$id" params={{ id: app.id }} className="glass application-card">
    <div className="card-top"><CompanyMark company={app.company} /><StatusBadge status={app.status} /></div>
    <p className="company-name">{app.company}</p><h3>{app.title}</h3>
    <p className="card-meta"><MapPin size={14} />{app.location || 'Location not added'}</p>
    <p className="card-meta"><BriefcaseBusiness size={14} />{app.type || 'Job type not added'}{app.salary && <span className="salary">{app.salary}</span>}</p>
    <div className="card-bottom"><span>Applied {dateLabel(app.applied).replace(', 2026', '')}</span><ArrowUpRight size={17} /></div>
  </Link>;
}
export function PageHeading({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: React.ReactNode }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-description">{description}</p></div>{children}</div>;
}
export function EmptyState({ filtered = false }: { filtered?: boolean }) { return <div className="glass empty-state"><Sprout size={38} /><h3>{filtered ? 'No matches just yet' : 'Your next chapter starts here'}</h3><p>{filtered ? 'Try a different search or status to find your applications.' : 'Add your first application and give your next opportunity room to grow.'}</p>{!filtered && <Link className="primary-button" to="/applications/new">Add application <ArrowRight size={16} /></Link>}</div>; }
export function Choice({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return <Select value={value || '__blank'} onValueChange={v => onChange(v === '__blank' ? '' : v)}><SelectTrigger aria-label={label} className="choice-trigger"><SelectValue placeholder={label} /></SelectTrigger><SelectContent><SelectItem value="__blank">Not specified</SelectItem>{options.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent></Select>;
}
export function Timeline({ app }: { app: Application }) { return <ol className="timeline">{app.timeline.map((item, index) => <li key={`${item.status}-${index}`}><span className="timeline-icon"><CircleCheck size={18} /></span><div><strong>{item.status === 'Applied' ? 'Application sent' : item.status === 'Interview' ? 'Interview stage' : item.status === 'Offer' ? 'Offer received' : 'Application closed'}</strong><p>{dateLabel(item.date)}</p></div><StatusBadge status={item.status} /></li>)}{app.timeline.length === 0 && <li><Clock3 size={18} /><p>No status updates yet.</p></li>}</ol>; }
export function pageMeta(title: string, description: string) { return { meta: [{ title: `${title} · Sprout` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} · Sprout` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
