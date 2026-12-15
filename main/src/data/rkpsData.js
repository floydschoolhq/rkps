// Import media assets from shared repository
import slide1Video from '@assets/slides/1.mp4';
import slide2Img from '@assets/photos/play-area.webp';
import sportsExerciseImg from '@assets/photos/sports-exercise.webp';
import classroomSeniorImg from '@assets/photos/classroom-senior.webp';
import slide4Img from '@assets/photos/trophy-winners.webp';
import directorImg from '@assets/photos/director.webp';
import schoolBuildingImg from '@assets/photos/school-building.webp';
import admissionsStudentsImg from '@assets/photos/students-smiling.webp';
import logoImg from '@assets/logo.jpg';
import topper_anusha_pandey from '@assets/toppers/anusha-pandey.webp';
import topper_vidhi_gaur from '@assets/toppers/vidhi-gaur.webp';
import topper_pranav_pratap_singh from '@assets/toppers/pranav-pratap-singh.webp';
import topper_himani_bhardwaj from '@assets/toppers/himani-bhardwaj.webp';
import topper_aryan_yadav from '@assets/toppers/aryan-yadav.webp';
import topper_ashu_sharma from '@assets/toppers/ashu-sharma.webp';
import floydMentorImg from '@assets/floyd/mentor-lab.webp';
import floydRoverImg from '@assets/floyd/project-rover.webp';
import floydBuildImg from '@assets/floyd/step-build.webp';
import floydLogoImg from '@assets/floyd/floyd-logo.png';

export const SCHOOL_INFO = {
  name: "Radha Krishna Public School",
  tagline: "Quality Education for All",
  founded: "2004",
  yearsOfExcellence: "20+",
  affiliation: "Affiliated to CBSE, New Delhi (Affiliation Code: 2132212 / 2130572)",
  principal: "Dr. Rupa Rani Tyagi",
  director: "Mr. Satish Yadav",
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
    youtube: "https://www.youtube.com/@radhakrishnapublicschool5796"
  }
};

export const HERO_SLIDES = [
  {
    type: "video",
    src: slide1Video,
    title: "EDUCATION FOR ALL",
    kicker: "RADHA KRISHNA PUBLIC SCHOOL",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide2Img,
    title: "CARE FOR EVERY CHILD",
    kicker: "VALUES FIRST",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: "/photo/story-19.jpeg",
    title: "LOVE, JOY, FAITH",
    kicker: "ALL-ROUND DEVELOPMENT",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide4Img,
    title: "20+ YEARS IN GHAZIABAD",
    kicker: "SINCE 2004",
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
    desc: "Led by Principal Dr. Rupa Rani Tyagi, our teachers look after each child's studies and well-being, with close classroom guidance and regular training.",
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
    // Slide stays 7 s; its photos swap every 3.5 s.
    images: [admissionsStudentsImg, "/photo/story-22.jpeg"],
    slideMs: 7000,
    wide: true, // landscape photo: shown in a landscape frame so nothing is cropped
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
    image: schoolBuildingImg,
    images: [schoolBuildingImg, "/photo/story-21.jpeg"],
    slideMs: 7000,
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
    image: sportsExerciseImg,
    // The team photo is shown whole ("contain") inside the same frame instead of being cropped.
    images: [sportsExerciseImg, { src: "/photo/story-27.jpeg", contain: true }],
    slideMs: 7000,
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
    ageRange: "Nursery, LKG & UKG",
    desc: "A gentle first step into school: phonics, numbers and social skills, learned through play.",
    btnText: "LEARN MORE ABOUT PRE PRIMARY",
    image: "/photo/story-17.jpeg"
  },
  {
    id: "primary",
    label: "Primary",
    stageName: "Primary School",
    ageRange: "Classes I to V",
    desc: "Strong basics in reading, writing and maths, with clear routines and regular updates to parents.",
    btnText: "LEARN MORE ABOUT PRIMARY SCHOOL",
    image: slide2Img
  },
  {
    id: "middle",
    label: "Middle",
    stageName: "Middle School",
    ageRange: "Classes VI to VIII",
    desc: "Deeper subjects, hands-on lab work, and learning to study independently.",
    btnText: "LEARN MORE ABOUT MIDDLE SCHOOL",
    image: classroomSeniorImg
  },
  {
    id: "secondary",
    label: "Secondary",
    stageName: "Secondary School",
    ageRange: "Classes IX & X",
    desc: "Focused preparation for the CBSE Class X board exams, with regular practice tests.",
    btnText: "LEARN MORE ABOUT SECONDARY SCHOOL",
    image: slide4Img
  }
];

// Real RKPS results from CBSE Class X 2025.
// Photos are saved in assets/toppers/. Add a student's own words in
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
export const PARENT_TESTIMONIALS = [
  {
    title: "Dr. Azad Alam Siddiqui",
    src: "/videos/parent-review-1.mp4"
  },
  {
    title: "Mrs. Kanika Pandey",
    src: "/videos/parent-review-2.mp4"
  },
  {
    title: "Mr. Ratan Pal Singh",
    src: "/videos/parent-review-3.mp4"
  }
];

// "What's your story?" photo grid: campus photos in /public/photo.
export const CAMPUS_STORIES = [
  { title: "Young Artists Showcase", tag: "Art & Craft", img: "/photo/story-01.jpeg", w: 1600, h: 896 },
  { title: "Prize Distribution Ceremony", tag: "Events", img: "/photo/story-02.jpeg", w: 1600, h: 896 },
  { title: "Certificate Award Winners", tag: "Achievements", img: "/photo/story-03.jpeg", w: 1280, h: 720 },
  { title: "Merit Certificate Honours", tag: "Achievements", img: "/photo/story-04.jpeg", w: 1280, h: 720 },
  { title: "Student Achievers", tag: "Achievements", img: "/photo/story-05.jpeg", w: 1280, h: 720 },
  { title: "Junior Wing Award Winners", tag: "Achievements", img: "/photo/story-06.jpeg", w: 1280, h: 960 },
  { title: "Festive Celebrations on Campus", tag: "Celebrations", img: "/photo/story-07.jpeg", w: 1600, h: 896 },
  { title: "Cultural Stage Performance", tag: "Performing Arts", img: "/photo/story-08.jpeg", w: 1280, h: 720 },
  { title: "Mythology Dress-Up Day", tag: "Festivals", img: "/photo/story-09.jpeg", w: 1600, h: 896 },
  { title: "Guest Felicitation", tag: "Events", img: "/photo/story-10.jpeg", w: 1600, h: 896 },
  { title: "Little Ones' Celebration", tag: "Pre-Primary", img: "/photo/story-11.jpeg", w: 1599, h: 899 },
  { title: "Campus Garden Walk", tag: "Environment", img: "/photo/story-12.jpeg", w: 1280, h: 720 },
  { title: "Maths Project Exhibition", tag: "STEM & Labs", img: "/photo/story-13.jpeg", w: 1280, h: 960 },
  { title: "Exhibition Visitors", tag: "STEM & Labs", img: "/photo/story-14.jpeg", w: 1280, h: 960 },
  { title: "Science Fun Exhibition", tag: "STEM & Labs", img: "/photo/story-15.jpeg", w: 1280, h: 720 },
  { title: "Student Council Meet", tag: "Leadership", img: "/photo/story-16.jpeg", w: 1599, h: 899 },
  { title: "Yellow Day Celebration", tag: "Pre-Primary", img: "/photo/story-17.jpeg", w: 1080, h: 779 },
  { title: "Hands-On Learning", tag: "Early Years", img: "/photo/story-18.jpeg", w: 1080, h: 1069 },
  { title: "Joy on the Playground", tag: "Outdoors", img: "/photo/story-19.jpeg", w: 1599, h: 899 },
  { title: "Computer Lab Session", tag: "Academics", img: "/photo/story-20.jpeg", w: 1280, h: 720 },
  { title: "Library Reading Hour", tag: "Academics", img: "/photo/story-21.jpeg", w: 1280, h: 720 },
  { title: "Ethnic Day Gathering", tag: "Celebrations", img: "/photo/story-22.jpeg", w: 1600, h: 896 },
  { title: "Classroom Activity", tag: "Academics", img: "/photo/story-23.jpeg", w: 1280, h: 720 },
  { title: "Kindergarten Assembly", tag: "Pre-Primary", img: "/photo/story-24.jpeg", w: 1600, h: 739 },
  { title: "Fancy Dress Parade", tag: "Celebrations", img: "/photo/story-25.jpeg", w: 1600, h: 896 },
  { title: "Cultural Costume Show", tag: "Performing Arts", img: "/photo/story-26.jpeg", w: 1280, h: 720 },
  { title: "Sports Champions", tag: "Sports", img: "/photo/story-27.jpeg", w: 1600, h: 1200 },
  { title: "Festive Decorations", tag: "Festivals", img: "/photo/story-28.jpeg", w: 899, h: 1599 },
  { title: "Nature Field Visit", tag: "Environment", img: "/photo/story-29.jpeg", w: 1280, h: 720 },
  { title: "Investiture Ceremony", tag: "Leadership", img: "/photo/story-30.jpeg", w: 1280, h: 720 },
  { title: "Student Council Investiture", tag: "Leadership", img: "/photo/story-31.jpeg", w: 1280, h: 720 },
  { title: "Science Exhibition Models", tag: "STEM & Labs", img: "/photo/story-32.jpeg", w: 1280, h: 720 }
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
  poster: `/photo/lv_0_${stamp}.jpg`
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

// Floyd School of Technology section on the home page.
// Set `link` to the Floyd School website URL to show a "Learn More" button.
export const FLOYD_SCHOOL = {
  kicker: "OUR TECHNOLOGY PARTNER",
  logo: floydLogoImg,
  // RKPS's own wording, not the partner's marketing copy. No class range or partner-wide numbers:
  // the old "Classes 4 to 12" was wrong for RKPS (Nursery to Class X).
  intro:
    "RKPS has partnered with Floyd School of Technology to bring AI, coding, robotics and STEM education into the school day. Floyd mentors teach on our campus, in our own computer lab, and every student learns by building real projects.",
  link: "https://floydschool.in/school-partnerships",
  // Expanding step cards: how a Floyd class works, in order.
  steps: [
    {
      title: "Learn from a Mentor",
      body: "Trained Floyd mentors come to RKPS for every session and guide small teams through each new idea, from the very first class onwards.",
      image: floydMentorImg,
      imageKind: "photo",
      imagePosition: "78% 28%",
    },
    {
      title: "Solve a Real Problem",
      body: "Students spot a real problem around them, at school, at home or in the community, and plan a project that solves it using science, technology and engineering.",
      image: floydRoverImg,
      imageKind: "cutout",
    },
    {
      title: "Build It, Show It",
      body: "Teams build step by step, test with real users and present their work at Floyd Pitch Days and exhibitions. The course follows NEP 2020 and CBSE's Computational Thinking and AI curriculum.",
      image: floydBuildImg,
      imageKind: "photo",
      imagePosition: "52% 40%",
    },
  ],
};
