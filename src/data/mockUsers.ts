import { User, UserRole } from '../types/user.types';

export const mockUsers: User[] = [
  {
    id: 'SH-001',
    email: 'stakeholder@example.com',
    name: 'Rajesh Sharma',
    role: UserRole.STAKEHOLDER,
    organization: 'Arunachal Pradesh PWD',
    phone: '+91 9876543210',
    createdAt: new Date('2023-06-15'),
    isVerified: true
  },
  {
    id: 'SH-002',
    email: 'health.mizoram@example.com',
    name: 'Lalrinsanga',
    role: UserRole.STAKEHOLDER,
    organization: 'Mizoram Health Department',
    phone: '+91 9876543211',
    createdAt: new Date('2023-07-20'),
    isVerified: true
  },
  {
    id: 'SH-003',
    email: 'skill.nagaland@example.com',
    name: 'Temsula Ao',
    role: UserRole.STAKEHOLDER,
    organization: 'Nagaland Skill Mission',
    phone: '+91 9876543212',
    createdAt: new Date('2023-08-10'),
    isVerified: true
  },
  {
    id: 'SH-004',
    email: 'energy.sikkim@example.com',
    name: 'Tshering Bhutia',
    role: UserRole.STAKEHOLDER,
    organization: 'Sikkim Energy Department',
    phone: '+91 9876543213',
    createdAt: new Date('2023-09-05'),
    isVerified: true
  },
  {
    id: 'SH-005',
    email: 'tourism.manipur@example.com',
    name: 'Memchoubi Devi',
    role: UserRole.STAKEHOLDER,
    organization: 'Manipur Tourism Board',
    phone: '+91 9876543214',
    createdAt: new Date('2023-10-12'),
    isVerified: true
  },
  {
    id: 'SH-006',
    email: 'agri.assam@example.com',
    name: 'Bhaskar Bora',
    role: UserRole.STAKEHOLDER,
    organization: 'Assam Agricultural Board',
    phone: '+91 9876543215',
    createdAt: new Date('2023-11-20'),
    isVerified: true
  },
  {
    id: 'SH-007',
    email: 'pwd.meghalaya@example.com',
    name: 'Kong Lapdiang',
    role: UserRole.STAKEHOLDER,
    organization: 'Meghalaya PWD',
    phone: '+91 9876543216',
    createdAt: new Date('2023-12-01'),
    isVerified: true
  },
  {
    id: 'ENG-001',
    email: 'engineer@example.com',
    name: 'Dr. Rajesh Kumar',
    role: UserRole.ENGINEER,
    organization: 'MDoNER - Technical Division',
    phone: '+91 9876540001',
    createdAt: new Date('2023-05-01'),
    isVerified: true
  },
  {
    id: 'ENG-002',
    email: 'priya.engineer@example.com',
    name: 'Priya Sharma',
    role: UserRole.ENGINEER,
    organization: 'MDoNER - Technical Division',
    phone: '+91 9876540002',
    createdAt: new Date('2023-05-01'),
    isVerified: true
  },
  {
    id: 'ENG-003',
    email: 'anil.engineer@example.com',
    name: 'Anil Verma',
    role: UserRole.ENGINEER,
    organization: 'MDoNER - Infrastructure Wing',
    phone: '+91 9876540003',
    createdAt: new Date('2023-05-15'),
    isVerified: true
  }
];

export const getUserByEmail = (email: string): User | undefined => {
  return mockUsers.find(user => user.email === email);
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getStakeholders = (): User[] => {
  return mockUsers.filter(user => user.role === UserRole.STAKEHOLDER);
};

export const getEngineers = (): User[] => {
  return mockUsers.filter(user => user.role === UserRole.ENGINEER);
};
