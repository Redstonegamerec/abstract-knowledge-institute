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
  googleRating: "5.0",
  googleReviewSummary: "5.0 Google reviews from students and parents",
  demoSeatFee: "₹5",
  demoSeatNote: "₹5 is only for demo seat confirmation. It is not the course fee.",
  paymentNote: "Online fees payment is accepted after counselling and confirmation.",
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
  { value: "1st-10th", label: "All subjects" },
  { value: "PCM/PCMB", label: "Science stream" },
  { value: "Commerce", label: "11th-12th" },
  { value: "CUET", label: "Entrance support" },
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
    title: "Foundation clarity",
    label: "Class 1st to 10th",
    text: "School syllabus, homework support, basics strengthening and weekly tests.",
    courseId: "classes-1-10",
  },
  {
    title: "Science streams",
    label: "11th-12th PCM / PCMB",
    text: "Physics, Chemistry, Maths and Biology support with board-focused practice.",
    courseId: "pcm-11-12",
  },
  {
    title: "Commerce and entrance goals",
    label: "Commerce + CUET",
    text: "Accountancy, Business Studies, Economics, CUET practice and exam strategy.",
    courseId: "commerce-11-12",
  },
  {
    title: "Graduation support",
    label: "BCA, BBA, B.Com",
    text: "College-level support with notes, exam writing practice and revision planning.",
    courseId: "graduation",
  },
  {
    title: "Measured progress",
    label: "Tests + revision",
    text: "Weekly evaluation, PYQs, doubt clearing and parent-visible progress tracking.",
    courseId: "cuet",
  },
];

export const courses = [
  {
    id: "classes-1-10",
    title: "1st-10th Classes",
    shortTitle: "1st-10th",
    eyebrow: "School foundation",
    description:
      "All-subject school coaching for Class 1st to 10th with basics strengthening, homework support and regular tests.",
    subjects: ["All Subjects", "Maths", "Science", "English", "Social Science"],
    bestFor: "Students from Class 1st to 10th who need steady school support, stronger basics and patient doubt solving.",
    benefits: [
      "All-subject school syllabus support",
      "Homework and classwork guidance",
      "Concept clarity",
      "Personal attention",
      "Weekly tests and revision",
      "Confidence building for weak topics",
    ],
    approach:
      "Every topic is taught in a simple sequence: explain the concept, practice school-style questions, clear doubts, revise and test weekly.",
    notes: "Best for parents looking for reliable Class 1st to 10th coaching in Geeta Colony with regular feedback.",
  },
  {
    id: "pcm-11-12",
    title: "11th-12th PCM Coaching",
    shortTitle: "11th-12th PCM",
    eyebrow: "Science stream",
    description:
      "Physics, Chemistry and Mathematics coaching for Class 11th and 12th with board-focused practice and doubt support.",
    subjects: ["Physics", "Chemistry", "Mathematics", "PYQs", "Weekly Tests"],
    bestFor: "Class 11th and 12th PCM students who need concept clarity, numerical practice and board exam preparation.",
    benefits: [
      "Physics, Chemistry and Maths clarity",
      "Numerical practice and formula recall",
      "Board-style question practice",
      "Notes and PYQs",
      "Weekly evaluation",
    ],
    approach:
      "Classes combine concept explanation, worked examples, numerical drills, board-pattern questions and compact test feedback.",
    notes: "WhatsApp enquiry opens with 11th-12th PCM selected so counselling starts with the right stream.",
  },
  {
    id: "pcmb-11-12",
    title: "11th-12th PCMB Coaching",
    shortTitle: "11th-12th PCMB",
    eyebrow: "Science + Biology",
    description:
      "Balanced Physics, Chemistry, Mathematics and Biology coaching for Class 11th and 12th students.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "Revision Plan"],
    bestFor: "PCMB students who need a planned rhythm across four subjects without losing personal attention.",
    benefits: [
      "Balanced support across PCM and Biology",
      "Topic-wise revision",
      "Notes and test support",
      "Doubt sessions",
      "Board-focused preparation",
    ],
    approach:
      "A weekly plan keeps Maths, Science and Biology moving together with topic explanation, practice and revision checks.",
    notes: "Useful for students who need both Maths confidence and Biology revision discipline.",
  },
  {
    id: "commerce-11-12",
    title: "11th-12th Commerce Coaching",
    shortTitle: "Commerce",
    eyebrow: "Commerce stream",
    description:
      "Accountancy, Business Studies, Economics and Maths support for Class 11th and 12th Commerce students.",
    subjects: ["Accountancy", "Business Studies", "Economics", "Mathematics", "Answer Writing"],
    bestFor: "Commerce students who need practical examples, accounts practice and board-focused written preparation.",
    benefits: [
      "Accountancy practice",
      "Business Studies and Economics clarity",
      "Chapter-wise tests",
      "Case-based question practice",
      "Board answer-writing support",
    ],
    approach:
      "Commerce concepts are explained through examples, then strengthened with written practice, case questions and regular tests.",
    notes: "Designed for Class 11th and 12th Commerce students in Geeta Colony who need steady board preparation.",
  },
  {
    id: "cuet",
    title: "CUET Coaching",
    shortTitle: "CUET",
    eyebrow: "Entrance support",
    description:
      "CUET preparation support with subject revision, aptitude practice, exam strategy and timed tests.",
    subjects: ["Domain Subjects", "General Test", "English", "Aptitude", "Mock Tests"],
    bestFor: "Students preparing for CUET who want structured revision and test practice after school concepts are clear.",
    benefits: [
      "CUET-focused revision",
      "Timed mock practice",
      "Important question planning",
      "English and aptitude support",
      "Exam strategy and feedback",
    ],
    approach:
      "Preparation is built around topic revision, timed practice, error review, important questions and exam-day strategy.",
    notes: "Students can ask for CUET support along with Class 12th board preparation during counselling.",
  },
  {
    id: "graduation",
    title: "Graduation Courses",
    shortTitle: "Graduation",
    eyebrow: "College support",
    description:
      "Graduation support for BCA, BBA, B.Com, B.Com Pass and B.Com Hons with notes and exam-focused preparation.",
    subjects: ["BCA", "BBA", "B.Com", "B.Com Pass", "B.Com Hons"],
    bestFor: "Graduation students who need subject clarity, notes, exam writing practice and semester preparation.",
    benefits: ["Semester preparation", "Notes support", "Exam writing practice", "Concept clarity", "Revision planning"],
    approach:
      "College topics are simplified first, then practiced through examples, exam-style questions and targeted revision notes.",
    notes: "Choose a graduation option below so WhatsApp enquiry includes the selected course.",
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
