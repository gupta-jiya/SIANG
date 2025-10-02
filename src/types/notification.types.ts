export enum NotificationType {
  AI_EVALUATION_COMPLETE = 'ai_evaluation_complete',
  ENGINEER_REVIEWED = 'engineer_reviewed',
  APPEAL_DECISION = 'appeal_decision',
  MEETING_SCHEDULED = 'meeting_scheduled',
  DOCUMENT_REQUESTED = 'document_requested',
  STATUS_UPDATE = 'status_update'
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  relatedEntityId?: string;
  actionUrl?: string;
}
