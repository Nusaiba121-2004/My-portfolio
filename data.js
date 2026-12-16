const PORTFOLIO = {
  name: "Abdul Jabbar Fathima Nusaiba",
  title: "Undergraduate ICT Student | Aspiring Software Developer",
  typedRoles: ["Undergraduate ICT Student", "Aspiring Software Developer", "Lifelong Learner"],
  heroIntro:
    "I am an undergraduate student at the University of Vavuniya, Faculty of Technological Studies. I am passionate about technology, programming, and software development. I enjoy learning new technologies, developing practical projects, and improving my technical skills. My goal is to become a skilled Software Developer and create useful software solutions.",

  photo: "assets/images/profile.jpeg",
  cvFile: "assets/cv/Nusaiba.pdf",

  formEndpoint: "https://formspree.io/f/xwlbblvz",
  
contact: {
  email: "ajfnusaiba2004@gmail.com",
  linkedin: "https://www.linkedin.com/in/fathima-nusaiba-408bb5452",
  github: "https://github.com/Nusaiba121-2004"
},


  about: [
    "I am an enthusiastic undergraduate ICT student with an interest in software development and computer technology. Throughout my academic journey, I have gained basic knowledge of programming, database management, computer systems, and software development.",
    "I enjoy working on practical projects, solving problems, and learning new technologies. I believe in continuous learning and improving my abilities through academic activities and hands-on experience.",
    "I am currently working towards becoming a professional Software Developer."
  ],
  infoCards: [
    { icon: "cap",   label: "Education",       value: "Undergraduate ICT Student" },
    { icon: "book",  label: "University",      value: "University of Vavuniya" },
    { icon: "code",  label: "Career Interest", value: "Software Development" },
    { icon: "globe", label: "Languages",       value: "Tamil and English" }
  ],

  
education: [
  {
    institution: "University of Vavuniya",
    lines: [
  "Faculty of Technological Studies",
  "Department of Information and Communication Technology",
],
    status: "Undergraduate Student",
    period: "2023 – Present"
  }
],
  academicPerformance: [
  {
    semester: "Level 1 – Semester 1",
    gpa: "3.77"
  },
  {
    semester: "Level 1 – Semester 2",
    gpa: "3.91"
  },
  {
    semester: "Level 2 – Semester 1",
    gpa: "3.89"
  }
],


  skillNote: "I am at a beginner level and still growing. The labels below describe my honest current level.",
  skills: [
    { group: "Programming", icon: "code", items: [
      { name: "C#", level: "Beginner", learning: true },
      { name: "Java", level: "Beginner", learning: true },
      { name: "C Programming", level: "Basic Knowledge" } ] },
    { group: "Web Technologies", icon: "globe", items: [
      { name: "HTML", level: "Basic Knowledge" },
      { name: "CSS", level: "Basic Knowledge" },
      { name: "JavaScript", level: "Beginner", learning: true } ] },
    { group: "Database", icon: "db", items: [
      { name: "SQL", level: "Beginner", learning: true },
      { name: "SQL Server", level: "Beginner" } ] },
    { group: "Tools and Software", icon: "tool", items: [
      { name: "Visual Studio", level: "Beginner" },
      { name: "Visual Studio Code", level: "Basic Knowledge" },
      { name: "Figma", level: "Beginner" },
      { name: "Git and GitHub", level: "Beginner" } ] },
    { group: "Other Knowledge", icon: "layers", items: [
      { name: "Object-Oriented Programming (OOP)", level: "Basic Knowledge" , learning: true },
      { name: "Data Structures and Algorithms", level: "Beginner" },
      { name: "Database Management Systems", level: "Basic Knowledge" , learning: true },
      { name: "Computer Networks", level: "Basic Knowledge" },
      { name: "Software Development Fundamentals", level: "Basic Knowledge" } ] }
  ],

  projects: [
    {
      id: "bookshelf",
      image: "assets/images/projects/Bookshelf Organizer.jpeg",
      title: "Smart Bookshelf Organizer",
      summary: "A system to manage and organise books, check availability and track borrowed books.",
      overview: "A Smart Bookshelf Organizer is a system designed to help users manage and organize books efficiently. It helps users find books easily, check book availability, manage borrowed books, and organize books according to categories.",
      objectives: ["Help users find books easily.", "Show whether a book is available.", "Manage borrowed books and returns.", "Organise books by category."],
      features: ["Book management", "Book categorization", "Book availability tracking", "Borrowed book management", "Return reminders"],
      technologies: [],   
      contribution: "",   
      github: "",        
      screenshots: ["assets/images/projects/bookshelf.jpeg"]    
    },
    {
     id: "research",
      image: "assets/images/projects/Research Management.jpeg",
      title: "Student Research Management System",
      summary: "A software application to manage student research projects, supervisors and progress.",
      overview: "A Student Research Management System is a software application designed to manage student research projects efficiently. It helps organize student information, research projects, supervisor details, and project progress.",
      objectives: ["Keep student and supervisor information organised.", "Manage research projects in one place.", "Track the progress of each project.", "Manage research reports."],
      features: ["Student management", "Supervisor management", "Research project management", "Progress tracking", "Report management"],
      technologies: [], contribution: "", github: "", screenshots: []
    },
    
{
 id: "student-result",
  image: "assets/images/projects/Result Management.jpeg",
  title: "Student Result Management System",
  summary: "A Java-based application designed to manage student details, subject marks, and examination results.",
  overview: "A Student Result Management System developed using Java to manage student information and examination results. The system helps calculate total marks, average marks, and grades, making result management easier and more efficient.",
  objectives: [
    "Manage student information.",
    "Record and manage subject marks.",
    "Calculate total and average marks.",
    "Generate student grades and results."
  ],
  features: [
    "Student details management",
    "Subject marks entry",
    "Automatic result calculation",
    "Grade calculation",
    "Student result management"
  ],
  technologies: ["Java", "Object-Oriented Programming"],
  contribution: "",
  github: "",
  screenshots: []
}

  ],

  learning: [
    { icon: "code",     text: "Improving C# programming" },
    { icon: "code",     text: "Learning Java programming" },
    { icon: "db",       text: "Practising SQL and database management" },
    { icon: "layers",   text: "Understanding Data Structures and Algorithms" },
    { icon: "globe",    text: "Improving web development skills" },
    { icon: "terminal", text: "Learning software development techniques" }
  ],

  activities: [],

  languages: ["Tamil", "English"],

  nav: [["home","Home"],["about","About"],["education","Education"],["academic", "Academic Performance"],["skills","Skills"],["projects","Projects"],["learning","Learning"],["activities","Activities"],["contact","Contact"]]
};
