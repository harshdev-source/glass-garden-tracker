import { createFileRoute } from '@tanstack/react-router';
import { ApplicationForm } from '@/features/applications/application-form';
import { pageMeta } from '@/features/applications/components';
export const Route = createFileRoute('/applications/new')({ component: () => <ApplicationForm />, head: () => pageMeta('Add application', 'Plant your next opportunity. Add job details and a resume to your Sprout tracker.') });
