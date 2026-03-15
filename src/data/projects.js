const projectsData = [
  {
    id: 1,
    title: 'Udaan – Crowdfunding Platform',
    description: 'A comprehensive crowdfunding platform with secure payment integration and campaign management.',
    longDescription:
      'Udaan is a full-stack crowdfunding platform designed to democratize fundraising. It enables creators to launch campaigns, share their vision, and receive contributions through a secure, integrated payment gateway. The platform features a streamlined campaign creation flow that reduced steps by 40%, making it effortless for anyone to start raising funds.',
    techStack: ['React', 'Node.js', 'MongoDB', 'JWT', 'Razorpay'],
    features: [
      'JWT Authentication & Authorization',
      'Razorpay Payment Integration',
      'REST APIs for campaigns and users',
      'Reduced campaign creation steps by 40%',
    ],
    image: '',
    github: 'https://github.com/Siddarthva',
    live: 'https://udaan-innovation-platform.vercel.app',
    status: 'Prototype',
    creator: 'Siddarth V A',
  },
  {
    id: 2,
    title: 'LifeBank – Blood Donation Platform',
    description: 'Real-time blood donation platform connecting donors with recipients in emergency situations.',
    longDescription:
      'LifeBank bridges the critical gap between blood donors and recipients during emergencies. The platform uses real-time matching algorithms to pair compatible donors with nearby recipients, drastically reducing wait times. Its emergency-focused design ensures connections can be made in under 5 minutes, potentially saving lives.',
    techStack: ['React', 'MongoDB'],
    features: [
      'Real-time donor–recipient matching',
      'Emergency-focused design',
      'Fast connection under 5 minutes',
    ],
    image: '',
    github: 'https://github.com/Siddarthva',
    live: 'https://life-bank-two.vercel.app/',
    status: 'Prototype',
    creator: 'Siddarth V A',
  },
  {
    id: 3,
    title: 'Lend a Hand – Service Booking App',
    description: 'Mobile service booking application with intelligent scheduling and real-time communication.',
    longDescription:
      'Lend a Hand is a service marketplace that connects service providers with customers. It features an intelligent conflict-free scheduling algorithm that prevents double-bookings and optimizes provider availability. Real-time chat enables seamless communication between parties, and the platform has processed over 50 mock transactions during testing.',
    techStack: ['React Native', 'Node.js', 'MongoDB'],
    features: [
      'Conflict-free scheduling algorithm',
      'Real-time chat',
      '50+ mock transactions processed',
    ],
    image: '',
    github: 'https://github.com/Siddarthva',
    live: 'https://lend-a-hand-two.vercel.app/',
    status: 'Prototype',
    creator: 'Siddarth V A',
  },
  {
    id: 4,
    title: 'AlgoVisualizer',
    description: 'Interactive algorithm visualization tool for learning sorting algorithms with speed controls.',
    longDescription:
      'AlgoVisualizer is an educational tool that brings sorting algorithms to life through interactive, real-time visualizations on HTML5 Canvas. Users can watch Bubble Sort, Merge Sort, and Quick Sort execute step-by-step, with adjustable speed controls to study each algorithm at their own pace. Perfect for students and developers looking to deepen their understanding of algorithmic concepts.',
    techStack: ['JavaScript', 'HTML5 Canvas'],
    features: [
      'Sorting visualizations',
      'Bubble, Merge, Quick Sort support',
      'Adjustable speed control',
    ],
    image: '',
    github: 'https://github.com/Siddarthva',
    live: 'https://algo-viz-gamma-flame.vercel.app/',
    status: 'Prototype',
    creator: 'Siddarth V A',
  },
  {
    id: 5,
    title: 'Resume Analyzer Pro',
    description: 'AI-powered resume analysis tool providing instant ATS scoring and detailed feedback for job seekers.',
    longDescription:
      'Resume Analyzer Pro leverages AI to give job seekers an edge in the competitive hiring landscape. It parses PDF resumes, generates an instant ATS compatibility score, performs keyword gap analysis against target job descriptions, and delivers actionable improvement suggestions. The tool helps candidates optimize their resumes before submitting applications.',
    techStack: ['React', 'AI Integration', 'Tailwind CSS'],
    features: [
      'Instant ATS Score generation',
      'Keyword gap analysis',
      'Actionable improvement suggestions',
      'PDF resume parsing',
    ],
    image: '',
    github: 'https://github.com/Siddarthva',
    live: 'https://resume-analyzer-jrjg5o1t0-siddarths-projects-f72c4c95.vercel.app/',
    status: 'Prototype',
    creator: 'Siddarth V A',
  },
  {
    id: 6,
    title: '2048 – Neon Edition',
    description: 'A modern neon-themed remake of the classic 2048 puzzle game with smooth animations and responsive design.',
    longDescription:
      '2048 Neon Edition reimagines the beloved puzzle game with a striking neon dark-mode aesthetic. Built with React and Vite for blazing-fast performance, it features silky smooth tile animations, full keyboard and touch support for cross-platform play, and a fully responsive layout that looks great on any device.',
    techStack: ['React', 'Vite', 'JavaScript', 'CSS'],
    features: [
      'Neon dark-mode UI',
      'Smooth tile animations',
      'Keyboard and touch support',
      'Responsive across devices',
      'Optimized game logic',
    ],
    image: '/projects/2048-neon-preview.png',
    github: 'https://github.com/Siddarthva',
    live: 'https://2048-game-umber-six.vercel.app/',
    status: 'Prototype',
    creator: 'Siddarth V A',
  }
];

export default projectsData;
