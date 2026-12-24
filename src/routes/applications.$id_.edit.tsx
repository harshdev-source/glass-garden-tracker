import { createFileRoute, Link } from '@tanstack/react-router';
import { ApplicationForm } from '@/features/applications/application-form';
import { useApplications } from '@/features/applications/store';
import { pageMeta } from '@/features/applications/components';
export const Route = createFileRoute('/applications/$id_/edit')({ component: EditApplication, head: () => pageMeta('Edit application', 'Tend to your opportunity. Update job details, notes, status and your attached resume.') });
function EditApplication() { const { id } = Route.useParams(); const { applications } = useApplications(); const app = applications.find(item => item.id === id); return app ? <ApplicationForm existing={app} /> : <div className="glass empty-state"><h1>Application not found</h1><p>Your sample workspace may have reset.</p><Link to="/applications" className="primary-button">Back to applications</Link></div>; }
