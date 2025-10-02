import { DPR, DPRStatus } from '../types/dpr.types';

export const mockDPRs: DPR[] = [
  {
    id: 'DPR-2024-001',
    projectName: 'Rural Road Development - Arunachal Pradesh',
    stakeholderId: 'SH-001',
    stakeholderName: 'Arunachal Pradesh PWD',
    category: 'Road & Transport',
    location: 'Tawang District, Arunachal Pradesh',
    budget: 5000000,
    description: 'Construction of 25 km rural road connecting remote villages to district headquarters. Project includes bridge construction and drainage systems.',
    timeline: '18 months',
    documentUrl: '/documents/dpr-001.pdf',
    status: DPRStatus.UNDER_ENGINEER_REVIEW,
    submissionDate: new Date('2024-01-15'),
    aiScore: 85,
    aiFeedback: {
      riskScore: 15,
      feasibilityScore: 85,
      complianceCheck: true,
      budgetAnalysis: 'Budget allocation is reasonable for the proposed scope. Contingency fund of 10% is adequate.',
      recommendations: [
        'Environmental clearance documents need to be updated',
        'Include detailed soil testing reports for bridge foundations',
        'Add monsoon contingency planning'
      ],
      decision: 'accepted',
      generatedAt: new Date('2024-01-16')
    }
  },
  {
    id: 'DPR-2024-002',
    projectName: 'Healthcare Center - Mizoram',
    stakeholderId: 'SH-002',
    stakeholderName: 'Mizoram Health Department',
    category: 'Healthcare',
    location: 'Aizawl, Mizoram',
    budget: 3500000,
    description: 'Establishment of 50-bed healthcare center with modern facilities including OPD, emergency ward, and diagnostic center.',
    timeline: '12 months',
    documentUrl: '/documents/dpr-002.pdf',
    status: DPRStatus.APPROVED,
    submissionDate: new Date('2024-01-12'),
    aiScore: 92,
    aiFeedback: {
      riskScore: 8,
      feasibilityScore: 92,
      complianceCheck: true,
      budgetAnalysis: 'Well-structured budget with clear allocation for equipment and infrastructure.',
      recommendations: [
        'Excellent project planning',
        'All compliance documents are in order'
      ],
      decision: 'accepted',
      generatedAt: new Date('2024-01-13')
    },
    engineerFeedback: {
      engineerId: 'ENG-001',
      engineerName: 'Dr. Rajesh Kumar',
      decision: 'approved',
      comments: 'Project is well-planned with clear milestones. Budget allocation is appropriate. Medical equipment specifications meet required standards. Approved for implementation.',
      reviewDate: new Date('2024-01-14'),
      checklist: [
        { id: '1', label: 'Site feasibility verified', checked: true },
        { id: '2', label: 'Budget breakdown reviewed', checked: true },
        { id: '3', label: 'Compliance documents checked', checked: true },
        { id: '4', label: 'Timeline is realistic', checked: true }
      ]
    },
    approvalDate: new Date('2024-01-14')
  },
  {
    id: 'DPR-2024-003',
    projectName: 'Skill Development Center - Nagaland',
    stakeholderId: 'SH-003',
    stakeholderName: 'Nagaland Skill Mission',
    category: 'Education & Skill Development',
    location: 'Kohima, Nagaland',
    budget: 2000000,
    description: 'Multi-purpose skill development center offering training in IT, handicrafts, hospitality, and entrepreneurship. Capacity for 200 trainees.',
    timeline: '10 months',
    documentUrl: '/documents/dpr-003.pdf',
    status: DPRStatus.AI_ACCEPTED,
    submissionDate: new Date('2024-01-10'),
    aiScore: 88,
    aiFeedback: {
      riskScore: 12,
      feasibilityScore: 88,
      complianceCheck: true,
      budgetAnalysis: 'Budget is adequate for proposed training programs and infrastructure.',
      recommendations: [
        'Consider adding digital library resources',
        'Partnership with industries for placements recommended'
      ],
      decision: 'accepted',
      generatedAt: new Date('2024-01-11')
    }
  },
  {
    id: 'DPR-2024-004',
    projectName: 'Water Supply Project - Tripura',
    stakeholderId: 'SH-001',
    stakeholderName: 'Tripura Water Board',
    category: 'Water Supply & Sanitation',
    location: 'Agartala, Tripura',
    budget: 4500000,
    description: 'Installation of water treatment plant and distribution network covering 15,000 households. Includes overhead tanks and pipeline infrastructure.',
    timeline: '15 months',
    documentUrl: '/documents/dpr-004.pdf',
    status: DPRStatus.PENDING_AI_REVIEW,
    submissionDate: new Date('2024-01-18'),
    aiScore: undefined
  },
  {
    id: 'DPR-2024-005',
    projectName: 'Solar Power Installation - Sikkim',
    stakeholderId: 'SH-004',
    stakeholderName: 'Sikkim Energy Department',
    category: 'Power & Energy',
    location: 'Gangtok, Sikkim',
    budget: 6500000,
    description: '5 MW solar power plant installation with battery storage system. Will provide electricity to 2000 households in remote areas.',
    timeline: '14 months',
    documentUrl: '/documents/dpr-005.pdf',
    status: DPRStatus.AI_REJECTED,
    submissionDate: new Date('2024-01-08'),
    aiScore: 45,
    aiFeedback: {
      riskScore: 55,
      feasibilityScore: 45,
      complianceCheck: false,
      budgetAnalysis: 'Budget appears underestimated for battery storage systems. Land acquisition costs not included.',
      recommendations: [
        'Revise budget to include land acquisition',
        'Add detailed technical specifications for solar panels',
        'Environmental impact assessment is incomplete',
        'Battery storage capacity needs recalculation'
      ],
      decision: 'rejected',
      generatedAt: new Date('2024-01-09')
    }
  },
  {
    id: 'DPR-2024-006',
    projectName: 'Tourism Infrastructure - Manipur',
    stakeholderId: 'SH-005',
    stakeholderName: 'Manipur Tourism Board',
    category: 'Tourism',
    location: 'Loktak Lake, Manipur',
    budget: 3000000,
    description: 'Development of eco-tourism facilities including visitor center, boating infrastructure, and homestay facilities around Loktak Lake.',
    timeline: '12 months',
    documentUrl: '/documents/dpr-006.pdf',
    status: DPRStatus.APPROVED,
    submissionDate: new Date('2024-01-05'),
    aiScore: 90,
    aiFeedback: {
      riskScore: 10,
      feasibilityScore: 90,
      complianceCheck: true,
      budgetAnalysis: 'Comprehensive budget covering infrastructure, marketing, and maintenance.',
      recommendations: [
        'Excellent sustainability plan',
        'Strong community involvement strategy'
      ],
      decision: 'accepted',
      generatedAt: new Date('2024-01-06')
    },
    engineerFeedback: {
      engineerId: 'ENG-002',
      engineerName: 'Priya Sharma',
      decision: 'approved',
      comments: 'Excellent eco-tourism project with strong environmental safeguards. Community participation model is commendable. Approved.',
      reviewDate: new Date('2024-01-08'),
      checklist: [
        { id: '1', label: 'Environmental clearance obtained', checked: true },
        { id: '2', label: 'Community consultation completed', checked: true },
        { id: '3', label: 'Budget is comprehensive', checked: true },
        { id: '4', label: 'Sustainability plan included', checked: true }
      ]
    },
    approvalDate: new Date('2024-01-08')
  },
  {
    id: 'DPR-2024-007',
    projectName: 'Agricultural Market Yard - Assam',
    stakeholderId: 'SH-006',
    stakeholderName: 'Assam Agricultural Board',
    category: 'Agriculture & Allied Activities',
    location: 'Jorhat, Assam',
    budget: 2500000,
    description: 'Modern agricultural market yard with cold storage, grading facilities, and direct farmer-to-buyer platform. Will benefit 5000 farmers.',
    timeline: '10 months',
    documentUrl: '/documents/dpr-007.pdf',
    status: DPRStatus.REJECTED,
    submissionDate: new Date('2024-01-03'),
    aiScore: 78,
    aiFeedback: {
      riskScore: 22,
      feasibilityScore: 78,
      complianceCheck: true,
      budgetAnalysis: 'Budget needs revision for cold storage maintenance costs.',
      recommendations: [
        'Include 3-year operational cost analysis',
        'Add farmer training program costs'
      ],
      decision: 'accepted',
      generatedAt: new Date('2024-01-04')
    },
    engineerFeedback: {
      engineerId: 'ENG-001',
      engineerName: 'Dr. Rajesh Kumar',
      decision: 'rejected',
      comments: 'While the project has merit, the operational sustainability model is unclear. Cold storage maintenance costs are significantly underestimated. Please revise and resubmit with detailed operational plan.',
      reviewDate: new Date('2024-01-06'),
      checklist: [
        { id: '1', label: 'Site feasibility verified', checked: true },
        { id: '2', label: 'Budget breakdown reviewed', checked: false },
        { id: '3', label: 'Operational plan adequate', checked: false },
        { id: '4', label: 'Timeline is realistic', checked: true }
      ]
    },
    rejectionDate: new Date('2024-01-06')
  },
  {
    id: 'DPR-2024-008',
    projectName: 'Bridge Construction - Meghalaya',
    stakeholderId: 'SH-007',
    stakeholderName: 'Meghalaya PWD',
    category: 'Infrastructure Development',
    location: 'Shillong-Dawki Road, Meghalaya',
    budget: 8000000,
    description: 'Construction of 500-meter suspension bridge over Umngot River, connecting East Khasi Hills. Critical for year-round connectivity.',
    timeline: '24 months',
    documentUrl: '/documents/dpr-008.pdf',
    status: DPRStatus.UNDER_ENGINEER_REVIEW,
    submissionDate: new Date('2024-01-18'),
    aiScore: 87,
    aiFeedback: {
      riskScore: 13,
      feasibilityScore: 87,
      complianceCheck: true,
      budgetAnalysis: 'Budget is appropriate for suspension bridge of this scale. Includes contingency for geological challenges.',
      recommendations: [
        'Geological survey reports are comprehensive',
        'Safety measures are well-documented'
      ],
      decision: 'accepted',
      generatedAt: new Date('2024-01-19')
    }
  },
  {
    id: 'DPR-2024-009',
    projectName: 'School Building - Nagaland',
    stakeholderId: 'SH-003',
    stakeholderName: 'Nagaland Education Department',
    category: 'Education & Skill Development',
    location: 'Dimapur, Nagaland',
    budget: 1800000,
    description: 'Construction of government school building with 20 classrooms, library, science lab, and sports facilities. Will accommodate 800 students.',
    timeline: '12 months',
    documentUrl: '/documents/dpr-009.pdf',
    status: DPRStatus.APPROVED,
    submissionDate: new Date('2023-12-20'),
    aiScore: 91,
    aiFeedback: {
      riskScore: 9,
      feasibilityScore: 91,
      complianceCheck: true,
      budgetAnalysis: 'Budget allocation is appropriate for school infrastructure of this size.',
      recommendations: [
        'Well-planned educational infrastructure',
        'Includes provisions for disabled access'
      ],
      decision: 'accepted',
      generatedAt: new Date('2023-12-21')
    },
    engineerFeedback: {
      engineerId: 'ENG-002',
      engineerName: 'Priya Sharma',
      decision: 'approved',
      comments: 'School design meets all educational infrastructure standards. Adequate provisions for future expansion. Approved.',
      reviewDate: new Date('2023-12-23'),
      checklist: [
        { id: '1', label: 'Building plans approved', checked: true },
        { id: '2', label: 'Safety standards met', checked: true },
        { id: '3', label: 'Accessibility included', checked: true },
        { id: '4', label: 'Budget verified', checked: true }
      ]
    },
    approvalDate: new Date('2023-12-23')
  },
  {
    id: 'DPR-2024-010',
    projectName: 'Hospital Upgrade - Assam',
    stakeholderId: 'SH-006',
    stakeholderName: 'Assam Health Services',
    category: 'Healthcare',
    location: 'Guwahati, Assam',
    budget: 12000000,
    description: 'Upgrading district hospital with new ICU wing, diagnostic center, and modernization of existing facilities. Will increase capacity by 100 beds.',
    timeline: '18 months',
    documentUrl: '/documents/dpr-010.pdf',
    status: DPRStatus.APPEAL_SUBMITTED,
    submissionDate: new Date('2024-01-02'),
    aiScore: 62,
    aiFeedback: {
      riskScore: 38,
      feasibilityScore: 62,
      complianceCheck: false,
      budgetAnalysis: 'Medical equipment costs seem inflated. Need vendor quotations.',
      recommendations: [
        'Provide comparative quotations for medical equipment',
        'Clarify maintenance contract terms',
        'Update bio-medical waste management plan'
      ],
      decision: 'rejected',
      generatedAt: new Date('2024-01-03')
    },
    appealData: {
      appealId: 'APL-2024-001',
      stakeholderViews: 'The medical equipment costs are based on latest market rates with 3 vendor quotations attached. The maintenance contract is a standard 5-year AMC. Bio-medical waste management plan has been updated as per latest guidelines. Request re-evaluation.',
      supportingDocuments: [
        '/documents/vendor-quotes.pdf',
        '/documents/waste-management-updated.pdf'
      ],
      submittedAt: new Date('2024-01-05')
    }
  }
];

export const getDPRById = (id: string): DPR | undefined => {
  return mockDPRs.find(dpr => dpr.id === id);
};

export const getDPRsByStakeholder = (stakeholderId: string): DPR[] => {
  return mockDPRs.filter(dpr => dpr.stakeholderId === stakeholderId);
};

export const getDPRsByStatus = (status: DPRStatus): DPR[] => {
  return mockDPRs.filter(dpr => dpr.status === status);
};

export const getPendingEngineerReviews = (): DPR[] => {
  return mockDPRs.filter(
    dpr => dpr.status === DPRStatus.UNDER_ENGINEER_REVIEW || dpr.status === DPRStatus.AI_ACCEPTED
  );
};

export const getApprovedProjects = (): DPR[] => {
  return mockDPRs.filter(dpr => dpr.status === DPRStatus.APPROVED);
};

export const getAppeals = (): DPR[] => {
  return mockDPRs.filter(dpr => dpr.status === DPRStatus.APPEAL_SUBMITTED);
};
