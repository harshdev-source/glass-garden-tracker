import { describe, it, expect } from 'vitest';
import { simulateAutofill, filterApplications, sampleApplications, validateResume } from './sample-data';
describe('Sample application rules', () => {
  it('leaves unknown autofill fields blank and retains the entered link', () => { const app = simulateAutofill('https://example.com/careers/123'); expect(app.link).toBe('https://example.com/careers/123'); expect(app.jobId).toBe(''); expect(app.deadline).toBe(''); expect(app.applied).toBe(''); expect(app.notes).toBe(''); expect(app.resume).toBeNull(); });
  it('rejects an invalid job link', () => { expect(() => simulateAutofill('not a link')).toThrow(); expect(() => simulateAutofill('javascript:alert(1)')).toThrow(); });
  it('combines case-insensitive search with the selected status', () => { expect(filterApplications(sampleApplications, ' NOTION ', 'Interview').map(a => a.company)).toEqual(['Notion']); expect(filterApplications(sampleApplications, 'Notion', 'Offer')).toHaveLength(0); });
  it('accepts only PDF or DOCX resume filenames', () => { expect(validateResume({ name: 'Resume.PDF' })).toBe(true); expect(validateResume({ name: 'Resume.docx' })).toBe(true); expect(validateResume({ name: 'Resume.doc' })).toBe(false); expect(validateResume({ name: 'Resume.pdf.exe' })).toBe(false); });
});
