// Import media assets from shared repository
import slide1Video from '@assets/slides/1.mp4';
import slide2Img from '@assets/photos/play-area.webp';
import slide3Img from '@assets/slides/3.webp';
import slide4Img from '@assets/photos/trophy-winners.webp';
import slide5Img from '@assets/slides/5.webp';
import principalImg from '@assets/photos/principal-rupa-tyagi.webp';
import directorImg from '@assets/photos/director.webp';
import exteriorImg from '@assets/Radha Krishna Public School Exterior.webp';
import admissionsStudentsImg from '@assets/photos/students-smiling.webp';
import logoImg from '@assets/logo.jpg';
import topper_anusha_pandey from '@assets/toppers/anusha-pandey.webp';
import topper_vidhi_gaur from '@assets/toppers/vidhi-gaur.webp';
import topper_pranav_pratap_singh from '@assets/toppers/pranav-pratap-singh.webp';
import topper_himani_bhardwaj from '@assets/toppers/himani-bhardwaj.webp';
import topper_aryan_yadav from '@assets/toppers/aryan-yadav.webp';
import topper_ashu_sharma from '@assets/toppers/ashu-sharma.webp';

export const SCHOOL_INFO = {
  name: "Radha Krishna Public School",
  tagline: "Quality Education for All",
  founded: "2004",
  yearsOfExcellence: "20+",
  affiliation: "Affiliated to CBSE, New Delhi (Affiliation Code: 2132212 / 2130572)",
  principal: "Dr. Rupa Tyagi",
  director: "Dr. Satish Yadav",
  campusAddresses: [
    {
      label: "Main Campus",
      address: "NH-9, Lal Kuan, Ghaziabad, Uttar Pradesh 201001"
    },
    {
      label: "City Wing",
      address: "Sector-11, Pratap Vihar, Ghaziabad, Uttar Pradesh 201009"
    }
  ],
  phones: ["9810624925", "9315099591", "9310300600", "+91 9718080400"],
  email: "rkps.gzb@gmail.com",
  socials: {
    facebook: "https://facebook.com/rkpsgzb",
    instagram: "https://instagram.com/rkpsgzb",
    youtube: "https://youtube.com/@rkpsgzb",
    linkedin: "https://linkedin.com/school/rkpsgzb"
  }
};

export const HERO_SLIDES = [
  {
    type: "video",
    src: slide1Video,
    title: "EDUCATION FOR ALL",
    kicker: "RADHA KRISHNA PUBLIC SCHOOL",
    subtitle: "A CBSE-affiliated school in Ghaziabad for Nursery to Class X, where every child gets personal attention.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide2Img,
    title: "CARE FOR EVERY CHILD",
    kicker: "VALUES FIRST",
    subtitle: "Caring teachers who know each child, guide them closely, and help them do their best.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide3Img,
    title: "LOVE, JOY, FAITH",
    kicker: "ALL-ROUND DEVELOPMENT",
    subtitle: "Strong academics alongside sports, music, dance, art, and good values.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide4Img,
    title: "20+ YEARS IN GHAZIABAD",
    kicker: "SINCE 2004",
    subtitle: "Over twenty years of strong CBSE board results and students who go on to do well.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  }
];

export const CORE_PILLARS = [
  {
    title: "QUALITY LEARNING",
    badge: "ACADEMICS",
    desc: "CBSE teaching that builds clear concepts and thinking skills, in a calm, stress-free classroom."
  },
  {
    title: "EVERY CHILD VALUED",
    badge: "CARE FOR EVERY CHILD",
    desc: "A friendly school where teachers know every student and give individual attention, building confidence and good values."
  },
  {
    title: "BEYOND THE CLASSROOM",
    badge: "ACTIVITIES",
    desc: "Sports, yoga, music, dance, art and craft, abacus, and Vedic maths are part of school life, alongside regular studies."
  }
];

export const WHY_CHOOSE_TABS = [
  {
    id: "HISTORY",
    tabLabel: "History",
    tag: "DIRECTOR",
    person: { name: SCHOOL_INFO.director, role: "Founder & Managing Director" },
    kicker: "OUR HISTORY",
    title: "SERVING GHAZIABAD SINCE 2004",
    desc: "Radha Krishna Public School was founded in 2004 and is affiliated to the Central Board of Secondary Education (CBSE), New Delhi. It has grown steadily with the families of Ghaziabad.",
    image: directorImg,
    imagePosition: "50% 28%",
    stats: [
      { num: "2004", label: "Year Founded", icon: "Calendar" },
      { num: "100%", label: "CBSE Board Pass Record", icon: "CheckCircle2" },
      { num: "CBSE", label: "Affiliation #2132212 / 2130572", icon: "ShieldCheck" },
      { num: "20+", label: "Years in Education", icon: "Award" }
    ]
  },
  {
    id: "EDUCATORS",
    tabLabel: "Educators",
    tag: "PRINCIPAL",
    person: { name: SCHOOL_INFO.principal, role: "Principal" },
    kicker: "OUR EDUCATORS",
    title: "EXPERIENCED, CARING TEACHERS",
    desc: "Led by Principal Dr. Rupa Tyagi, our teachers look after each child's studies and well-being, with close classroom guidance and regular training.",
    image: principalImg, // poster shown until the video loads
    video: "/videos/lv_0_20261013064420.mp4",
    imagePosition: "50% 28%",
    stats: [
      { num: "100+", label: "Teachers", icon: "GraduationCap" },
      { num: "8.5", label: "Average Years of Experience", icon: "Clock" },
      { num: "85%", label: "Post-Graduate Qualified", icon: "Award" },
      { num: "50+", label: "Annual Training Sessions", icon: "Users" }
    ]
  },
  {
    id: "COMMUNITY",
    tabLabel: "Community",
    tag: "COMMUNITY",
    kicker: "OUR COMMUNITY",
    title: "A SCHOOL FAMILIES TRUST",
    desc: "Since 2004, RKPS has served families in Lal Kuan, Pratap Vihar, and across Ghaziabad. Parents and teachers stay in close touch through regular meetings and school events.",
    image: admissionsStudentsImg,
    stats: [
      { num: "15,000+", label: "Alumni", icon: "GraduationCap" },
      { num: "2,000+", label: "Active Families", icon: "Users" },
      { num: "200+", label: "Parent Volunteers", icon: "Heart" },
      { num: "40+", label: "Annual Celebrations", icon: "Sparkles" }
    ]
  },
  {
    id: "FACILITIES",
    tabLabel: "Facilities",
    tag: "FACILITIES",
    kicker: "OUR CAMPUS",
    title: "SPACES BUILT FOR LEARNING",
    desc: "Smart classrooms, science and computer labs, a well-stocked library, sports grounds, a yoga room, and activity rooms.",
    image: exteriorImg,
    stats: [
      { num: "11", label: "Facility Areas", icon: "Building2" },
      { num: "20,000+", label: "Library Books", icon: "BookOpen" },
      { num: "5", label: "Science & STEM Labs", icon: "Microscope" },
      { num: "4", label: "Sports Areas", icon: "Trophy" }
    ]
  },
  {
    id: "STUDENTS",
    tabLabel: "Students",
    tag: "STUDENTS",
    kicker: "OUR STUDENTS",
    title: "A FULL STUDENT LIFE",
    desc: "Students from Nursery to Class X study the full CBSE curriculum and take part in sports, martial arts, abacus, Vedic maths, music, and dance.",
    image: slide3Img,
    stats: [
      { num: "13", label: "Classes (Nursery to Class X)", icon: "BookOpen" },
      { num: "2,500+", label: "Students", icon: "Users" },
      { num: "4", label: "Houses", icon: "Shield" },
      { num: "30+", label: "Co-Curricular Activities", icon: "Trophy" }
    ]
  }
];

export const LEARNING_STAGES = [
  {
    id: "pre-primary",
    label: "Pre Primary",
    stageName: "Pre Primary Years",
    ageRange: "Nursery, LKG & UKG • Ages 3–5",
    desc: "A gentle first step into school. Children learn early language, phonics, numbers, and social skills through play, in a safe, well-supervised setting.",
    btnText: "LEARN MORE ABOUT PRE PRIMARY",
    image: slide5Img,
    highlights: ["Sensory Play & Motor Skills", "Play-Way Learning", "Phonics, Rhymes & Story Circles"]
  },
  {
    id: "primary",
    label: "Primary",
    stageName: "Primary School",
    ageRange: "Classes I to V • Ages 6–10",
    desc: "Strong basics in reading, writing, and maths, taught with clear routines, smart boards, and regular updates to parents.",
    btnText: "LEARN MORE ABOUT PRIMARY SCHOOL",
    image: slide2Img,
    highlights: ["Mental Maths, English & Hindi", "Environmental Studies", "Abacus & Computer Basics"]
  },
  {
    id: "middle",
    label: "Middle",
    stageName: "Middle School",
    ageRange: "Classes VI to VIII • Ages 11–13",
    desc: "Subjects go deeper and students learn to study on their own, with hands-on science lab work while teachers track each child's progress.",
    btnText: "LEARN MORE ABOUT MIDDLE SCHOOL",
    image: slide3Img,
    highlights: ["Science Lab Practicals", "Problem Solving", "Inter-House Debates & Athletics"]
  },
  {
    id: "secondary",
    label: "Secondary",
    stageName: "Secondary School",
    ageRange: "Classes IX & X • Ages 14–16",
    desc: "Focused preparation for the CBSE Class X board exams, with subject guidance, regular practice tests, and steady support from teachers.",
    btnText: "LEARN MORE ABOUT SECONDARY SCHOOL",
    image: slide4Img,
    highlights: ["Board Exam Preparation", "Regular Revision Tests", "One-to-One Teacher Guidance"]
  }
];

export const BEYOND_CLASSROOM_TABS = [
  {
    id: "co-curriculars",
    label: "Co-Curriculars",
    title: "CO-CURRICULARS",
    desc: "Activities outside the classroom build confidence and teamwork. Students take part in sports, martial arts, music, dance, and Vedic maths, and learn to work together and keep trying.",
    cta: "MORE ABOUT CO-CURRICULARS",
    primaryImage: slide4Img,
    secondaryImage: admissionsStudentsImg
  },
  {
    id: "experiential",
    label: "Experiential Learning",
    title: "EXPERIENTIAL LEARNING",
    desc: "Students learn by doing. Through the Atal Tinkering Lab, garden and nature study, planetarium visits, and field trips, they see how classroom lessons work in real life.",
    cta: "MORE ABOUT EXPERIENTIAL LEARNING",
    primaryImage: exteriorImg,
    secondaryImage: slide2Img
  },
  {
    id: "service",
    label: "Service Learning",
    title: "SERVICE LEARNING",
    desc: "Students learn to care for others and their surroundings. They take part in cleanliness drives, tree plantation, and literacy activities, and learn their duty to society.",
    cta: "MORE ABOUT SERVICE LEARNING",
    primaryImage: slide3Img,
    secondaryImage: slide5Img
  }
];

// Real RKPS results, taken from the "Subject Toppers (Xth) CBSE 2025" banner (assets/slides/3.png).
// Photos are cropped from that banner into assets/toppers/. Add a student's own words in
// `quote` only if they have actually given one; an empty quote is simply not shown.
export const ALUMNI_TOPPERS = [
  {
    id: "anusha-pandey",
    name: "ANUSHA PANDEY",
    classYear: "CBSE Class X, 2025",
    score: "98/100",
    stream: "Subject Topper",
    highlight: "Top in Science (98) & English (91)",
    tenure: "RKPS Subject Topper 2025",
    quote: "",
    story: "Anusha Pandey was the RKPS subject topper in Science and English in the CBSE Class X board examinations 2025, scoring 98/100 in Science and 91/100 in English.",
    image: topper_anusha_pandey
  },
  {
    id: "vidhi-gaur",
    name: "VIDHI GAUR",
    classYear: "CBSE Class X, 2025",
    score: "94/100",
    stream: "Subject Topper",
    highlight: "Top in Hindi",
    tenure: "RKPS Subject Topper 2025",
    quote: "",
    story: "Vidhi Gaur was the RKPS subject topper in Hindi in the CBSE Class X board examinations 2025, scoring 94/100.",
    image: topper_vidhi_gaur
  },
  {
    id: "pranav-pratap-singh",
    name: "PRANAV PRATAP SINGH",
    classYear: "CBSE Class X, 2025",
    score: "96/100",
    stream: "Subject Topper",
    highlight: "Top in Social Science",
    tenure: "RKPS Subject Topper 2025",
    quote: "",
    story: "Pranav Pratap Singh was the RKPS subject topper in Social Science in the CBSE Class X board examinations 2025, scoring 96/100.",
    image: topper_pranav_pratap_singh
  },
  {
    id: "himani-bhardwaj",
    name: "HIMANI BHARDWAJ",
    classYear: "CBSE Class X, 2025",
    score: "92/100",
    stream: "Subject Topper",
    highlight: "Top in IT / AI",
    tenure: "RKPS Subject Topper 2025",
    quote: "",
    story: "Himani Bhardwaj was the RKPS subject topper in IT / AI in the CBSE Class X board examinations 2025, scoring 92/100.",
    image: topper_himani_bhardwaj
  },
  {
    id: "aryan-yadav",
    name: "ARYAN YADAV",
    classYear: "CBSE Class X, 2025",
    score: "86/100",
    stream: "Subject Topper",
    highlight: "Top in Maths (Basic)",
    tenure: "RKPS Subject Topper 2025",
    quote: "",
    story: "Aryan Yadav was the RKPS subject topper in Mathematics (Basic) in the CBSE Class X board examinations 2025, scoring 86/100.",
    image: topper_aryan_yadav
  },
  {
    id: "ashu-sharma",
    name: "ASHU SHARMA",
    classYear: "CBSE Class X, 2025",
    score: "81/100",
    stream: "Subject Topper",
    highlight: "Top in Maths (Standard)",
    tenure: "RKPS Subject Topper 2025",
    quote: "",
    story: "Ashu Sharma was the RKPS subject topper in Mathematics (Standard) in the CBSE Class X board examinations 2025, scoring 81/100.",
    image: topper_ashu_sharma
  }
];

// Parent video reviews in /public/videos (portrait 9:16).
// TODO: add each parent's name and their child's class once confirmed.
export const PARENT_TESTIMONIALS = [
  { title: "Parent Review 01", src: "/videos/parent-review-1.mp4" },
  { title: "Parent Review 02", src: "/videos/parent-review-2.mp4" }
];

export const COLLEGE_MARQUEE = [
  "IIT DELHI",
  "AIIMS NEW DELHI",
  "SRCC DELHI UNIVERSITY",
  "ST. STEPHEN'S COLLEGE",
  "DELHI TECHNOLOGICAL UNIVERSITY (DTU)",
  "NIT ALLAHABAD",
  "BITS PILANI",
  "NATIONAL DEFENCE ACADEMY (NDA)",
  "100% CBSE BOARD RESULTS"
];

// "What's your story?" photo grid: campus photos in /public/photo.
export const CAMPUS_STORIES = [
  { title: "Young Artists Showcase", tag: "Art & Craft", img: "/photo/story-01.jpeg" },
  { title: "Prize Distribution Ceremony", tag: "Events", img: "/photo/story-02.jpeg" },
  { title: "Certificate Award Winners", tag: "Achievements", img: "/photo/story-03.jpeg" },
  { title: "Merit Certificate Honours", tag: "Achievements", img: "/photo/story-04.jpeg" },
  { title: "Student Achievers", tag: "Achievements", img: "/photo/story-05.jpeg" },
  { title: "Junior Wing Award Winners", tag: "Achievements", img: "/photo/story-06.jpeg" },
  { title: "Festive Celebrations on Campus", tag: "Celebrations", img: "/photo/story-07.jpeg" },
  { title: "Cultural Stage Performance", tag: "Performing Arts", img: "/photo/story-08.jpeg" },
  { title: "Mythology Dress-Up Day", tag: "Festivals", img: "/photo/story-09.jpeg" },
  { title: "Guest Felicitation", tag: "Events", img: "/photo/story-10.jpeg" },
  { title: "Little Ones' Celebration", tag: "Pre-Primary", img: "/photo/story-11.jpeg" },
  { title: "Campus Garden Walk", tag: "Environment", img: "/photo/story-12.jpeg" },
  { title: "Maths Project Exhibition", tag: "STEM & Labs", img: "/photo/story-13.jpeg" },
  { title: "Exhibition Visitors", tag: "STEM & Labs", img: "/photo/story-14.jpeg" },
  { title: "Science Fun Exhibition", tag: "STEM & Labs", img: "/photo/story-15.jpeg" },
  { title: "Student Council Meet", tag: "Leadership", img: "/photo/story-16.jpeg" },
  { title: "Yellow Day Celebration", tag: "Pre-Primary", img: "/photo/story-17.jpeg" },
  { title: "Hands-On Learning", tag: "Early Years", img: "/photo/story-18.jpeg" },
  { title: "Joy on the Playground", tag: "Outdoors", img: "/photo/story-19.jpeg" },
  { title: "Computer Lab Session", tag: "Academics", img: "/photo/story-20.jpeg" },
  { title: "Library Reading Hour", tag: "Academics", img: "/photo/story-21.jpeg" },
  { title: "Ethnic Day Gathering", tag: "Celebrations", img: "/photo/story-22.jpeg" },
  { title: "Classroom Activity", tag: "Academics", img: "/photo/story-23.jpeg" },
  { title: "Kindergarten Assembly", tag: "Pre-Primary", img: "/photo/story-24.jpeg" },
  { title: "Fancy Dress Parade", tag: "Celebrations", img: "/photo/story-25.jpeg" },
  { title: "Cultural Costume Show", tag: "Performing Arts", img: "/photo/story-26.jpeg" },
  { title: "Sports Champions", tag: "Sports", img: "/photo/story-27.jpeg" },
  { title: "Festive Decorations", tag: "Festivals", img: "/photo/story-28.jpeg" },
  { title: "Nature Field Visit", tag: "Environment", img: "/photo/story-29.jpeg" },
  { title: "Investiture Ceremony", tag: "Leadership", img: "/photo/story-30.jpeg" },
  { title: "Student Council Investiture", tag: "Leadership", img: "/photo/story-31.jpeg" },
  { title: "Science Exhibition Models", tag: "STEM & Labs", img: "/photo/story-32.jpeg" }
];

// Student testimonial reels in /public/videos (portrait 9:16), used by the
// "What's your story?" slider and the Students tab in "Reasons to soar".
// TODO: replace the placeholder titles with each student's name or quote.
export const STUDENT_VOICES = [
  "20261004212448",
  "20261004215809",
  "20261004220635",
  "20261004221458",
  "20261004222631"
].map((stamp, i) => ({
  title: `Student Story ${String(i + 1).padStart(2, "0")}`,
  src: `/videos/lv_0_${stamp}.mp4`,
  poster: `/videos/lv_0_${stamp}.jpg`
}));

// Student testimonials for the "What's your story?" video carousel, using the first
// three reels above. `quote` is shown only when filled in.
export const STUDENT_TESTIMONIALS = [
  { quote: "" },
  { quote: "" },
  { quote: "" }
].map((t, i) => ({
  ...t,
  id: i + 1,
  video: STUDENT_VOICES[i].src,
  poster: STUDENT_VOICES[i].poster
}));

// Cards for the "Beyond the classroom" facts slider (SAS panel-5 .facts-slider).
export const BEYOND_FACTS = [
  { kicker: "STEM", title: "Atal Tinkering Lab", desc: "Hands-on building, coding and robotics that turn textbook principles into working projects." },
  { kicker: "Athletics", title: "Sports & Yoga", desc: "Daily physical education, yoga and an annual sports championship for every age group." },
  { kicker: "Performing Arts", title: "Music & Dance", desc: "Vocal, instrumental and classical dance training that builds stage confidence." },
  { kicker: "Creative Arts", title: "Art & Craft", desc: "Studio time for drawing, painting and craft that nurtures imagination and fine motor skills." },
  { kicker: "Mental Maths", title: "Abacus & Vedic Maths", desc: "Speed-calculation methods that sharpen concentration and number sense." },
  { kicker: "Experiential", title: "Field Trips & Planetarium", desc: "Regional excursions, planetarium visits and botanical study that take learning outdoors." }
];

// Floyd School of Technology section on the home page.
// Set `link` to the Floyd School website URL to show a "Learn More" button.
export const FLOYD_SCHOOL = {
  kicker: "TECHNOLOGY LEARNING AT RKPS",
  intro:
    "Floyd School of Technology brings hands-on technology learning to RKPS students. Children learn to code, build robots, and understand how AI works, starting from the early classes and growing with them through Class X.",
  link: "",
  photos: [
    { img: "/photo/story-20.jpeg", caption: "Computer Lab" },
    { img: "/photo/story-32.jpeg", caption: "Science & Tech Models" },
    { img: "/photo/story-15.jpeg", caption: "Student Projects" },
  ],
  programmes: [
    { icon: "code", title: "Coding", desc: "Step-by-step lessons from block coding to Python, so students learn to think logically and build their own programs." },
    { icon: "ai", title: "Artificial Intelligence", desc: "Simple, practical lessons on what AI is, how it works, and how to use it safely and wisely." },
    { icon: "robotics", title: "Robotics", desc: "Students design, build, and program robots, putting science and maths into practice." },
    { icon: "digital", title: "Digital Skills", desc: "Everyday computer skills, internet safety, and creating presentations, documents, and simple apps." },
  ],
};
