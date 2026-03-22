import { UserProfile } from '../types';

export const mockProfiles: UserProfile[] = [
  {
    id: '1',
    studentId: 'STU-2024-001',
    name: 'Aditya Patil',
    email: 'aditya.patil@example.com',
    phone: '+91 98765 43210',
    village: 'Gargoti',
    district: 'Kolhapur',
    college: 'KIT College of Engineering',
    branch: 'Computer Science',
    year: '3rd Year',
    course: 'B.Tech',
    skills: ['React', 'TypeScript', 'Node.js'],
    interests: ['Web Development', 'Cricket', 'Open Source'],
    bio: 'Passionate about building scalable web applications. Always learning new technologies.',
    avatarUrl: 'https://picsum.photos/seed/aditya/200/200',
    connections: [],
    savedProfiles: []
  },
  // Same Village (Gargoti) - 10 profiles
  { id: 'v1', studentId: 'STU-2024-002', name: 'Sneha Jadhav', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'DKTE Society', branch: 'Electronics', year: '4th Year', course: 'B.Tech', skills: ['C++', 'IoT'], interests: ['Robotics'], bio: 'Hardware enthusiast.', avatarUrl: 'https://picsum.photos/seed/v1/200/200' },
  { id: 'v2', studentId: 'STU-2024-003', name: 'Ramesh Mali', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'Shivaji University', branch: 'Mechanical', year: '2nd Year', course: 'B.Tech', skills: ['AutoCAD', 'SolidWorks'], interests: ['Automobiles'], bio: 'Designing the future.', avatarUrl: 'https://picsum.photos/seed/v2/200/200' },
  { id: 'v3', name: 'Priya Kulkarni', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Civil', year: '3rd Year', course: 'B.Tech', skills: ['AutoCAD', 'Planning'], interests: ['Architecture'], bio: 'Building strong foundations.', avatarUrl: 'https://picsum.photos/seed/v3/200/200' },
  { id: 'v4', name: 'Amit Joshi', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'DKTE Society', branch: 'IT', year: '1st Year', course: 'B.Tech', skills: ['Python', 'C'], interests: ['Coding'], bio: 'Just starting my journey.', avatarUrl: 'https://picsum.photos/seed/v4/200/200' },
  { id: 'v5', name: 'Kiran More', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'Shivaji University', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['Java', 'Spring'], interests: ['Backend'], bio: 'Backend developer.', avatarUrl: 'https://picsum.photos/seed/v5/200/200' },
  { id: 'v6', name: 'Sunita Bhosale', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Electronics', year: '2nd Year', course: 'B.Tech', skills: ['Verilog', 'VHDL'], interests: ['VLSI'], bio: 'Chip design enthusiast.', avatarUrl: 'https://picsum.photos/seed/v6/200/200' },
  { id: 'v7', name: 'Mahesh Patil', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'DKTE Society', branch: 'Mechanical', year: '4th Year', course: 'B.Tech', skills: ['ANSYS', 'Catia'], interests: ['Racing'], bio: 'Speed and precision.', avatarUrl: 'https://picsum.photos/seed/v7/200/200' },
  { id: 'v8', name: 'Kavita Desai', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'Shivaji University', branch: 'Civil', year: '3rd Year', course: 'B.Tech', skills: ['Revit', 'STAAD.Pro'], interests: ['Design'], bio: 'Structural engineer.', avatarUrl: 'https://picsum.photos/seed/v8/200/200' },
  { id: 'v9', name: 'Rohan Sawant', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'IT', year: '2nd Year', course: 'B.Tech', skills: ['HTML', 'CSS', 'JS'], interests: ['Frontend'], bio: 'UI/UX lover.', avatarUrl: 'https://picsum.photos/seed/v9/200/200' },
  { id: 'v10', name: 'Pooja Kadam', phone: '+91 98765 43210', village: 'Gargoti', district: 'Kolhapur', college: 'DKTE Society', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['Python', 'Django'], interests: ['Web Dev'], bio: 'Full stack developer.', avatarUrl: 'https://picsum.photos/seed/v10/200/200' },

  // Same College (KIT College of Engineering) - 10 profiles
  { id: 'c1', name: 'Rohan Kadam', phone: '+91 98765 43210', village: 'Shiroli', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['Java', 'MySQL'], interests: ['Gaming'], bio: 'Backend developer.', avatarUrl: 'https://picsum.photos/seed/c1/200/200' },
  { id: 'c2', name: 'Pooja Mane', phone: '+91 98765 43210', village: 'Panhala', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'IT', year: '2nd Year', course: 'B.Tech', skills: ['Figma', 'UI/UX'], interests: ['Art'], bio: 'Design thinker.', avatarUrl: 'https://picsum.photos/seed/c2/200/200' },
  { id: 'c3', name: 'Anjali Pawar', phone: '+91 98765 43210', village: 'Kagal', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Civil', year: '4th Year', course: 'B.Tech', skills: ['AutoCAD'], interests: ['Reading'], bio: 'Smart city planning.', avatarUrl: 'https://picsum.photos/seed/c3/200/200' },
  { id: 'c4', name: 'Vikram Singh', phone: '+91 98765 43210', village: 'Karveer', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Mechanical', year: '3rd Year', course: 'B.Tech', skills: ['SolidWorks'], interests: ['Football'], bio: 'Automobile enthusiast.', avatarUrl: 'https://picsum.photos/seed/c4/200/200' },
  { id: 'c5', name: 'Smita Patil', phone: '+91 98765 43210', village: 'Hatkanangale', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Electronics', year: '2nd Year', course: 'B.Tech', skills: ['C', 'IoT'], interests: ['Music'], bio: 'Embedded systems.', avatarUrl: 'https://picsum.photos/seed/c5/200/200' },
  { id: 'c6', name: 'Rahul Desai', phone: '+91 98765 43210', village: 'Shiroli', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Computer Science', year: '4th Year', course: 'B.Tech', skills: ['C++', 'Algorithms'], interests: ['Competitive Programming'], bio: 'Problem solver.', avatarUrl: 'https://picsum.photos/seed/c6/200/200' },
  { id: 'c7', name: 'Divya Shinde', phone: '+91 98765 43210', village: 'Panhala', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'IT', year: '3rd Year', course: 'B.Tech', skills: ['Python', 'Data Science'], interests: ['AI'], bio: 'Data enthusiast.', avatarUrl: 'https://picsum.photos/seed/c7/200/200' },
  { id: 'c8', name: 'Sagar Jadhav', phone: '+91 98765 43210', village: 'Kagal', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Civil', year: '2nd Year', course: 'B.Tech', skills: ['Surveying'], interests: ['Trekking'], bio: 'Nature lover.', avatarUrl: 'https://picsum.photos/seed/c8/200/200' },
  { id: 'c9', name: 'Neha Kulkarni', phone: '+91 98765 43210', village: 'Karveer', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Mechanical', year: '4th Year', course: 'B.Tech', skills: ['Thermodynamics'], interests: ['Research'], bio: 'Future scientist.', avatarUrl: 'https://picsum.photos/seed/c9/200/200' },
  { id: 'c10', name: 'Akash More', phone: '+91 98765 43210', village: 'Hatkanangale', district: 'Kolhapur', college: 'KIT College of Engineering', branch: 'Electronics', year: '3rd Year', course: 'B.Tech', skills: ['Arduino', 'Raspberry Pi'], interests: ['DIY Projects'], bio: 'Maker and hacker.', avatarUrl: 'https://picsum.photos/seed/c10/200/200' },

  // Same Branch (Computer Science) - 10 profiles
  { id: 'b1', name: 'Saurabh Shinde', phone: '+91 98765 43210', village: 'Shiroli', district: 'Kolhapur', college: 'DKTE Society', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['MongoDB', 'Express'], interests: ['MERN'], bio: 'Full stack dev.', avatarUrl: 'https://picsum.photos/seed/b1/200/200' },
  { id: 'b2', name: 'Vivek Chavan', phone: '+91 98765 43210', village: 'Panhala', district: 'Kolhapur', college: 'Shivaji University', branch: 'Computer Science', year: '2nd Year', course: 'B.Tech', skills: ['Java', 'Kotlin'], interests: ['Android'], bio: 'App developer.', avatarUrl: 'https://picsum.photos/seed/b2/200/200' },
  { id: 'b3', name: 'Aarti Mali', phone: '+91 98765 43210', village: 'Kagal', district: 'Kolhapur', college: 'DKTE Society', branch: 'Computer Science', year: '4th Year', course: 'B.Tech', skills: ['AWS', 'Docker'], interests: ['DevOps'], bio: 'Cloud enthusiast.', avatarUrl: 'https://picsum.photos/seed/b3/200/200' },
  { id: 'b4', name: 'Swapnil Joshi', phone: '+91 98765 43210', village: 'Karveer', district: 'Kolhapur', college: 'Shivaji University', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['C#', '.NET'], interests: ['Enterprise Software'], bio: 'Building robust systems.', avatarUrl: 'https://picsum.photos/seed/b4/200/200' },
  { id: 'b5', name: 'Meera Bhosale', phone: '+91 98765 43210', village: 'Hatkanangale', district: 'Kolhapur', college: 'DKTE Society', branch: 'Computer Science', year: '2nd Year', course: 'B.Tech', skills: ['Python', 'Flask'], interests: ['Backend'], bio: 'API designer.', avatarUrl: 'https://picsum.photos/seed/b5/200/200' },
  { id: 'b6', name: 'Kiran Patil', phone: '+91 98765 43210', village: 'Shiroli', district: 'Kolhapur', college: 'Shivaji University', branch: 'Computer Science', year: '4th Year', course: 'B.Tech', skills: ['Go', 'Kubernetes'], interests: ['Microservices'], bio: 'Scalability expert.', avatarUrl: 'https://picsum.photos/seed/b6/200/200' },
  { id: 'b7', name: 'Rakesh Desai', phone: '+91 98765 43210', village: 'Panhala', district: 'Kolhapur', college: 'DKTE Society', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['Ruby', 'Rails'], interests: ['Startups'], bio: 'Agile developer.', avatarUrl: 'https://picsum.photos/seed/b7/200/200' },
  { id: 'b8', name: 'Snehal Kadam', phone: '+91 98765 43210', village: 'Kagal', district: 'Kolhapur', college: 'Shivaji University', branch: 'Computer Science', year: '2nd Year', course: 'B.Tech', skills: ['PHP', 'Laravel'], interests: ['Web'], bio: 'Creating web experiences.', avatarUrl: 'https://picsum.photos/seed/b8/200/200' },
  { id: 'b9', name: 'Pranav Sawant', phone: '+91 98765 43210', village: 'Karveer', district: 'Kolhapur', college: 'DKTE Society', branch: 'Computer Science', year: '4th Year', course: 'B.Tech', skills: ['Rust', 'WebAssembly'], interests: ['Performance'], bio: 'Low-level programming.', avatarUrl: 'https://picsum.photos/seed/b9/200/200' },
  { id: 'b10', name: 'Jyoti More', phone: '+91 98765 43210', village: 'Hatkanangale', district: 'Kolhapur', college: 'Shivaji University', branch: 'Computer Science', year: '3rd Year', course: 'B.Tech', skills: ['Swift', 'iOS'], interests: ['Mobile'], bio: 'Apple ecosystem fan.', avatarUrl: 'https://picsum.photos/seed/b10/200/200' },

  // Shared Skills (React, Node.js, TypeScript) - 10 profiles
  { id: 's1', name: 'Manoj Patil', phone: '+91 98765 43210', village: 'Shiroli', district: 'Kolhapur', college: 'DKTE Society', branch: 'IT', year: '3rd Year', course: 'B.Tech', skills: ['React', 'Redux'], interests: ['Frontend'], bio: 'React specialist.', avatarUrl: 'https://picsum.photos/seed/s1/200/200' },
  { id: 's2', name: 'Riya Desai', phone: '+91 98765 43210', village: 'Panhala', district: 'Kolhapur', college: 'Shivaji University', branch: 'IT', year: '2nd Year', course: 'B.Tech', skills: ['Node.js', 'Express'], interests: ['Backend'], bio: 'Server-side logic.', avatarUrl: 'https://picsum.photos/seed/s2/200/200' },
  { id: 's3', name: 'Kunal Kadam', phone: '+91 98765 43210', village: 'Kagal', district: 'Kolhapur', college: 'DKTE Society', branch: 'IT', year: '4th Year', course: 'B.Tech', skills: ['TypeScript', 'Angular'], interests: ['Enterprise'], bio: 'Strict typing advocate.', avatarUrl: 'https://picsum.photos/seed/s3/200/200' },
  { id: 's4', name: 'Swati Joshi', phone: '+91 98765 43210', village: 'Karveer', district: 'Kolhapur', college: 'Shivaji University', branch: 'IT', year: '3rd Year', course: 'B.Tech', skills: ['React', 'Next.js'], interests: ['SSR'], bio: 'Performance optimization.', avatarUrl: 'https://picsum.photos/seed/s4/200/200' },
  { id: 's5', name: 'Harshad Bhosale', phone: '+91 98765 43210', village: 'Hatkanangale', district: 'Kolhapur', college: 'DKTE Society', branch: 'IT', year: '2nd Year', course: 'B.Tech', skills: ['Node.js', 'NestJS'], interests: ['Architecture'], bio: 'Building scalable APIs.', avatarUrl: 'https://picsum.photos/seed/s5/200/200' },
  { id: 's6', name: 'Pallavi Mali', phone: '+91 98765 43210', village: 'Shiroli', district: 'Kolhapur', college: 'Shivaji University', branch: 'IT', year: '4th Year', course: 'B.Tech', skills: ['TypeScript', 'Vue.js'], interests: ['UI'], bio: 'Crafting interfaces.', avatarUrl: 'https://picsum.photos/seed/s6/200/200' },
  { id: 's7', name: 'Nitin Chavan', phone: '+91 98765 43210', village: 'Panhala', district: 'Kolhapur', college: 'DKTE Society', branch: 'IT', year: '3rd Year', course: 'B.Tech', skills: ['React', 'Tailwind'], interests: ['Design Systems'], bio: 'CSS enthusiast.', avatarUrl: 'https://picsum.photos/seed/s7/200/200' },
  { id: 's8', name: 'Shruti Sawant', phone: '+91 98765 43210', village: 'Kagal', district: 'Kolhapur', college: 'Shivaji University', branch: 'IT', year: '2nd Year', course: 'B.Tech', skills: ['Node.js', 'GraphQL'], interests: ['Data Fetching'], bio: 'API optimization.', avatarUrl: 'https://picsum.photos/seed/s8/200/200' },
  { id: 's9', name: 'Tushar More', phone: '+91 98765 43210', village: 'Karveer', district: 'Kolhapur', college: 'DKTE Society', branch: 'IT', year: '4th Year', course: 'B.Tech', skills: ['TypeScript', 'Svelte'], interests: ['Compilers'], bio: 'Exploring new frameworks.', avatarUrl: 'https://picsum.photos/seed/s9/200/200' },
  { id: 's10', name: 'Komal Patil', phone: '+91 98765 43210', village: 'Hatkanangale', district: 'Kolhapur', college: 'Shivaji University', branch: 'IT', year: '3rd Year', course: 'B.Tech', skills: ['React', 'Node.js', 'TypeScript'], interests: ['Full Stack'], bio: 'End-to-end development.', avatarUrl: 'https://picsum.photos/seed/s10/200/200' }
];

export const currentUser: UserProfile = mockProfiles[0];
