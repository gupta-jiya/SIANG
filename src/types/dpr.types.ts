export enum DPRStatus {
  PENDING_AI_REVIEW = 'pending_ai_review',
  AI_ACCEPTED = 'ai_accepted',
  AI_REJECTED = 'ai_rejected',
  UNDER_ENGINEER_REVIEW = 'under_engineer_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  APPEAL_SUBMITTED = 'appeal_submitted',
  RESUBMITTED = 'resubmitted'
}

export interface DPR {
  id: string;
  projectName: string;
  stakeholderId: string;
  stakeholderName: string;
  category: string;
  location: string;
  budget: number;
  description: string;
  timeline: string;
  documentUrl: string;
  status: DPRStatus;
  submissionDate: Date;
  aiScore?: number;
  aiFeedback?: AIFeedback;
  engineerFeedback?: EngineerFeedback;
  appealData?: Appeal;
  approvalDate?: Date;
  rejectionDate?: Date;
}

export interface AIFeedback {
  riskScore: number;
  feasibilityScore: number;
  complianceCheck: boolean;
  budgetAnalysis: string;
  recommendations: string[];
  decision: 'accepted' | 'rejected';
  generatedAt: Date;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface EngineerFeedback {
  engineerId: string;
  engineerName: string;
  decision: 'approved' | 'rejected';
  comments: string;
  reviewDate: Date;
  checklist?: ChecklistItem[];
}

export interface Appeal {
  appealId: string;
  stakeholderViews: string;
  supportingDocuments?: string[];
  submittedAt: Date;
  engineerDecision?: 'accepted' | 'rejected';
  engineerComments?: string;
  meetingScheduled?: Meeting;
}

export interface Meeting {
  id: string;
  dprId: string;
  stakeholderId: string;
  engineerId: string;
  scheduledDate: Date;
  duration: number;
  mode: 'virtual' | 'in-person';
  meetingLink?: string;
  agenda: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  outcome?: string;
  notes?: string;
}

export interface DPRUploadData {
  projectName: string;
  category: string;
  location: string;
  budget: number;
  description: string;
  timeline: string;
  document: File;
}

export interface AppealSubmission {
  dprId: string;
  stakeholderViews: string;
  supportingDocuments?: File[];
}

export interface ReviewSubmission {
  dprId: string;
  decision: 'approved' | 'rejected';
  comments: string;
  checklist?: ChecklistItem[];
}
