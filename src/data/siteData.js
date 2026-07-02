export const business = {
  name: "Abstract Knowledge Institute",
  owner: "Bhawna Arora",
  phone: "9654393965",
  phoneDisplay: "96543 93965",
  tel: "+919654393965",
  whatsapp: "919654393965",
  address: "Ground Floor, Geeta Colony, 2/95, Block 2, Geeta Colony, New Delhi, Delhi, 110031",
  timings: "11 AM to 9 PM",
  sunday: "Sunday Closed",
  instagramHandle: "abstractknowledge_bhawnaarora",
  instagram: "https://www.instagram.com/abstractknowledge_bhawnaarora/",
  youtube: "https://www.youtube.com/@bhawna0403",
  mapQuery:
    "Ground Floor, Geeta Colony, 2/95, Block 2, Geeta Colony, New Delhi, Delhi, 110031",
};

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Courses", path: "/courses" },
  { label: "Results", path: "/results-achievements" },
  { label: "Faculty", path: "/faculty" },
  { label: "Facilities", path: "/facilities" },
  { label: "Contact", path: "/contact" },
];

export const trustHighlights = [
  "Weekly Tests",
  "Notes + PYQs",
  "Smartboard Classes",
  "AC Classrooms",
  "Doubt Sessions",
];

export const homeStats = [
  { value: "1st-12th", label: "School coaching" },
  { value: "BCA/BBA", label: "Graduation support" },
  { value: "Weekly", label: "Evaluation rhythm" },
  { value: "1:1", label: "Doubt attention" },
];

export const whyTrust = [
  {
    title: "Personal attention, not crowd teaching",
    text: "Har student par personal attention, so doubts are noticed early and learning feels less stressful.",
  },
  {
    title: "Concept clarity first",
    text: "Students learn the why behind formulas, formats and methods before moving into exam speed.",
  },
  {
    title: "Weekly performance tracking",
    text: "Weekly tests se regular performance tracking keeps progress visible for students and parents.",
  },
  {
    title: "Notes aur PYQs included",
    text: "Focused notes, previous-year questions and revision support keep preparation practical.",
  },
];

export const learningJourney = [
  {
    title: "Foundation Classes",
    label: "Class 1st to 10th",
    text: "School syllabus support, homework help, basics strengthening and regular tests.",
    courseId: "foundation",
  },
  {
    title: "Senior Secondary",
    label: "Class 11th & 12th",
    text: "PCM, PCMB and Commerce preparation with board-focused practice and doubt sessions.",
    courseId: "senior-secondary",
  },
  {
    title: "Graduation",
    label: "BCA, BBA, B.Com",
    text: "Exam-oriented support for management, commerce, accounts and computer fundamentals.",
    courseId: "graduation",
  },
  {
    title: "Home Tuition",
    label: "Personal learning",
    text: "One-to-one support for school and selected senior classes, subject to availability.",
    courseId: "home-tuition",
  },
  {
    title: "Results",
    label: "Tests + revision",
    text: "Regular evaluation, PYQs and revision batches help students stay exam ready.",
    courseId: "revision",
  },
];

export const courses = [
  {
    id: "foundation",
    title: "Class 1st to 10th - All Subjects",
    shortTitle: "Foundation Classes",
    eyebrow: "Foundation learning",
    description:
      "School syllabus support with concept clarity, homework help, doubt solving and regular tests.",
    subjects: ["All school subjects", "Maths", "Science", "English", "Social Science"],
    bestFor: "CBSE school students from Class 1st to 10th who need steady academic support.",
    benefits: [
      "Foundation learning",
      "School syllabus support",
      "Concept clarity",
      "Homework support",
      "Regular tests",
      "Personal attention",
      "Doubt solving",
    ],
    approach:
      "Students learn in a structured rhythm: school topic explanation, guided practice, homework support, doubt solving and weekly test review.",
    notes: "Regular tests and personal attention are included. Notes are provided where useful for revision.",
  },
  {
    id: "senior-secondary",
    title: "Class 11th & 12th",
    shortTitle: "Senior Secondary",
    eyebrow: "Boards + concepts",
    description:
      "Selectable PCM, PCMB and Commerce support for board-focused preparation and regular evaluation.",
    subjects: ["PCM", "PCMB", "Commerce"],
    bestFor: "Class 11th and 12th students who need board preparation with consistent doubt support.",
    benefits: ["Board preparation", "Concept clarity", "Chapter-wise tests", "PYQs and notes"],
    approach:
      "Classes combine topic explanation, numerical or case-based practice, board-style questions and weekly performance checks.",
    notes: "Choose PCM, PCMB or Commerce inside the popup for detailed subjects and method.",
    options: [
      {
        label: "PCM",
        intro: "Physics, Chemistry and Mathematics with board-focused preparation.",
        subjects: ["Physics", "Chemistry", "Mathematics"],
        bestFor: "Students preparing for school exams and board-level PCM performance.",
        benefits: ["Board-focused preparation", "Concept clarity", "Numericals practice", "PYQs and notes", "Weekly evaluation"],
        approach:
          "Concept explanation is paired with numerical practice, formula recall, PYQs and weekly evaluation.",
      },
      {
        label: "PCMB",
        intro: "Physics, Chemistry, Mathematics and Biology with regular revision support.",
        subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
        bestFor: "Students who need balanced support across Maths, Science and Biology-heavy revision.",
        benefits: ["Regular revision", "Notes and test support", "Doubt sessions", "Topic-wise practice"],
        approach:
          "A planned schedule keeps all four subjects moving with notes, tests, revision and doubt clearing.",
      },
      {
        label: "Commerce",
        intro: "Accountancy, Business Studies, Economics and Mathematics where applicable.",
        subjects: ["Accountancy", "Business Studies", "Economics", "Mathematics where applicable"],
        bestFor: "Commerce students who need board preparation and practical concept clarity.",
        benefits: ["Board preparation", "Chapter-wise tests", "Practical examples", "Regular performance tracking"],
        approach:
          "Business and accounts concepts are explained through practical examples, written practice and chapter-wise tests.",
      },
    ],
  },
  {
    id: "graduation",
    title: "Graduation Courses",
    shortTitle: "Graduation Support",
    eyebrow: "College support",
    description:
      "BCA, BBA, B.Com, B.Com Pass and B.Com Hons support with notes and exam-focused preparation.",
    subjects: ["BCA", "BBA", "B.Com", "B.Com Pass", "B.Com Hons"],
    bestFor: "Graduation students who need subject clarity, notes and exam-oriented preparation.",
    benefits: ["Semester preparation", "Notes support", "Exam writing practice", "Concept clarity"],
    approach:
      "Students work through syllabus topics with simple explanations, exam-style questions and targeted notes.",
    notes: "Choose a graduation option inside the popup to see subject focus.",
    options: [
      {
        label: "BCA",
        intro: "Programming basics, Mathematics support and computer fundamentals.",
        subjects: ["Programming basics", "Mathematics support", "Computer fundamentals"],
        bestFor: "BCA students who need basics and exam-oriented preparation.",
        benefits: ["Coding fundamentals", "Maths support", "Exam-oriented preparation"],
        approach:
          "Core concepts are simplified first, then practiced through examples and exam-style questions.",
      },
      {
        label: "BBA",
        intro: "Management subjects, business concepts, notes and exam preparation.",
        subjects: ["Management subjects", "Business concepts", "Notes and exam preparation"],
        bestFor: "BBA students who need theory clarity and practical business examples.",
        benefits: ["Management clarity", "Business examples", "Notes support"],
        approach:
          "Business concepts are explained with examples, structured notes and answer-writing practice.",
      },
      {
        label: "B.Com",
        intro: "Accounts, Business Law, Economics and finance basics where applicable.",
        subjects: ["Accounts", "Business Law", "Economics", "Tax / finance basics where applicable"],
        bestFor: "B.Com students who need commerce fundamentals and exam-focused support.",
        benefits: ["Accounts practice", "Law and economics support", "Exam-focused notes"],
        approach:
          "Commerce topics are broken into simple steps with practice questions and revision notes.",
      },
      {
        label: "B.Com Pass",
        intro: "Accounts, Business Law, Economics and exam-focused support.",
        subjects: ["Accounts", "Business Law", "Economics", "Tax / finance basics where applicable"],
        bestFor: "B.Com Pass students who need steady syllabus support.",
        benefits: ["Notes support", "Practice questions", "Exam preparation"],
        approach:
          "The focus stays on syllabus completion, topic clarity and practical exam preparation.",
      },
      {
        label: "B.Com Hons",
        intro: "Accounts, Business Law, Economics and advanced commerce support.",
        subjects: ["Accounts", "Business Law", "Economics", "Tax / finance basics where applicable"],
        bestFor: "B.Com Hons students who need deeper commerce and accounts preparation.",
        benefits: ["Advanced clarity", "Practice-led learning", "Exam-focused revision"],
        approach:
          "Detailed concept work is paired with notes, problem practice and revision planning.",
      },
    ],
  },
  {
    id: "home-tuition",
    title: "Home Tuition",
    shortTitle: "Home Tuition",
    eyebrow: "One-to-one support",
    description:
      "Personal home-based learning for school and selected senior classes, subject to availability.",
    subjects: ["School subjects", "Selected senior subjects", "Doubt support"],
    bestFor: "Students who need flexible, one-to-one attention at home.",
    benefits: ["Personal home-based learning", "Flexible support", "One-to-one attention", "Contact for availability"],
    approach:
      "The teacher supports the student at a more personal pace, with topic explanation, practice and regular checks.",
    notes: "Availability depends on class, subject and location. Contact the institute for confirmation.",
  },
  {
    id: "weak-student-support",
    title: "Special Classes for Weak Students",
    shortTitle: "Weak Student Support",
    eyebrow: "Confidence rebuilding",
    description:
      "Extra attention, basics strengthening, slow-paced explanations and regular performance checks.",
    subjects: ["Basics strengthening", "Doubt clearing", "Practice support"],
    bestFor: "Students who feel underconfident, have backlog topics or need patient repeated explanation.",
    benefits: [
      "Extra attention",
      "Basics strengthening",
      "Slow-paced explanation",
      "Doubt clearing",
      "Confidence building",
      "Regular performance check",
    ],
    approach:
      "The pace is adjusted to the student. Basics are rebuilt step by step before moving into school or exam-level questions.",
    notes: "Weak students ke liye special doubt support is a core part of the institute method.",
  },
  {
    id: "revision",
    title: "Doubt Sessions and Revision Batches",
    shortTitle: "Doubt & Revision Batches",
    eyebrow: "Exam-time support",
    description:
      "Revision batches for PYQ practice, important questions, topic-wise doubts and weekly tests.",
    subjects: ["PYQ practice", "Important questions", "Topic-wise doubts", "Weekly tests"],
    bestFor: "Students preparing for school tests, boards, semester exams or final revision.",
    benefits: ["Exam-time revision", "PYQ practice", "Important questions", "Weekly tests", "Topic-wise doubt clearing"],
    approach:
      "Revision is organized around high-value questions, repeated mistakes, PYQs and compact test feedback.",
    notes: "Useful before unit tests, pre-boards, final exams and graduation semester exams.",
  },
];

export const facilities = [
  {
    title: "Smartboard Classes",
    text: "Visual explanations make Maths, Science and Commerce topics easier to absorb.",
    icon: "Presentation",
  },
  {
    title: "AC Classroom",
    text: "Comfortable, focused rooms built for long study hours and consistent attention.",
    icon: "Snowflake",
  },
  {
    title: "Weekly Evaluation Tests",
    text: "Regular tests help students track performance and improve before school exams.",
    icon: "ClipboardCheck",
  },
  {
    title: "Notes and PYQs Included",
    text: "Clean notes and previous-year questions keep revision practical and exam focused.",
    icon: "BookOpenCheck",
  },
  {
    title: "Timely Course Completion",
    text: "Structured planning leaves room for revision, doubts and final exam polishing.",
    icon: "CalendarCheck",
  },
  {
    title: "Special Doubt Support",
    text: "Weak students ke liye special doubt support with patient explanation.",
    icon: "MessagesSquare",
  },
  {
    title: "Personal Attention",
    text: "Small batches keep the teacher close to every student's progress and confidence.",
    icon: "UsersRound",
  },
  {
    title: "Home Tuition Available",
    text: "Focused home support is available for selected students and subjects.",
    icon: "Home",
  },
];

export const faculty = [
  {
    name: "Bhawna Arora",
    role: "Main Teacher / Maths",
    image: "/images/bhawna-arora-founder.jpeg",
    experience: "Experience: to be updated",
    text: "Known for calm explanation, conceptual clarity and patient doubt support for school and senior secondary students.",
  },
  {
    name: "Karan Chawla",
    role: "Commerce",
    image: "",
    experience: "Experience: to be updated",
    text: "Commerce faculty focused on clear fundamentals, regular practice and exam-ready writing.",
  },
  {
    name: "Ankit Chawla",
    role: "CA / Commerce",
    image: "",
    experience: "Experience: to be updated",
    text: "CA and Commerce guidance for advanced clarity, accounts practice and graduation-level support.",
  },
  {
    name: "Faculty Placeholder 01",
    role: "Science",
    image: "",
    experience: "Replace with real teacher details",
    text: "Placeholder card for Science faculty. Replace image, subject and bio when ready.",
  },
  {
    name: "Faculty Placeholder 02",
    role: "English / SST",
    image: "",
    experience: "Replace with real teacher details",
    text: "Placeholder card for English or Social Science faculty details.",
  },
  {
    name: "Faculty Placeholder 03",
    role: "Junior Classes",
    image: "",
    experience: "Replace with real teacher details",
    text: "Placeholder card for junior-class all-subject support.",
  },
];

export const resultGallery = [
  {
    title: "Award Ceremony",
    tag: "Achievement photo",
    image: "/images/achievement-ceremony.jpeg",
    alt: "Abstract Knowledge Institute students holding certificates and trophies at an award ceremony",
  },
  {
    title: "Student Felicitation",
    tag: "Celebration photo",
    image: "/images/student-celebration-1.jpeg",
    alt: "Students of Abstract Knowledge Institute celebrating results near the institute entrance",
  },
  {
    title: "Result Celebration",
    tag: "Celebration photo",
    image: "/images/student-celebration-2.jpeg",
    alt: "Abstract Knowledge Institute students wearing garlands after achievement celebration",
  },
  {
    title: "Student Results Placeholder",
    tag: "Replace image",
    image: "",
    alt: "Placeholder for student result photo",
  },
  {
    title: "Topper Photo Placeholder",
    tag: "Replace image",
    image: "",
    alt: "Placeholder for topper photo",
  },
  {
    title: "Certificate Placeholder",
    tag: "Replace image",
    image: "",
    alt: "Placeholder for certificate photo",
  },
  {
    title: "Achievement Photo Placeholder",
    tag: "Replace image",
    image: "",
    alt: "Placeholder for achievement photo",
  },
  {
    title: "Result Sheet Placeholder",
    tag: "Replace image",
    image: "",
    alt: "Placeholder for student result sheet",
  },
];

export const testimonials = [
  {
    name: "Bhumika Sharma",
    detail: "Student review",
    quote:
      "I was struggling in Maths and had doubts in every question, but Bhawna ma'am helped me a lot.",
  },
  {
    name: "Isha Arora",
    detail: "Parent review",
    quote:
      "The teachers are very kind and supportive. Highly recommended if you are looking for your child.",
  },
  {
    name: "Parv Jain",
    detail: "Student review",
    quote:
      "Such a nice teacher. She is friendly, so students feel comfortable asking their doubts.",
  },
  {
    name: "Priyansh Arora",
    detail: "Student review",
    quote:
      "The concept clarity the teachers give is awesome. I loved the way topics are explained.",
  },
  {
    name: "Sunita Khurana",
    detail: "Parent review",
    quote:
      "Bhawna ma'am's guidance helped my daughter achieve really great marks in class 12.",
  },
  {
    name: "Manoj Kumar Gupta",
    detail: "Student review",
    quote:
      "Never thought I would love Maths, but this institute changed everything.",
  },
  {
    name: "Satinder Kaur",
    detail: "Parent review",
    quote: "Best institute specially for Maths.",
  },
  {
    name: "Gautam Nagpal",
    detail: "Local guide review",
    quote:
      "Best thing that can happen to your career. Join this coaching, specially for Maths.",
  },
];
