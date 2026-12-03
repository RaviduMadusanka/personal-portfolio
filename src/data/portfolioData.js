export const portfolioData = {
  personal: {
    name: "Ravidu Madushanka",
    title: "Software Engineer | Java, Web & Android Developer",
    titles: [
      "Software Engineer",
      "Java & Jakarta EE Developer",
      "Android Application Developer",
      "React & Web Developer"
    ],
    tagline: "Final-year Software Engineering undergraduate building practical web, enterprise Java, and Android applications with clean architecture.",
    bio: "Final-year Software Engineering undergraduate at Java Institute for Advanced Technology with hands-on experience in developing web, enterprise Java, and Android applications using Java, Kotlin, JavaScript, React, and modern development technologies. Familiar with database management using PostgreSQL, MySQL, Firebase, and Supabase, and dedicated to building practical software solutions while continuously expanding technical expertise.",
    currentFocus: "Currently completing my BSc (Hons) in Software Engineering while developing a Java-based School Management System and sharpening enterprise architecture, full-stack web, and mobile development skills.",
    interests: [
      "Enterprise Java & Multi-Module Architectures (Jakarta EE)",
      "Native Android & Cross-Platform Mobile Development",
      "Modern Web Development (React.js, Vue.js & Tailwind CSS)",
      "Database Management (PostgreSQL, MySQL, Firebase & Supabase)",
      "Object-Oriented Programming & UI/UX Design"
    ],
    careerGoal: "Seeking software engineering opportunities to contribute to collaborative development teams, solve real-world problems with reliable code, and continuously grow across backend, web, and mobile technologies.",
    location: "Homagama, Sri Lanka",
    email: "ravidumadusanka338@gmail.com",
    whatsapp: "(+94) 786 771 577",
    github: "https://github.com/RaviduMadusanka",
    linkedin: "https://www.linkedin.com/in/k-h-ravidu-madusanka-7979ba263",
    resumeUrl: "#",
    avatarUrl: "/profile.jpg",
  },

  skills: [
    {
      category: "Programming",
      description: "Core programming languages for software & web engineering",
      items: [
        { name: "Java", level: "Advanced", icon: "Coffee" },
        { name: "JavaScript", level: "Intermediate", icon: "Code2" },
        { name: "Kotlin", level: "Intermediate", icon: "Smartphone" },
        { name: "Python", level: "Basic", icon: "Terminal" },
      ]
    },
    {
      category: "Frontend / Web",
      description: "Modern, responsive web interfaces & styling",
      items: [
        { name: "React.js", level: "Intermediate", icon: "Atom" },
        { name: "Vue.js", level: "Intermediate", icon: "Layout" },
        { name: "HTML5 & CSS3", level: "Advanced", icon: "Layout" },
        { name: "Tailwind CSS", level: "Advanced", icon: "Palette" },
        { name: "PHP", level: "Intermediate", icon: "FileCode" },
      ]
    },
    {
      category: "Mobile",
      description: "Android & cross-platform mobile applications",
      items: [
        { name: "Android Development", level: "Intermediate", icon: "Smartphone" },
        { name: "React Native", level: "Intermediate", icon: "Box" },
        { name: "Kotlin & Java Android", level: "Intermediate", icon: "Smartphone" },
        { name: "SQLite & Local Storage", level: "Intermediate", icon: "HardDrive" },
      ]
    },
    {
      category: "Backend",
      description: "Enterprise Java EE & server-side technologies",
      items: [
        { name: "Jakarta EE (9.1) / EJB", level: "Intermediate", icon: "Server" },
        { name: "JMS & Payara Server", level: "Intermediate", icon: "Layers" },
        { name: "Maven Multi-Module", level: "Intermediate", icon: "Workflow" },
        { name: "Express.js", level: "Basic", icon: "Network" },
      ]
    },
    {
      category: "Database",
      description: "Relational & cloud backend databases",
      items: [
        { name: "PostgreSQL", level: "Intermediate", icon: "Database" },
        { name: "MySQL", level: "Intermediate", icon: "Server" },
        { name: "Firebase", level: "Intermediate", icon: "Database" },
        { name: "Supabase", level: "Intermediate", icon: "Database" },
      ]
    },
    {
      category: "Core Concepts & Tools",
      description: "Engineering principles, UI design & workflow tools",
      items: [
        { name: "Object-Oriented Programming (OOP)", level: "Advanced", icon: "Code" },
        { name: "UI Development", level: "Intermediate", icon: "Layout" },
        { name: "Git & GitHub", level: "Intermediate", icon: "GitBranch" },
        { name: "Photoshop & Adobe Illustrator", level: "Intermediate", icon: "Palette" },
      ]
    }
  ],

  projects: [
    {
      id: "luxe-walk",
      title: "Luxe Walk – Android Shoe Shopping Application",
      category: "Mobile / Android",
      status: "Completed",
      featured: true,
      description: "A complete native Android shoe-shopping mobile application featuring product browsing, category filtering, product details, shopping cart, checkout, order history, and user profile management.",
      problemSolved: "Delivers a smooth end-to-end mobile e-commerce shopping experience with hybrid cloud/local storage, integrated local payment processing via PayHere, and location features with Google Maps.",
      features: [
        "Product browsing, categories, and detailed product pages",
        "Shopping cart, checkout flow, order history, and user profile management",
        "Firebase and SQLite integration for reliable cloud and local data handling",
        "PayHere payment gateway integration for secure checkout",
        "Google Maps integration for location functionality"
      ],
      technologies: ["Java", "Android", "Firebase", "SQLite", "PayHere", "Google Maps"],
      githubUrl: "https://github.com/RaviduMadusanka/Luxe_Walk",
      liveDemoUrl: "",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "insurance-birthday-reminder",
      title: "Insurance Customer & Birthday Reminder Application",
      category: "Mobile / Android",
      status: "Completed",
      featured: true,
      description: "A native Android application built with Kotlin and Supabase for managing insurance customers, policy details, and related family-member records with automated date reminders.",
      problemSolved: "Helps insurance agents and users stay on top of customer relationships and renewals by tracking customer birthdays and policy premium due dates in one organized mobile tool.",
      features: [
        "Customer profile management with insurance policy details",
        "Related family-member record tracking per customer",
        "Birthday reminder features for proactive client engagement",
        "Premium due-date tracking and reminder notifications",
        "Cloud data synchronization powered by Supabase"
      ],
      technologies: ["Android", "Kotlin", "Supabase"],
      githubUrl: "https://github.com/RaviduMadusanka/BD_APP",
      liveDemoUrl: "",
      image: "https://images.unsplash.com/photo-1556742049-0a67e55722c0?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "techmart-ecommerce",
      title: "TechMart – E-Commerce Platform (BCD I Final Project)",
      category: "Enterprise / Java EE",
      status: "Completed",
      featured: true,
      description: "An enterprise-style e-commerce web application engineered using a multi-tier Jakarta EE architecture deployed on Payara Server with asynchronous messaging and relational persistence.",
      problemSolved: "Demonstrates scalable enterprise e-commerce workflows by decoupling order and inventory notifications through JMS while maintaining reliable PostgreSQL data persistence.",
      features: [
        "Multi-tier Jakarta EE enterprise e-commerce architecture",
        "Deployed and configured on Payara Application Server",
        "PostgreSQL database integration for reliable data persistence",
        "JMS messaging for asynchronous order and inventory notifications"
      ],
      technologies: ["Jakarta EE", "Java", "Payara Server", "PostgreSQL", "JMS"],
      githubUrl: "https://github.com/RaviduMadusanka/TechMart",
      liveDemoUrl: "",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "global-supply-chain",
      title: "Global Supply Chain Management System (BCD II Project)",
      category: "Enterprise / Java EE",
      status: "Completed",
      featured: true,
      description: "A modular enterprise supply-chain management application built with Jakarta EE 9.1 and structured into cleanly separated Core, EJB, Web, and EAR Maven modules.",
      problemSolved: "Provides clean separation of concerns for complex supply-chain operations using an enterprise Maven multi-module layout, PostgreSQL persistence, and JMS messaging.",
      features: [
        "Modular Maven multi-module architecture (Core, EJB, Web, EAR)",
        "Built on Java and Jakarta EE 9.1 enterprise standards",
        "PostgreSQL database integration for supply-chain operations",
        "JMS integration for enterprise event and message handling"
      ],
      technologies: ["Java", "Jakarta EE 9.1", "Maven", "PostgreSQL", "JMS"],
      githubUrl: "https://github.com/RaviduMadusanka/supplychain",
      liveDemoUrl: "",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "school-management-system",
      title: "School Management System – Academic Project",
      category: "Java / Academic",
      status: "In Progress",
      featured: true,
      description: "An academic software engineering project currently under development in Java, focused on managing core school operations using clean Object-Oriented Programming (OOP) principles.",
      problemSolved: "Streamlines school administrative records and academic workflows while applying strong object-oriented design patterns, modularity, and clean Java architecture.",
      features: [
        "Core school entity modeling (students, staff, and academic records)",
        "Structured using Object-Oriented Programming (OOP) principles",
        "Modular Java architecture built for maintainability",
        "Ongoing feature expansion as part of academic coursework"
      ],
      technologies: ["Java", "OOP"],
      githubUrl: "",
      liveDemoUrl: "",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800"
    }
  ],

  services: [
    {
      title: "Web Application Development",
      description: "Designing and developing responsive, user-friendly web applications using React.js, Vue.js, Tailwind CSS, PHP, and modern JavaScript.",
      icon: "Globe",
      tags: ["React.js", "Vue.js", "Tailwind CSS", "PHP"]
    },
    {
      title: "Enterprise Java & Backend",
      description: "Building structured, multi-tier enterprise applications and backend services with Java, Jakarta EE, EJB, JMS, and Express.js.",
      icon: "Server",
      tags: ["Java", "Jakarta EE", "Maven", "JMS"]
    },
    {
      title: "Android App Development",
      description: "Creating native Android and React Native mobile apps featuring clean UI, Firebase/Supabase backends, SQLite, and payment/map integrations.",
      icon: "Smartphone",
      tags: ["Android", "Kotlin", "React Native", "PayHere"]
    },
    {
      title: "Database Management",
      description: "Designing structured schemas and managing application data across relational and cloud databases for web and mobile apps.",
      icon: "Database",
      tags: ["PostgreSQL", "MySQL", "Firebase", "Supabase"]
    },
    {
      title: "UI & Graphic Design",
      description: "Crafting clean user interfaces and visual assets combining front-end engineering with Photoshop and Adobe Illustrator.",
      icon: "Network",
      tags: ["UI Development", "Photoshop", "Illustrator", "HTML5/CSS3"]
    },
    {
      title: "OOP Architecture & Maintenance",
      description: "Structuring modular multi-module codebases, applying OOP best practices, and troubleshooting application issues.",
      icon: "Wrench",
      tags: ["OOP", "Modular Design", "Debugging", "Git"]
    }
  ],

  education: [
    {
      degree: "BSc (Hons) Software Engineering (Undergraduate – Final Year)",
      institute: "Java Institute for Advanced Technology",
      period: "Final Year Undergraduate",
      details: "Pursuing an honours degree in Software Engineering with practical experience across enterprise Java (Jakarta EE), Android mobile development, modern web frameworks, and database systems.",
      highlights: ["Enterprise Java & Jakarta EE", "Android Mobile Development", "Web Technologies", "Database Management"]
    },
    {
      degree: "Level 5 Professional Higher Diploma in Software Engineering",
      institute: "Skills and Education Group Awards",
      period: "August 2026",
      details: "Completed Level 5 Higher Diploma qualification in Software Engineering. Credential ID: 65302403-01-5YEL.",
      highlights: ["Credential ID: 65302403-01-5YEL", "Multi-Module Software Design", "Database Systems"]
    },
    {
      degree: "Level 4 Professional Diploma in Software Engineering",
      institute: "Skills and Education Group Awards",
      period: "August 2026",
      details: "Completed Level 4 Diploma qualification in Software Engineering. Credential ID: 10896613-01-KF4H.",
      highlights: ["Credential ID: 10896613-01-KF4H", "Object-Oriented Programming", "Software Engineering Foundations"]
    }
  ],

  certificates: [
    {
      title: "Front-End Web Development",
      issuer: "University of Moratuwa (CODL)",
      year: "Verified",
      credentialId: "edOTTfDqaa",
      verifyUrl: "https://open.uom.lk/verify",
      skillsGained: "HTML5, CSS3, JavaScript & Front-End Web Development"
    },
    {
      title: "Web Design for Beginners",
      issuer: "University of Moratuwa (CODL)",
      year: "Verified",
      credentialId: "vBRa9vHsVR",
      verifyUrl: "https://open.uom.lk/verify",
      skillsGained: "Web Design Principles, Layout & Responsive Markup"
    },
    {
      title: "English Language Skills for Employment (80-Hour Programme)",
      issuer: "Department of Languages, University of Moratuwa",
      year: "October 2025",
      credentialId: "ELSE/16/SAE/213",
      verifyUrl: "#",
      skillsGained: "Final Grade: Credit • Workplace & Professional Communication"
    },
    {
      title: "Diploma in Graphic Design Course",
      issuer: "Oracle Academy & SLT Mobitel e-Siphala",
      year: "April 2025",
      credentialId: "SLT/DGD/2129",
      verifyUrl: "#",
      skillsGained: "Graphic Design, Adobe Photoshop & Visual Composition"
    },
    {
      title: "Certificate in Information Technology (Graphic Designing)",
      issuer: "TECHNEE Navodaya Higher Education Institute",
      year: "October 2024",
      credentialId: "Reg No: 1577",
      verifyUrl: "#",
      skillsGained: "Grade: A • Information Technology & Graphic Designing"
    },
    {
      title: "Diploma in Microsoft Office Course",
      issuer: "Oracle Academy & SLT Mobitel e-Siphala",
      year: "April 2025",
      credentialId: "SLT/SMO/01720",
      verifyUrl: "#",
      skillsGained: "Office Suite Productivity & Technical Documentation"
    }
  ],

  githubShowcase: {
    username: "RaviduMadusanka",
    profileUrl: "https://github.com/RaviduMadusanka",
    pinnedRepos: [
      {
        name: "Luxe_Walk",
        description: "Android shoe shopping application featuring product browsing, cart, checkout, order history, Firebase, SQLite, PayHere & Google Maps.",
        language: "Java",
        tag: "Android App",
        url: "https://github.com/RaviduMadusanka/Luxe_Walk"
      },
      {
        name: "BD_APP",
        description: "Insurance customer & birthday reminder Android app built with Kotlin and Supabase to manage policies, family members & due-date reminders.",
        language: "Kotlin",
        tag: "Android App",
        url: "https://github.com/RaviduMadusanka/BD_APP"
      },
      {
        name: "TechMart",
        description: "Enterprise-style e-commerce platform developed with a multi-tier Jakarta EE architecture, Payara Server, PostgreSQL & JMS messaging.",
        language: "Java",
        tag: "Jakarta EE",
        url: "https://github.com/RaviduMadusanka/TechMart"
      },
      {
        name: "supplychain",
        description: "Modular Global Supply Chain Management System structured into Maven Core, EJB, Web & EAR modules with Jakarta EE 9.1 and PostgreSQL.",
        language: "Java",
        tag: "Maven Multi-Module",
        url: "https://github.com/RaviduMadusanka/supplychain"
      }
    ]
  }
};
