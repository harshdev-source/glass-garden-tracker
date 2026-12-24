import { Link, useRouterState } from '@tanstack/react-router';
import { Sprout, LayoutGrid, BriefcaseBusiness, Plus, ArrowUpRight, Leaf } from 'lucide-react';
import type { ReactNode } from 'react';
import { useApplications } from './store';
export function AppLayout({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: state => state.location.pathname });
  const { ready, setDraft } = useApplications();
  return <div className="app-shell" data-ready={ready ? 'true' : 'false'}>
    <aside className="sidebar"><Link to="/" className="brand"><Sprout strokeWidth={1.7} size={32} />sprout<span className="brand-dot">.</span></Link>
    <div className="sidebar-label">YOUR NEXT CHAPTER</div><nav aria-label="Main navigation"><Link to="/" className={path === '/' ? 'nav-link active' : 'nav-link'}><LayoutGrid size={19} />Home</Link><Link to="/applications" className={path.startsWith('/applications') && path !== '/applications/new' ? 'nav-link active' : 'nav-link'}><BriefcaseBusiness size={19} />Applications</Link><Link to="/applications/new" onClick={() => setDraft(null)} className={path === '/applications/new' ? 'nav-link active' : 'nav-link'}><Plus size={20} />Add application</Link></nav>
    <div className="sidebar-bottom"><div className="sidebar-note"><Leaf size={22} /><p>Good things take growth.</p><span>One opportunity at a time.</span></div><div className="demo-label"><span />Sample workspace<ArrowUpRight size={13} /></div></div></aside>
    <div className="main-column"><header className="topbar"><span>Your career, thoughtfully cultivated.</span><div className="topbar-right"><span className="demo-pill">DEMO MODE</span><span className="avatar" aria-label="Sample profile">JD</span></div></header><main id="main-content">{children}</main><footer><span>A little more organised. A little more optimistic.</span><span>Made for your next chapter <Sprout size={14} /></span></footer></div>
  </div>;
}
