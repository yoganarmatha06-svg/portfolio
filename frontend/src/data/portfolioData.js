// Central editable configuration for your portfolio.
// Update personal details, links, projects, and copy here.

export const portfolioData = {
  personal: {
    initials: 'YN',
    name: '[YOUR NAME]',
    title: 'React Developer | Aspiring Data Analyst',
    greeting: "Hello, I'm",
    heroIntro:
      'MCA graduate from Kalasalingam University crafting responsive React interfaces and exploring data-driven insights with Python and SQL.',
    email: 'your.email@example.com',
    location: 'India',
    availability: 'Open to Frontend & Data Analyst Roles',
    profileImage: '/images/profile.jpg',
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Resume.pdf',
    social: {
      linkedin: 'https://www.linkedin.com/in/your-profile',
      github: 'https://github.com/your-username',
      email: 'mailto:your.email@example.com',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About Me',
    heading: 'Bridging Clean UI Engineering with Analytical Thinking',
    summary:
      'I have completed my MCA from Kalasalingam University. I am passionate about technology, web development and data analytics. I enjoy building modern, user-friendly applications and continuously improving my technical skills.',
    secondarySummary:
      'Whether designing modular React components or analyzing structured datasets to uncover actionable patterns, I focus on clarity, maintainability, and solving real-world problems.',
    pillars: [
      {
        id: 'education',
        title: 'Education Foundation',
        description:
          'Completed Master of Computer Applications (MCA) at Kalasalingam University with strong grounding in software engineering and databases.',
        iconName: 'GraduationCap',
      },
      {
        id: 'interests',
        title: 'Technical Interests',
        description:
          'Focused on modern React.js frontend architecture, cross-platform Flutter interfaces, and Python-based data analytics workflows.',
        iconName: 'Code2',
      },
      {
        id: 'problem-solving',
        title: 'Problem-Solving Mindset',
        description:
          'Break down complex requirements into clean, testable components and structured queries with attention to edge cases.',
        iconName: 'Lightbulb',
      },
      {
        id: 'learning',
        title: 'Continuous Learning',
        description:
          'Actively sharpening skills across modern JavaScript, SQL analytics, machine learning fundamentals, and UI/UX craft.',
        iconName: 'TrendingUp',
      },
    ],
  },

  skills: {
    eyebrow: 'Technical Stack',
    heading: 'Skills & Technologies',
    subtitle:
      'Technologies I work with across frontend interfaces, backend services, relational databases, and workflow automation.',
    items: [
      { name: 'HTML5', role: 'Frontend', iconKey: 'html5', brandColor: '#E34F26' },
      { name: 'CSS3', role: 'Frontend', iconKey: 'css3', brandColor: '#2965F1' },
      { name: 'JavaScript', role: 'Frontend', iconKey: 'javascript', brandColor: '#F7DF1E' },
      { name: 'React.js', role: 'Frontend', iconKey: 'react', brandColor: '#61DAFB' },
      { name: 'Flutter', role: 'Frontend', iconKey: 'flutter', brandColor: '#45D1FD' },
      { name: 'Node.js', role: 'Backend', iconKey: 'nodejs', brandColor: '#5FA04E' },
      { name: 'Express.js', role: 'Backend', iconKey: 'express', brandColor: '#F5F1E8' },
      { name: 'Next.js', role: 'Backend', iconKey: 'nextjs', brandColor: '#F5F1E8' },
      { name: 'PostgreSQL', role: 'Database', iconKey: 'postgresql', brandColor: '#4E86E4' },
      { name: 'n8n', role: 'Automation', iconKey: 'n8n', brandColor: '#EA4B71' },
      { name: 'HubSpot', role: 'CRM', iconKey: 'hubspot', brandColor: '#FF7A59' },
    ],
  },

  projects: {
    eyebrow: 'Selected Work',
    heading: 'Featured Projects',
    subtitle:
      'Practical applications combining clean user interfaces, mobile experiences, and machine learning problem-solving.',
    items: [
      {
        id: 'food-delivery',
        title: 'Food Delivery Application',
        category: 'Mobile App Development',
        image: '/images/project-food.jpg',
        description:
          'Single-restaurant food ordering application built with a clean Flutter frontend, featuring categorized menus, product management, customer login with OTP authentication, and planned PostgreSQL database integration.',
        highlights: [
          'Flutter cross-platform UI',
          'Food categories & product management',
          'Customer login & OTP authentication flow',
          'PostgreSQL integration planned',
        ],
        tech: ['Flutter', 'Dart', 'OTP Auth', 'PostgreSQL (Planned)'],
        liveUrl: 'https://example.com/food-delivery-demo',
        githubUrl: 'https://github.com/your-username/food-delivery-app',
      },
      {
        id: 'crop-disease',
        title: 'Crop Disease Detection',
        category: 'Machine Learning & Vision',
        image: '/images/project-crop.jpg',
        description:
          'Deep learning solution using Python, Convolutional Neural Networks (CNN), and image processing to identify plant leaf diseases and provide actionable fertilizer recommendations.',
        highlights: [
          'Leaf image preprocessing & classification',
          'CNN-based disease identification',
          'Actionable fertilizer recommendations',
        ],
        tech: ['Python', 'Machine Learning', 'CNN', 'Image Processing'],
        liveUrl: 'https://example.com/crop-disease-demo',
        githubUrl: 'https://github.com/your-username/crop-disease-detection',
      },
      {
        id: 'analytics-dashboard',
        title: 'Interactive Data Insights Dashboard (Placeholder)',
        category: 'React & Data Analytics',
        image: '/images/project-analytics.jpg',
        description:
          'Editable placeholder project showcasing a responsive React.js analytics dashboard designed to visualize KPIs, category trends, and structured CSV/JSON datasets with clean filtering.',
        highlights: [
          'Modular React component architecture',
          'Clean KPI cards & interactive filtering',
          'Editable project slot for future work',
        ],
        tech: ['React.js', 'JavaScript', 'CSS3', 'Data Analytics'],
        liveUrl: 'https://example.com/analytics-dashboard-demo',
        githubUrl: 'https://github.com/your-username/data-insights-dashboard',
      },
    ],
  },

  experience: {
    eyebrow: 'Capabilities',
    heading: 'What I Do',
    subtitle:
      'Core areas where I deliver clean implementation, thoughtful user experience, and analytical rigor.',
    services: [
      {
        id: 'frontend-dev',
        title: 'Frontend Development',
        description:
          'Crafting clean, accessible, semantic web interfaces with modern HTML5, CSS3, and ES6+ JavaScript focused on speed and usability.',
        iconName: 'Layout',
      },
      {
        id: 'responsive-design',
        title: 'Responsive Web Design',
        description:
          'Designing fluid, mobile-first layouts that adapt seamlessly across desktops, laptops, tablets, and smartphones without overflow.',
        iconName: 'Smartphone',
      },
      {
        id: 'react-components',
        title: 'React Component Development',
        description:
          'Building reusable, maintainable React.js components with clean state management, predictable props, and smooth micro-interactions.',
        iconName: 'Blocks',
      },
      {
        id: 'data-analysis',
        title: 'Data Analysis',
        description:
          'Exploring, cleaning, and interpreting structured data with Python and SQL to uncover trends and support informed decisions.',
        iconName: 'BarChart3',
      },
      {
        id: 'problem-solving',
        title: 'Problem Solving',
        description:
          'Approaching technical challenges methodically—debugging root causes, structuring logic cleanly, and iterating toward reliable outcomes.',
        iconName: 'Cpu',
      },
    ],
  },

  contact: {
    eyebrow: 'Get In Touch',
    heading: 'Let’s Connect',
    subtitle:
      'Have a question, project idea, or opportunity? Send a message directly or reach out through email and social profiles.',
    note: 'Submitting this form validates your details and opens your default email client ready to send.',
  },

  footer: {
    tagline: 'Crafting clean React interfaces & data-informed solutions.',
    copyrightName: '[YOUR NAME]',
  },
};
