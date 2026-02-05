export type Employee = {
  id: string;
  name: string;
  email: string;
  role: 'Employee';
  avatarUrl: string;
  skills: string[];
  currentProjects: string[];
};

export type Admin = {
  id: string;
  name: string;
  email: string;
  role: 'Admin';
  avatarUrl: string;
};

export const employees: Employee[] = [
  {
    id: '1',
    name: 'Olivia Martin',
    email: 'olivia.martin@example.com',
    role: 'Employee',
    avatarUrl: 'https://picsum.photos/seed/1/100/100',
    skills: ['React', 'TypeScript', 'Node.js', 'UI/UX Design', 'Figma'],
    currentProjects: ['Project Phoenix Relaunch', 'Mobile App UI Overhaul'],
  },
  {
    id: '2',
    name: 'Jackson Lee',
    email: 'jackson.lee@example.com',
    role: 'Employee',
    avatarUrl: 'https://picsum.photos/seed/2/100/100',
    skills: ['Python', 'Data Analysis', 'Machine Learning', 'SQL'],
    currentProjects: ['Q3 Sales Data Analysis', 'Customer Churn Prediction Model'],
  },
  {
    id: '3',
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@example.com',
    role: 'Employee',
    avatarUrl: 'https://picsum.photos/seed/3/100/100',
    skills: ['Project Management', 'Agile Methodologies', 'JIRA', 'Scrum'],
    currentProjects: ['New Feature Rollout Coordination'],
  },
  {
    id: '4',
    name: 'William Kim',
    email: 'william.kim@example.com',
    role: 'Employee',
    avatarUrl: 'https://picsum.photos/seed/4/100/100',
    skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
    currentProjects: ['Backend Service Refactoring'],
  },
  {
    id: '5',
    name: 'Sophia Williams',
    email: 'sophia.williams@example.com',
    role: 'Employee',
    avatarUrl: 'https://picsum.photos/seed/5/100/100',
    skills: ['Marketing', 'SEO', 'Content Creation', 'Google Analytics'],
    currentProjects: ['Fall Marketing Campaign', 'Website SEO Audit'],
  },
];

export const admins: Admin[] = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'Admin',
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  },
];
