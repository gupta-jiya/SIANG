export interface StakeholderProfile {
  id: string;
  name: string;
  email: string;
  password: string; // In real app, this would be hashed
  state: string;
  designation: string;
  department: string;
  phone: string;
  address: string;
  registrationDate: string;
  avatar?: string;
}

export const stakeholderProfiles: StakeholderProfile[] = [
  {
    id: 'STK-001',
    name: 'Pema Khandu',
    email: 'pema.khandu@arunachal.gov.in',
    password: 'password123',
    state: 'Arunachal Pradesh',
    designation: 'Chief Project Officer',
    department: 'Public Works Department',
    phone: '+91-360-2212345',
    address: 'Civil Secretariat, Itanagar, Arunachal Pradesh - 791111',
    registrationDate: '2024-01-10'
  },
  {
    id: 'STK-002',
    name: 'Bamang Felix',
    email: 'bamang.felix@arunachal.gov.in',
    password: 'password123',
    state: 'Arunachal Pradesh',
    designation: 'Director',
    department: 'Skill Development & Entrepreneurship',
    phone: '+91-360-2212456',
    address: 'Directorate Office, Itanagar, Arunachal Pradesh - 791111',
    registrationDate: '2024-01-05'
  },
  {
    id: 'STK-003',
    name: 'Dr. Himanta Sarma',
    email: 'himanta.sarma@assam.gov.in',
    password: 'password123',
    state: 'Assam',
    designation: 'Principal Secretary',
    department: 'Health & Family Welfare',
    phone: '+91-361-2234567',
    address: 'Janata Bhawan, Dispur, Guwahati, Assam - 781006',
    registrationDate: '2024-01-08'
  },
  {
    id: 'STK-004',
    name: 'Bimal Bora',
    email: 'bimal.bora@assam.gov.in',
    password: 'password123',
    state: 'Assam',
    designation: 'Chief Engineer',
    department: 'Power Department',
    phone: '+91-361-2234678',
    address: 'Bijulee Bhawan, Guwahati, Assam - 781001',
    registrationDate: '2024-01-12'
  },
  {
    id: 'STK-005',
    name: 'N. Biren Singh',
    email: 'biren.singh@manipur.gov.in',
    password: 'password123',
    state: 'Manipur',
    designation: 'Secretary',
    department: 'Labour & Employment',
    phone: '+91-385-2445678',
    address: 'North Block, Imphal, Manipur - 795001',
    registrationDate: '2024-01-15'
  },
  {
    id: 'STK-006',
    name: 'Th. Basanta Kumar',
    email: 'basanta.kumar@manipur.gov.in',
    password: 'password123',
    state: 'Manipur',
    designation: 'Managing Director',
    department: 'Commerce & Industries',
    phone: '+91-385-2445789',
    address: 'Industrial Estate, Imphal, Manipur - 795001',
    registrationDate: '2024-01-18'
  },
  {
    id: 'STK-007',
    name: 'Conrad Sangma',
    email: 'conrad.sangma@meghalaya.gov.in',
    password: 'password123',
    state: 'Meghalaya',
    designation: 'Chief Secretary',
    department: 'Public Health Engineering',
    phone: '+91-364-2223456',
    address: 'Secretariat, Shillong, Meghalaya - 793001',
    registrationDate: '2024-01-20'
  },
  {
    id: 'STK-008',
    name: 'Lahkmen Rymbui',
    email: 'lahkmen.rymbui@meghalaya.gov.in',
    password: 'password123',
    state: 'Meghalaya',
    designation: 'Director',
    department: 'Urban Affairs',
    phone: '+91-364-2223567',
    address: 'Municipal Office, Nongpoh, Meghalaya - 793102',
    registrationDate: '2024-01-22'
  },
  {
    id: 'STK-009',
    name: 'Zoramthanga',
    email: 'zoramthanga@mizoram.gov.in',
    password: 'password123',
    state: 'Mizoram',
    designation: 'Director',
    department: 'Environment, Forest & Climate Change',
    phone: '+91-389-2334567',
    address: 'Aizawl, Mizoram - 796001',
    registrationDate: '2024-01-25'
  },
  {
    id: 'STK-010',
    name: 'Neiphiu Rio',
    email: 'neiphiu.rio@nagaland.gov.in',
    password: 'password123',
    state: 'Nagaland',
    designation: 'Commissioner',
    department: 'Tourism',
    phone: '+91-370-2290345',
    address: 'Tourism Directorate, Kohima, Nagaland - 797001',
    registrationDate: '2024-01-28'
  },
  {
    id: 'STK-011',
    name: 'Prem Singh Tamang',
    email: 'ps.tamang@sikkim.gov.in',
    password: 'password123',
    state: 'Sikkim',
    designation: 'Secretary',
    department: 'Agriculture & Horticulture',
    phone: '+91-3592-202456',
    address: 'Tashiling Secretariat, Gangtok, Sikkim - 737101',
    registrationDate: '2024-01-30'
  },
  {
    id: 'STK-012',
    name: 'Manik Saha',
    email: 'manik.saha@tripura.gov.in',
    password: 'password123',
    state: 'Tripura',
    designation: 'Director',
    department: 'Education',
    phone: '+91-381-2315678',
    address: 'Education Directorate, Agartala, Tripura - 799001',
    registrationDate: '2024-02-02'
  }
];

// Helper function to get profile by email
export const getProfileByEmail = (email: string): StakeholderProfile | undefined => {
  return stakeholderProfiles.find(profile => profile.email === email);
};

// Helper function to get profile by state
export const getProfilesByState = (state: string): StakeholderProfile[] => {
  return stakeholderProfiles.filter(profile => profile.state === state);
};

// Helper function to authenticate
export const authenticateStakeholder = (email: string, password: string): StakeholderProfile | null => {
  const profile = stakeholderProfiles.find(
    p => p.email === email && p.password === password
  );
  return profile || null;
};
