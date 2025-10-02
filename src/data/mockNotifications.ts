import { Notification, NotificationType } from '../types/notification.types';

export const mockNotifications: Notification[] = [
  {
    id: 'NOT-001',
    userId: 'SH-001',
    type: NotificationType.AI_EVALUATION_COMPLETE,
    title: 'AI Evaluation Complete',
    message: 'Your DPR "Rural Road Development - Arunachal Pradesh" has been evaluated by AI. Score: 85/100',
    isRead: false,
    createdAt: new Date('2024-01-16T10:30:00'),
    relatedEntityId: 'DPR-2024-001',
    actionUrl: '/stakeholder/submissions/DPR-2024-001'
  },
  {
    id: 'NOT-002',
    userId: 'SH-001',
    type: NotificationType.STATUS_UPDATE,
    title: 'DPR Under Engineer Review',
    message: 'Your DPR "Water Supply Project - Tripura" is now under engineer review.',
    isRead: false,
    createdAt: new Date('2024-01-17T14:15:00'),
    relatedEntityId: 'DPR-2024-004',
    actionUrl: '/stakeholder/submissions/DPR-2024-004'
  },
  {
    id: 'NOT-003',
    userId: 'SH-002',
    type: NotificationType.ENGINEER_REVIEWED,
    title: 'DPR Approved!',
    message: 'Congratulations! Your DPR "Healthcare Center - Mizoram" has been approved by the engineer.',
    isRead: true,
    createdAt: new Date('2024-01-14T16:45:00'),
    relatedEntityId: 'DPR-2024-002',
    actionUrl: '/stakeholder/submissions/DPR-2024-002'
  },
  {
    id: 'NOT-004',
    userId: 'SH-003',
    type: NotificationType.AI_EVALUATION_COMPLETE,
    title: 'AI Evaluation Complete',
    message: 'Your DPR "Skill Development Center - Nagaland" has been accepted by AI. Awaiting engineer review.',
    isRead: true,
    createdAt: new Date('2024-01-11T09:20:00'),
    relatedEntityId: 'DPR-2024-003',
    actionUrl: '/stakeholder/ai-feedback/DPR-2024-003'
  },
  {
    id: 'NOT-005',
    userId: 'SH-004',
    type: NotificationType.AI_EVALUATION_COMPLETE,
    title: 'AI Evaluation - Action Required',
    message: 'Your DPR "Solar Power Installation - Sikkim" was not accepted by AI. You can submit an appeal.',
    isRead: false,
    createdAt: new Date('2024-01-09T11:30:00'),
    relatedEntityId: 'DPR-2024-005',
    actionUrl: '/stakeholder/ai-feedback/DPR-2024-005'
  },
  {
    id: 'NOT-006',
    userId: 'SH-005',
    type: NotificationType.ENGINEER_REVIEWED,
    title: 'DPR Approved',
    message: 'Your DPR "Tourism Infrastructure - Manipur" has been approved. View project details.',
    isRead: true,
    createdAt: new Date('2024-01-08T15:00:00'),
    relatedEntityId: 'DPR-2024-006',
    actionUrl: '/stakeholder/submissions/DPR-2024-006'
  },
  {
    id: 'NOT-007',
    userId: 'SH-006',
    type: NotificationType.ENGINEER_REVIEWED,
    title: 'DPR Rejected',
    message: 'Your DPR "Agricultural Market Yard - Assam" requires revision. View engineer feedback.',
    isRead: false,
    createdAt: new Date('2024-01-06T12:30:00'),
    relatedEntityId: 'DPR-2024-007',
    actionUrl: '/stakeholder/submissions/DPR-2024-007'
  },
  {
    id: 'NOT-008',
    userId: 'SH-006',
    type: NotificationType.APPEAL_DECISION,
    title: 'Appeal Under Review',
    message: 'Your appeal for "Hospital Upgrade - Assam" is being reviewed by the engineer.',
    isRead: true,
    createdAt: new Date('2024-01-05T10:00:00'),
    relatedEntityId: 'DPR-2024-010',
    actionUrl: '/stakeholder/submissions/DPR-2024-010'
  },
  {
    id: 'NOT-009',
    userId: 'ENG-001',
    type: NotificationType.STATUS_UPDATE,
    title: 'New DPR for Review',
    message: 'DPR "Bridge Construction - Meghalaya" has been assigned to you for review.',
    isRead: false,
    createdAt: new Date('2024-01-19T09:00:00'),
    relatedEntityId: 'DPR-2024-008',
    actionUrl: '/engineer/review/DPR-2024-008'
  },
  {
    id: 'NOT-010',
    userId: 'ENG-001',
    type: NotificationType.STATUS_UPDATE,
    title: 'New DPR for Review',
    message: 'DPR "Rural Road Development - Arunachal Pradesh" requires your review.',
    isRead: false,
    createdAt: new Date('2024-01-16T11:00:00'),
    relatedEntityId: 'DPR-2024-001',
    actionUrl: '/engineer/review/DPR-2024-001'
  },
  {
    id: 'NOT-011',
    userId: 'ENG-002',
    type: NotificationType.MEETING_SCHEDULED,
    title: 'Meeting Scheduled',
    message: 'Meeting with Manipur Tourism Board scheduled for Jan 25, 2024 at 10:00 AM.',
    isRead: true,
    createdAt: new Date('2024-01-07T14:00:00'),
    relatedEntityId: 'MEET-001',
    actionUrl: '/engineer/schedule-meeting'
  },
  {
    id: 'NOT-012',
    userId: 'ENG-001',
    type: NotificationType.APPEAL_DECISION,
    title: 'Appeal Requires Decision',
    message: 'Appeal for "Hospital Upgrade - Assam" requires your review and decision.',
    isRead: false,
    createdAt: new Date('2024-01-05T11:00:00'),
    relatedEntityId: 'DPR-2024-010',
    actionUrl: '/engineer/appeals'
  }
];

export const getNotificationsByUserId = (userId: string): Notification[] => {
  return mockNotifications.filter(n => n.userId === userId);
};

export const getUnreadNotifications = (userId: string): Notification[] => {
  return mockNotifications.filter(n => n.userId === userId && !n.isRead);
};

export const getUnreadCount = (userId: string): number => {
  return getUnreadNotifications(userId).length;
};
