export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const ENABLE_MOCK_API = import.meta.env.VITE_ENABLE_MOCK_API === 'true';

export const DPR_CATEGORIES = [
  'Infrastructure Development',
  'Education & Skill Development',
  'Healthcare',
  'Agriculture & Allied Activities',
  'Tourism',
  'Power & Energy',
  'Road & Transport',
  'Water Supply & Sanitation',
  'Livelihood Generation',
  'Other'
];

export const NE_STATES = [
  'Arunachal Pradesh',
  'Assam',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Sikkim',
  'Tripura'
];

export const STATUS_COLORS: Record<string, string> = {
  pending_ai_review: 'bg-warning text-white',
  ai_accepted: 'bg-info text-white',
  ai_rejected: 'bg-error text-white',
  under_engineer_review: 'bg-info text-white',
  approved: 'bg-success text-white',
  rejected: 'bg-error text-white',
  appeal_submitted: 'bg-appeal text-white',
  resubmitted: 'bg-warning text-white'
};

export const STATUS_LABELS: Record<string, string> = {
  pending_ai_review: 'Pending AI Review',
  ai_accepted: 'AI Accepted',
  ai_rejected: 'AI Rejected',
  under_engineer_review: 'Under Engineer Review',
  approved: 'Approved',
  rejected: 'Rejected',
  appeal_submitted: 'Appeal Submitted',
  resubmitted: 'Resubmitted'
};

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword'
];

export const DATE_FORMAT = 'dd MMM yyyy';
export const DATE_TIME_FORMAT = 'dd MMM yyyy, hh:mm a';
