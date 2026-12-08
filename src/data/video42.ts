// Appendix A — Fixed Illustrative Fixture & Domain Data for Video #42
// Not live API calls or official Google/Slack endpoints.

export const V42_FIXTURE = {
  requestLines: [
    'Find the Acme invoice in my demo folder,',
    'check for a 30-min opening on Friday afternoon,',
    'and prepare a Slack reminder for review.',
  ],
  folderName: 'demo-invoices',
  fileName: 'Acme_4092.pdf',
  fileId: 'demo-4092',
  invoiceNumber: '#4092',
  invoiceAmount: '$2,400',
  fridayDate: 'Fri 2026-12-04',
  timezone: 'Europe/London',
  busySlots: ['13:00 – 14:00  Client Sync', '14:30 – 16:00  Product Review'],
  freeSlot: 'Fri 14:00 – 14:30  •  Europe/London',
  draftChannel: '#billing',
  draftId: 'draft-demo-01',
  draftText:
    'Please review Acme invoice #4092 for $2,400. I have a 30-minute opening Friday at 2 PM London time to discuss it.',
  finalSummary:
    'I found the Acme invoice for $2,400, identified a Friday 2:00 PM opening, and prepared your reminder draft for review.',
  toolMenu: [
    { name: 'Find files', inputs: 'Folder + search terms', lane: 'drive' },
    { name: 'Read file', inputs: 'File ID', lane: 'drive' },
    { name: 'Check calendar', inputs: 'Date window + timezone', lane: 'calendar' },
    { name: 'Prepare draft', inputs: 'Channel hint + message text', lane: 'draft' },
  ],
} as const;
