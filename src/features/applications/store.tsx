import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { sampleApplications, type Application } from './sample-data';
const Context = createContext<{
  applications: Application[]; save: (app: Application) => void; draft: Omit<Application, 'id'> | null;
  setDraft: (app: Omit<Application, 'id'> | null) => void; ready: boolean;
} | null>(null);
export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState(sampleApplications);
  const [draft, setDraft] = useState<Omit<Application, 'id'> | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  function save(app: Application) { setApplications(items => items.some(item => item.id === app.id) ? items.map(item => item.id === app.id ? app : item) : [app, ...items]); setDraft(null); }
  return <Context.Provider value={{ applications, save, draft, setDraft, ready }}>{children}</Context.Provider>;
}
export function useApplications() { const context = useContext(Context); if (!context) throw new Error('Application provider missing'); return context; }
