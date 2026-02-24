const programs = [
  {
    id: 1,
    code: "BSIT",
    name: "Bachelor of Science in Information Technology",
    description: "A program focusing on computing, programming, and IT systems.",
    type: "Bachelor's",
    duration: "4 years",
    totalUnits: 120,
    status: "active",
    yearLevels: {
      "1st Year": ["IT101 - Intro to Computing", "MATH101 - College Algebra"],
      "2nd Year": ["IT201 - Data Structures", "IT202 - Networking Fundamentals"],
      "3rd Year": ["IT301 - Database Systems", "IT302 - Web Development"],
      "4th Year": ["IT401 - Capstone Project", "IT402 - IT Security"]
    }
  },
  {
    id: 2,
    code: "BSCS",
    name: "Bachelor of Science in Computer Science",
    description: "A program focusing on programming, algorithms, and software development.",
    type: "Bachelor's",
    duration: "4 years",
    totalUnits: 124,
    status: "under review",
    yearLevels: {
      "1st Year": ["CS101 - Computer Science Basics", "MATH101 - College Algebra"],
      "2nd Year": ["CS201 - Algorithms", "CS202 - Data Structures"],
      "3rd Year": ["CS301 - Operating Systems", "CS302 - Software Engineering"],
      "4th Year": ["CS401 - Capstone Project", "CS402 - Advanced Programming"]
    }
  }
];

export default programs;