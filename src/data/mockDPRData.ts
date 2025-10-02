import { DPRStatus } from '../types/dpr.types';

export interface MockDPR {
  id: string;
  projectName: string;
  state: string;
  district: string;
  projectType: string;
  estimatedBudget: number;
  description: string;
  department: string;
  implementingAgency: string;
  submissionDate: string;
  status: DPRStatus;
  stakeholderName: string;
  stakeholderEmail: string;
  lastUpdated: string;
  aiScore?: number;
  riskLevel?: 'Low' | 'Medium' | 'High';
  engineerComments?: string;
  appealStatus?: 'Pending' | 'Approved' | 'Rejected';
}

export const mockDPRs: MockDPR[] = [
  {
    id: 'DPR-2024-001',
    projectName: 'Rural Road Connectivity - Tawang to Zemithang',
    state: 'Arunachal Pradesh',
    district: 'Tawang',
    projectType: 'Road Construction',
    estimatedBudget: 45000000,
    description: 'Construction of 45 km all-weather road connecting Tawang to Zemithang to improve connectivity and promote tourism in the region. The project includes construction of 3 major bridges and proper drainage systems.',
    department: 'Public Works Department',
    implementingAgency: 'Border Roads Organization',
    submissionDate: '2024-02-15',
    status: DPRStatus.UNDER_ENGINEER_REVIEW,
    stakeholderName: 'Pema Khandu',
    stakeholderEmail: 'pema.khandu@arunachal.gov.in',
    lastUpdated: '2024-02-20',
    aiScore: 85,
    riskLevel: 'Low'
  },
  {
    id: 'DPR-2024-002',
    projectName: 'Community Health Center Upgrade - Silchar',
    state: 'Assam',
    district: 'Cachar',
    projectType: 'Healthcare',
    estimatedBudget: 28000000,
    description: 'Comprehensive upgrade of the Community Health Center in Silchar including construction of new OPD block, installation of modern medical equipment, and establishment of 24x7 emergency services.',
    department: 'Health & Family Welfare',
    implementingAgency: 'Assam Health Infrastructure Development Corporation',
    submissionDate: '2024-02-10',
    status: DPRStatus.APPROVED,
    stakeholderName: 'Dr. Himanta Sarma',
    stakeholderEmail: 'himanta.sarma@assam.gov.in',
    lastUpdated: '2024-02-18',
    aiScore: 92,
    riskLevel: 'Low',
    engineerComments: 'Well-planned project with clear implementation timeline. All technical specifications meet required standards.'
  },
  {
    id: 'DPR-2024-003',
    projectName: 'Skill Development Center - Imphal East',
    state: 'Manipur',
    district: 'Imphal East',
    projectType: 'Skill Development',
    estimatedBudget: 15000000,
    description: 'Establishment of a state-of-the-art skill development center focusing on handloom, handicrafts, IT skills, and hospitality training. The center will train 500 youth annually.',
    department: 'Labour & Employment',
    implementingAgency: 'Manipur Skill Development Society',
    submissionDate: '2024-02-08',
    status: DPRStatus.AI_ACCEPTED,
    stakeholderName: 'N. Biren Singh',
    stakeholderEmail: 'biren.singh@manipur.gov.in',
    lastUpdated: '2024-02-12',
    aiScore: 88,
    riskLevel: 'Low'
  },
  {
    id: 'DPR-2024-004',
    projectName: 'Integrated Water Supply Project - Shillong',
    state: 'Meghalaya',
    district: 'East Khasi Hills',
    projectType: 'Water Supply',
    estimatedBudget: 62000000,
    description: '24x7 water supply system for Shillong city covering 50,000 households. Includes construction of water treatment plant, overhead tanks, and distribution network with smart metering.',
    department: 'Public Health Engineering',
    implementingAgency: 'Meghalaya Urban Development Authority',
    submissionDate: '2024-02-05',
    status: DPRStatus.PENDING_AI_REVIEW,
    stakeholderName: 'Conrad Sangma',
    stakeholderEmail: 'conrad.sangma@meghalaya.gov.in',
    lastUpdated: '2024-02-05'
  },
  {
    id: 'DPR-2024-005',
    projectName: 'Bamboo Processing Unit - Champhai',
    state: 'Mizoram',
    district: 'Champhai',
    projectType: 'Agriculture',
    estimatedBudget: 18000000,
    description: 'Modern bamboo processing and value addition unit with capacity to process 50 tons of bamboo per day. Will create employment for 150 people and promote bamboo-based industries.',
    department: 'Environment, Forest & Climate Change',
    implementingAgency: 'Mizoram Bamboo Development Board',
    submissionDate: '2024-02-12',
    status: DPRStatus.UNDER_ENGINEER_REVIEW,
    stakeholderName: 'Zoramthanga',
    stakeholderEmail: 'zoramthanga@mizoram.gov.in',
    lastUpdated: '2024-02-19',
    aiScore: 79,
    riskLevel: 'Medium'
  },
  {
    id: 'DPR-2024-006',
    projectName: 'Heritage Tourism Circuit Development',
    state: 'Nagaland',
    district: 'Kohima',
    projectType: 'Tourism',
    estimatedBudget: 35000000,
    description: 'Development of heritage tourism circuit connecting War Cemetery, Kohima Village, and local museums. Includes construction of interpretation centers, parking facilities, and tourist amenities.',
    department: 'Tourism',
    implementingAgency: 'Nagaland Tourism Development Corporation',
    submissionDate: '2024-01-28',
    status: DPRStatus.AI_REJECTED,
    stakeholderName: 'Neiphiu Rio',
    stakeholderEmail: 'neiphiu.rio@nagaland.gov.in',
    lastUpdated: '2024-02-03',
    aiScore: 58,
    riskLevel: 'High',
    engineerComments: 'Environmental impact assessment incomplete. Financial projections need revision.'
  },
  {
    id: 'DPR-2024-007',
    projectName: 'Organic Farming Training Institute',
    state: 'Sikkim',
    district: 'East Sikkim',
    projectType: 'Education',
    estimatedBudget: 22000000,
    description: 'Establishment of training institute for organic farming practices with demonstration farms, research facilities, and accommodation for 100 trainees. Will support Sikkim\'s organic mission.',
    department: 'Agriculture & Horticulture',
    implementingAgency: 'Sikkim Organic Mission',
    submissionDate: '2024-02-14',
    status: DPRStatus.APPROVED,
    stakeholderName: 'Prem Singh Tamang',
    stakeholderEmail: 'ps.tamang@sikkim.gov.in',
    lastUpdated: '2024-02-21',
    aiScore: 94,
    riskLevel: 'Low',
    engineerComments: 'Excellent proposal with strong technical foundation and clear sustainability plan.'
  },
  {
    id: 'DPR-2024-008',
    projectName: 'Smart Classroom Initiative - Rural Schools',
    state: 'Tripura',
    district: 'Dhalai',
    projectType: 'Education',
    estimatedBudget: 12000000,
    description: 'Digital transformation of 50 rural schools with smart classrooms, computer labs, and internet connectivity. Includes teacher training and digital content development.',
    department: 'Education',
    implementingAgency: 'Tripura State Education Mission',
    submissionDate: '2024-02-16',
    status: DPRStatus.PENDING_AI_REVIEW,
    stakeholderName: 'Manik Saha',
    stakeholderEmail: 'manik.saha@tripura.gov.in',
    lastUpdated: '2024-02-16'
  },
  {
    id: 'DPR-2024-009',
    projectName: 'Industrial Training Institute - Itanagar',
    state: 'Arunachal Pradesh',
    district: 'Papum Pare',
    projectType: 'Skill Development',
    estimatedBudget: 38000000,
    description: 'Modern ITI with courses in electrical, mechanical, electronics, and computer applications. Capacity for 400 students with hostel facilities and placement support.',
    department: 'Skill Development & Entrepreneurship',
    implementingAgency: 'Directorate of Skill Development',
    submissionDate: '2024-01-25',
    status: DPRStatus.UNDER_APPEAL,
    stakeholderName: 'Bamang Felix',
    stakeholderEmail: 'bamang.felix@arunachal.gov.in',
    lastUpdated: '2024-02-10',
    aiScore: 68,
    riskLevel: 'Medium',
    appealStatus: 'Pending'
  },
  {
    id: 'DPR-2024-010',
    projectName: 'Rural Electrification - Phase III',
    state: 'Assam',
    district: 'Majuli',
    projectType: 'Infrastructure Development',
    estimatedBudget: 55000000,
    description: 'Electrification of 120 remote villages in Majuli island district using solar and grid connectivity. Includes distribution network and household connections.',
    department: 'Power',
    implementingAgency: 'Assam Power Distribution Company Ltd',
    submissionDate: '2024-02-18',
    status: DPRStatus.AI_ACCEPTED,
    stakeholderName: 'Bimal Bora',
    stakeholderEmail: 'bimal.bora@assam.gov.in',
    lastUpdated: '2024-02-22',
    aiScore: 86,
    riskLevel: 'Low'
  },
  {
    id: 'DPR-2024-011',
    projectName: 'Handloom Cluster Development',
    state: 'Manipur',
    district: 'Bishnupur',
    projectType: 'Rural Development',
    estimatedBudget: 9500000,
    description: 'Development of handloom cluster supporting 200 weavers with common facility center, design studio, marketing support, and e-commerce platform.',
    department: 'Commerce & Industries',
    implementingAgency: 'Manipur Handloom & Handicrafts Corporation',
    submissionDate: '2024-02-01',
    status: DPRStatus.APPROVED,
    stakeholderName: 'Th. Basanta Kumar',
    stakeholderEmail: 'basanta.kumar@manipur.gov.in',
    lastUpdated: '2024-02-15',
    aiScore: 91,
    riskLevel: 'Low',
    engineerComments: 'Strong market linkage plan and sustainable business model.'
  },
  {
    id: 'DPR-2024-012',
    projectName: 'Urban Waste Management System',
    state: 'Meghalaya',
    district: 'Ri Bhoi',
    projectType: 'Infrastructure Development',
    estimatedBudget: 42000000,
    description: 'Integrated solid waste management system with waste segregation, composting facility, recycling unit, and scientific landfill for 5 towns in Ri Bhoi district.',
    department: 'Urban Affairs',
    implementingAgency: 'Meghalaya Basin Development Authority',
    submissionDate: '2024-02-20',
    status: DPRStatus.PENDING_AI_REVIEW,
    stakeholderName: 'Lahkmen Rymbui',
    stakeholderEmail: 'lahkmen.rymbui@meghalaya.gov.in',
    lastUpdated: '2024-02-20'
  }
];

// Helper function to get DPRs by status
export const getDPRsByStatus = (status: DPRStatus): MockDPR[] => {
  return mockDPRs.filter(dpr => dpr.status === status);
};

// Helper function to get DPRs by state
export const getDPRsByState = (state: string): MockDPR[] => {
  return mockDPRs.filter(dpr => dpr.state === state);
};

// Helper function to get DPR by ID
export const getDPRById = (id: string): MockDPR | undefined => {
  return mockDPRs.find(dpr => dpr.id === id);
};

// Helper function to get recent DPRs
export const getRecentDPRs = (limit: number = 5): MockDPR[] => {
  return mockDPRs
    .sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime())
    .slice(0, limit);
};

// Statistics
export const getDPRStatistics = () => {
  return {
    total: mockDPRs.length,
    pending: mockDPRs.filter(dpr =>
      dpr.status === DPRStatus.PENDING_AI_REVIEW ||
      dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW
    ).length,
    approved: mockDPRs.filter(dpr => dpr.status === DPRStatus.APPROVED).length,
    rejected: mockDPRs.filter(dpr =>
      dpr.status === DPRStatus.AI_REJECTED ||
      dpr.status === DPRStatus.ENGINEER_REJECTED
    ).length,
    totalBudget: mockDPRs.reduce((sum, dpr) => sum + dpr.estimatedBudget, 0),
    averageAIScore: Math.round(
      mockDPRs
        .filter(dpr => dpr.aiScore)
        .reduce((sum, dpr) => sum + (dpr.aiScore || 0), 0) /
      mockDPRs.filter(dpr => dpr.aiScore).length
    )
  };
};
