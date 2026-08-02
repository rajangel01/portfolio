const projectDetails = {
  1: {
    overview:
      "Developed a full-stack online examination platform for GATE Computer Science aspirants featuring secure authentication, real-time test interface, automatic evaluation, detailed analytics, leaderboard, test history, and daily automated tests. Designed scalable REST APIs, optimized MongoDB data models, and built an intuitive responsive user interface.",
    highlights: [
        "Designed and developed a full-stack AI-powered GATE CSE Test Series platform from scratch.",
        "Built responsive frontend using React.js and Bootstrap.",
        "Developed REST APIs using Node.js, Express.js, and MongoDB.",
        "Designed MongoDB database schema for users, tests, questions, and test history.",
        "Implemented secure authentication and authorization (OTP/Login).",
        "Developed a complete online test engine supporting MCQ, MSQ, and NAT question types.",
        "Implemented automatic test submission and result generation.",
        "Built performance analytics including: Score, Accuracy, Correct/Wrong/Unattempted Questions, Time Taken, Test History",
        "Developed leaderboard generation based on user performance.",
        "Implemented scheduled daily test generation using Cron Jobs.",
        "Managed project architecture, deployment, and version control using Git & GitHub.",
        "Coordinated with the marketing team for product launch and user growth.",
      
      "Hosted the project with the intent to learn real deployment steps and share the platform with other students.",
    ],
    live:"https://gateprocs.netlify.app",
    github:"https://res.cloudinary.com/drpeeigze/image/upload/v1779894490/testfrontimage_ymyr6q.png",
    tech: ["MERN Stack", "React", "Node.js", "Express", "MongoDB", "REST APIs","Bootstrap", "Git/GitHub", "OTP Authentication", "Cron Job"],
    future:
      "Next improvements: add advanced analytics dashboards, question-level insights, and role-based user experiences for teachers/admins. AI-powered personalized study recommendations, Adaptive test generation based on user weaknesses, Topic-wise progress tracking and analytics dashboard, Peer comparison and advanced leaderboards, Discussion forum for each question, Doubt-solving with AI assistance, Email notifications and performance reports.",
  },
  2: {
    overview:
      "A secure digital voting system that combines blockchain-style immutability with biometric verification. The focus is on ensuring that votes remain tamper-proof while only authorized users can cast a single vote.",
    highlights: [
      "Designed an end-to-end voting process (registration → authentication → vote submission → verification).",
      "Used biometric verification as a gatekeeper to reduce unauthorized voting.",
      "Emphasized integrity and transparency by making vote records hard to alter.",
    ],
    tech: ["Blockchain Concepts", "Biometric Auth", "Security Patterns", "MERN Style Architecture"],
    future:
      "Next improvements: add audit trails, stronger consensus/verification modeling, and a clearer admin verification panel.",
  },
  3: {
    overview:
      "A Library Management System to automate day-to-day operations like book search, issue/return handling, and inventory management. It helps reduce manual tracking and provides a structured workflow for both users and admins.",
    highlights: [
      "Implemented CRUD features for books, users, and admin-managed records.",
      "Created workflows for issuing and returning books with inventory updates.",
      "Built with a clean MERN approach to manage data efficiently and reliably.",
    ],
    tech: ["MERN Stack", "MongoDB", "CRUD", "Authentication", "REST APIs"],
    future:
      "Next improvements: add barcode/QR support, due-date reminders, and better search/filter capabilities.",
  },
};

export default projectDetails;

