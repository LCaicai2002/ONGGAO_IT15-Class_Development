const subjects = [
  
  {
    id: 1,
    code: "GE 6",
    title: "RIZAL'S LIFE AND WORKS",
    units: 3.0,
    year: 1,
    semester: "1st Semester",
    program: "BSIT",
    prerequisites: [],
    corequisites: [],
    description: "Life and works of Jose Rizal."
  },
  {
    id: 2,
    code: "GPE 2",
    title: "FITNESS EXERCISES",
    units: 2.0,
    year: 1,
    semester: "2nd Semester",
    program: "BSIT",
    prerequisites: [],
    corequisites: [],
    description: "Physical fitness exercises for health and wellness."
  },

  
  {
    id: 3,
    code: "IT 3/L",
    title: "NETWORKING 1",
    units: 3.0,
    year: 2,
    semester: "1st Semester",
    program: "BSIT",
    prerequisites: [],
    corequisites: [],
    description: "Introduction to computer networks and networking fundamentals."
  },
  {
    id: 4,
    code: "IT 7/L",
    title: "INTRODUCTION TO HUMAN COMPUTER INTERACTION",
    units: 3.0,
    year: 2,
    semester: "2nd Semester",
    program: "BSIT",
    prerequisites: ["IT 3/L"],
    corequisites: [],
    description: "Study of human interaction with computers and usability principles."
  },

  
  {
    id: 5,
    code: "IT 14/L",
    title: "PROFESSIONAL TRACK FOR IT 5",
    units: 3.0,
    year: 3,
    semester: "1st Semester",
    program: "BSIT",
    prerequisites: ["IT 7/L"],
    corequisites: [],
    description: "Professional track course for IT specialization."
  },
  {
    id: 6,
    code: "PHYS 102/L",
    title: "COLLEGE PHYSICS 2",
    units: 4.0,
    year: 3,
    semester: "2nd Semester",
    program: "BSIT",
    prerequisites: [],
    corequisites: [],
    description: "Continuation of College Physics 1, covering mechanics, electricity, and magnetism."
  },

  
  {
    id: 7,
    code: "IT 24/L",
    title: "CAPSTONE PROJECT 2",
    units: 6.0,
    year: 4,
    semester: "1st Semester",
    program: "BSIT",
    prerequisites: ["IT 14/L", "PHYS 102/L"],
    corequisites: [],
    description: "Second part of the Capstone Project, implementing final IT solutions."
  },
  {
    id: 8,
    code: "IT 25",
    title: "PRACTICUM",
    units: 9.0,
    year: 4,
    semester: "2nd Semester",
    program: "BSIT",
    prerequisites: ["IT 24/L"],
    corequisites: [],
    description: "Industry internship/practicum to gain real-world IT experience."
  },

  
  
  {
    id: 12,
    code: "CS101",
    title: "Computer Science Fundamentals",
    units: 3,
    year: 1,
    semester: "1st Semester",
    program: "BSCS",
    prerequisites: [],
    corequisites: [],
    description: "Introduction to theoretical foundations of computing."
  },
  {
    id: 13,
    code: "CS102",
    title: "Programming Basics",
    units: 4,
    year: 1,
    semester: "2nd Semester",
    program: "BSCS",
    prerequisites: ["CS101"],
    corequisites: [],
    description: "Hands-on introduction to coding and algorithms."
  },


  {
    id: 14,
    code: "CS201",
    title: "Algorithms & Complexity",
    units: 3,
    year: 2,
    semester: "1st Semester",
    program: "BSCS",
    prerequisites: ["CS101"],
    corequisites: [],
    description: "Study of algorithm efficiency and complexity analysis."
  },
  {
    id: 15,
    code: "OSYS",
    title: "Operating Systems",
    units: 3,
    year: 2,
    semester: "2nd Semester",
    program: "BSCS",
    prerequisites: ["DATASTR"],
    corequisites: [],
    description: "Design and function of modern operating systems."
  },

  
  {
    id: 16,
    code: "COMPORG",
    title: "Computer Organization",
    units: 3,
    year: 3,
    semester: "1st Semester",
    program: "BSCS",
    prerequisites: ["CS101"],
    corequisites: [],
    description: "Low‑level design and architecture of computing systems."
  },
  {
    id: 17,
    code: "SOFTENG",
    title: "Software Engineering",
    units: 3,
    year: 3,
    semester: "2nd Semester",
    program: "BSCS",
    prerequisites: ["CS102"],
    corequisites: [],
    description: "Software development methodologies and project management."
  },

  {
    id: 18,
    code: "CS401",
    title: "Capstone Project",
    units: 4,
    year: 4,
    semester: "1st Semester",
    program: "BSCS",
    prerequisites: ["COMPORG", "SOFTENG"],
    corequisites: [],
    description: "Final project applying all CS concepts."
  }
];

export default subjects;