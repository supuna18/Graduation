// ============================================
// RashmiOS - Centralized Configuration
// Easy 2-minute customization point
// ============================================

export const rashmiData = {
  // Personal Information
  name: "Rashmi Lakshitha",
  celebration: "IMBS Graduation Day 🎓",
  
  // Education & Career
  currentEducation: {
    year: "Final Year (4th Year)",
    degree: "BBA (Hons.) in Logistics & Supply Chain Management",
    institution: "SLIIT Business School"
  },
  
  workExperience: {
    role: "Data Analyst Intern",
    company: "Ascent Business Solutions"
  },
  
  school: "Kegalle Balika Vidyalaya",
  
  // Photos for Gallery (Add your photos to /public/photos/)
  photos: [
    {
      id: 1,
      src: "/photos/one.jpg",
      caption: "Beautiful memories from the Dockerfest journey",
      date: "2026"
    },
    {
      id: 2,
      src: "/photos/two.jpg",
      caption: "Celebrating Internship milestones together",
      date: "2026"
    },
    {
      id: 3,
      src: "/photos/three.jpeg",
      caption: "Looking lovely in professional",
      date: "2025"
    },
    {
      id: 4,
      src: "/photos/four.jpeg",
      caption: "Special Birthday moments captured",
      date: "2024"
    },
    {
      id: 5,
      src: "/photos/five.jpeg",
      caption: "Memories to treasure",
      date: "2024"
    }
  ],
  
  // Heartfelt Letter Content
  letter: {
    title: "For Rashmi Lakshitha",
    content: `Dear Rashmi,

Today marks an incredible milestone in your journey – your IMBS Graduation! As you stand at this moment of achievement, I want you to know how incredibly proud I am of everything you've accomplished.

From your foundational years at Kegalle Balika Vidyalaya, where your brilliance first began to shine, to your remarkable journey through SLIIT Business School, you've consistently demonstrated excellence, resilience, and dedication.

Your time as a Data Analyst Intern at Ascent Business Solutions showed your ability to turn complex data into clarity and insight. Now, as you complete your BBA (Hons.) specializing in Logistics & Supply Chain Management, you're not just earning a degree – you're stepping into a future filled with limitless possibilities.

Your 4th year has been a testament to your strength, determination, and unwavering commitment to excellence. You've navigated every challenge with grace and emerged stronger each time.

As you celebrate this graduation day, remember that this is not an ending, but a beautiful new beginning. The skills you've mastered, the knowledge you've gained, and the person you've become will carry you forward to even greater heights.

Here's to you, Rashmi – to your brilliant mind, your kind heart, and your unstoppable spirit. The world of logistics and supply chain management is lucky to have you, and I can't wait to see all the amazing things you'll achieve.

Congratulations on your graduation! Today, we celebrate you! 🎓✨

With all my pride and love,`,
    signature: "Your Biggest Supporter"
  },
  
  // Music Player (Add your music file to /public/music/)
  music: {
    enabled: true, // Set to false if no music file yet
    src: "/music/Edsheeran_-_Shape_Of_You_(mp3.pm).mp3",
    title: "Shape of You",
    artist: "Ed Sheeran"
  },
  
  // Gift Voucher Details
  giftVoucher: {
    title: "Graduation Celebration Gift",
    description: "A special gift to celebrate your incredible achievement",
    amount: "To be revealed on claiming! 🎁",
    validUntil: "Your choice!",
    message: "This voucher represents a celebration of your hard work and success. Use it for something special that brings you joy!"
  },
  
  // Milestone Timeline
  milestones: [
    {
      id: 1,
      title: "Kegalle Balika Vidyalaya",
      description: "Where the foundation & brilliance began",
      icon: "School",
      color: "rose"
    },
    {
      id: 2,
      title: "SLIIT Business School",
      description: "4th Year BBA (Hons.) – Logistics & Supply Chain Management",
      icon: "GraduationCap",
      color: "champagne"
    },
    {
      id: 3,
      title: "Ascent Business Solutions",
      description: "Data Analyst Intern – Turning complex data into clarity",
      icon: "BarChart3",
      color: "blue"
    },
    {
      id: 4,
      title: "IMBS Graduation (Today!)",
      description: "Milestone Unlocked – Celebrating Excellence & New Beginnings",
      icon: "Trophy",
      color: "gold",
      highlighted: true
    }
  ],
  
  // Analytics Dashboard (Data Analyst Easter Egg)
  analytics: [
    { label: "Resilience", value: 100, color: "rose" },
    { label: "Supply Chain Mastery", value: 100, color: "champagne" },
    { label: "Data-Driven Brilliance", value: 99.9, color: "blue" },
    { label: "Pride Level", value: "∞", color: "gold" }
  ],
  
  // Exam Stress Recycle Bin Items
  recycleItems: [
    { name: "Supply_Chain_CaseStudies.zip", size: "247 MB", type: "Archive" },
    { name: "Late_Night_Assignments.pdf", size: "89 MB", type: "Document" },
    { name: "Viva_Panic.exe", size: "156 MB", type: "Application" },
    { name: "Group_Project_Drama.docx", size: "45 MB", type: "Document" },
    { name: "Exam_Anxiety.tmp", size: "12 MB", type: "Temporary File" }
  ]
};
