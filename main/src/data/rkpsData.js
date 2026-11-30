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
    subtitle: "CBSE-affiliated excellence, personalized care, and holistic growth for over 2,500 scholars across Ghaziabad.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide2Img,
    title: "EXTRAORDINARY CARE",
    kicker: "NURTURING VALUES",
    subtitle: "A supportive sanctuary where every child is understood, mentored, and empowered to reach their highest potential.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide3Img,
    title: "LOVE, JOY, FAITH",
    kicker: "HOLISTIC DEVELOPMENT",
    subtitle: "Balancing academic rigor with performing arts, sports academies, and lifelong character building.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  },
  {
    type: "image",
    src: slide4Img,
    title: "20 YEARS OF EXCELLENCE",
    kicker: "LEGACY SINCE 2004",
    subtitle: "Two decades of scholastic leadership, board merit distinctions, and competitive entrance triumphs.",
    cta1: "ADMISSIONS",
    cta2: "ACADEMICS"
  }
];

export const CORE_PILLARS = [
  {
    title: "QUALITY LEARNING",
    badge: "EXCELLENCE",
    desc: "CBSE academics in a stress-free setting that encourages creativity, conceptual clarity, and critical thinking with personalized teacher mentorship."
  },
  {
    title: "EVERY CHILD VALUED",
    badge: "EXTRAORDINARY CARE",
    desc: "A friendly school where each student is understood, valued, and given individual attention to foster self-confidence and moral integrity."
  },
  {
    title: "BEYOND THE CLASSROOM",
    badge: "POSSIBILITIES",
    desc: "Equal attention to athletics, yoga, music, dance, art and craft, abacus, and Vedic mathematics alongside traditional academic disciplines."
  }
];

export const WHY_CHOOSE_TABS = [
  {
    id: "EDUCATORS",
    tabLabel: "Educators",
    tag: "PRINCIPAL",
    kicker: "OUR EDUCATORS",
    title: "TEACHERS WHO RAISE THE STANDARD",
    desc: "Led by Principal Dr. Rupa Tyagi, RKPS teachers focus on the academic growth and holistic well-being of every child through dedicated classroom mentoring and continuous innovation.",
    image: principalImg, // poster shown until the video loads
    video: "/videos/lv_0_20261013064420.mp4",
    imagePosition: "50% 28%",
    stats: [
      { num: "100+", label: "Teachers & Mentors", icon: "GraduationCap" },
      { num: "8.5", label: "Avg Years Experience", icon: "Clock" },
      { num: "85%", label: "Post-Graduate Qualified", icon: "Award" },
      { num: "50+", label: "Annual Training Sessions", icon: "Users" }
    ]
  },
  {
    id: "COMMUNITY",
    tabLabel: "Community",
    tag: "COMMUNITY",
    kicker: "OUR COMMUNITY",
    title: "OVER TWO DECADES OF FAMILIES",
    desc: "Since 2004, RKPS has served families across Lal Kuan, Pratap Vihar, and Greater Ghaziabad. Parents and teachers work hand-in-hand through transparent communication and school events.",
    image: admissionsStudentsImg,
    stats: [
      { num: "15,000+", label: "Distinguished Alumni", icon: "GraduationCap" },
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
    desc: "A rich learning environment equipped with modern digital smart classes, science laboratories, computer labs, an expansive library, sports grounds, yoga studio, and activity arenas.",
    image: exteriorImg,
    stats: [
      { num: "11", label: "Specialized Facility Areas", icon: "Building2" },
      { num: "20,000+", label: "Library Books & Resources", icon: "BookOpen" },
      { num: "5", label: "Advanced Science & STEM Labs", icon: "Microscope" },
      { num: "4", label: "Sports & Athletics Arenas", icon: "Trophy" }
    ]
  },
  {
    id: "HISTORY",
    tabLabel: "History",
    tag: "DIRECTOR",
    kicker: "OUR HISTORY",
    title: "A LEGACY SINCE 2004",
    desc: "Radha Krishna Public School began in 2004 and is proudly affiliated with the Central Board of Secondary Education, New Delhi. It has steadily grown with the families and aspirations of Ghaziabad.",
    image: directorImg,
    imagePosition: "50% 28%",
    stats: [
      { num: "2004", label: "Founded with Quality Vision", icon: "Calendar" },
      { num: "100%", label: "CBSE Board Pass Record", icon: "CheckCircle2" },
      { num: "CBSE", label: "Affiliation #2132212 / 2130572", icon: "ShieldCheck" },
      { num: "20+", label: "Years of Scholastic Growth", icon: "Award" }
    ]
  },
  {
    id: "STUDENTS",
    tabLabel: "Students",
    tag: "STUDENTS",
    kicker: "OUR STUDENTS",
    title: "A FULL STUDENT LIFE",
    desc: "Students from Nursery to Class X engage in challenging classroom curricula while actively taking part in sports, martial arts, abacus, Vedic mathematics, and performing arts.",
    image: slide3Img,
    stats: [
      { num: "13", label: "Classes (Nursery to Class X)", icon: "BookOpen" },
      { num: "2,500+", label: "Enrolled Scholars", icon: "Users" },
      { num: "4", label: "Houses & Activity Guilds", icon: "Shield" },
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
    desc: "A calm, structured first step into school. Children build early language fluency, phonics, number sense, and social skills in a safe, play-way, and well-supervised setting.",
    btnText: "LEARN MORE ABOUT PRE PRIMARY",
    image: slide5Img,
    highlights: ["Sensory Discovery & Motor Skills", "Montessori Play-way Routines", "Phonics, Rhymes & Story Circles"]
  },
  {
    id: "primary",
    label: "Primary",
    stageName: "Primary School",
    ageRange: "Classes I to V • Ages 6–10",
    desc: "Strong foundations in reading, writing, and mathematics, taught with clear routines, interactive smartboards, and regular feedback to parents.",
    btnText: "LEARN MORE ABOUT PRIMARY SCHOOL",
    image: slide2Img,
    highlights: ["Mental Math & Bilingual Literacy", "Environmental Science Investigations", "Abacus & Computer Basics"]
  },
  {
    id: "middle",
    label: "Middle",
    stageName: "Middle School",
    ageRange: "Classes VI to VIII • Ages 11–13",
    desc: "Subjects deepen and expectations rise. Students learn to study independently with hands-on composite science labs while teachers track conceptual progress closely.",
    btnText: "LEARN MORE ABOUT MIDDLE SCHOOL",
    image: slide3Img,
    highlights: ["Physics, Chemistry & Biology Labs", "Advanced Problem Solving", "Inter-House Debates & Athletics"]
  },
  {
    id: "secondary",
    label: "Secondary",
    stageName: "Secondary School",
    ageRange: "Classes IX & X • Ages 14–16",
    desc: "Focused CBSE preparation with careful subject guidance, structured mock assessments, and steady academic support through the milestone Class X board year.",
    btnText: "LEARN MORE ABOUT SECONDARY SCHOOL",
    image: slide4Img,
    highlights: ["Board Examination Mastery", "Regular Revision & Diagnostic Tests", "Personalized Mentor Guidance"]
  }
];

export const BEYOND_CLASSROOM_TABS = [
  {
    id: "co-curriculars",
    label: "Co-Curriculars",
    title: "CO-CURRICULARS",
    desc: "Our co-curricular program encourages character development through unique and rewarding experiences. Students learn to collaborate, take risks, and persevere. Our scholars gain a deeper understanding and appreciation of themselves and others through athletics, martial arts, music, dance, and Vedic mathematics.",
    cta: "MORE ABOUT CO-CURRICULARS",
    primaryImage: slide4Img,
    secondaryImage: admissionsStudentsImg
  },
  {
    id: "experiential",
    label: "Experiential Learning",
    title: "EXPERIENTIAL LEARNING",
    desc: "Hands-on discovery brings textbook principles into vivid life. Through our Atal Tinkering Lab, microclimate botanical study, interactive planetarium visits, and regional field trips, students develop critical inquiry and scientific temperament.",
    cta: "MORE ABOUT EXPERIENTIAL LEARNING",
    primaryImage: exteriorImg,
    secondaryImage: slide2Img
  },
  {
    id: "service",
    label: "Service Learning",
    title: "SERVICE LEARNING",
    desc: "Ethical leadership and community compassion are foundational at RKPS. Scholars lead cleanliness drives, environmental sapling plantations, and literacy outreach, understanding their vital civic duty to society and nation.",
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
