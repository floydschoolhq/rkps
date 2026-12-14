import React from 'react';
import { Link } from 'react-router-dom';
import schoolExteriorImg from '@assets/Radha Krishna Public School Exterior.webp';
import schoolBuildingImg from '@assets/photos/school-building.webp';
import classroomImg from '@assets/photos/classroom-study.webp';
import sportsImg from '@assets/photos/sports-exercise.webp';
import smartClassImg from '@assets/photos/smart-classroom.webp';
import trophyImg from '@assets/photos/trophy-winners.webp';
import PageHero from '../components/ui/PageHero';

const MILESTONES = [
  {
    year: '2004',
    title: 'The school opens',
    desc: 'Radha Krishna Public School opened in Ghaziabad with its first batch of students and a clear aim: good education built on good values.',
    img: schoolExteriorImg,
    alt: 'The Radha Krishna Public School building in Pratap Vihar'
  },
  {
    year: '2005',
    title: 'CBSE affiliation',
    desc: 'The school received CBSE affiliation (No. 2132212) for classes up to Class X, along with its science and computer labs.',
    img: classroomImg,
    alt: 'Students working at their desks in a classroom'
  },
  {
    year: '2012',
    title: 'New sports facilities',
    desc: 'New sports courts and a cricket practice area were added, with trained physical education teachers.',
    img: sportsImg,
    alt: 'Students doing exercises on the sports ground'
  },
  {
    year: '2018',
    title: 'Smart classrooms and STEM',
    desc: 'Smart boards in every classroom, campus-wide internet, and a robotics and tinkering lab.',
    img: smartClassImg,
    alt: 'Students watching a lesson on a classroom smart board'
  },
  {
    year: '2024',
    title: 'Growing further',
    desc: 'Over twenty years of strong board results, with new facilities and AI and IT subjects added for students.',
    img: trophyImg,
    alt: 'Students holding their trophies with their teacher'
  }
];

export default function SchoolLegacyPage({ onOpenAdmission }) {
  return (
    <div className="bg-white text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'About RKPS' }, { label: 'School Legacy' }]}
        kicker="Serving Ghaziabad Since 2004"
        title="Our School"
        accent="History"
        subtitle="Over twenty years of good teaching, strong values, and students who make their families and school proud."
        image={schoolBuildingImg}
      />

      {/* The story in one paragraph: the numbers live in the sentence, not in a stat grid. */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-4">
        <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#0b2a63] leading-snug tracking-tight">
          In 2004, Radha Krishna Public School opened in Pratap Vihar with its first batch of students and one
          aim: good education built on good values. Twenty years on, it has more than{' '}
          <span className="text-[#a22634]">2,500 students</span>, over{' '}
          <span className="text-[#a22634]">100 teachers</span> and more than{' '}
          <span className="text-[#a22634]">10,000 alumni</span>.
        </p>
      </section>

      {/* Photo timeline: each year set huge, overlapping the edge of its photo, alternating sides. */}
      <section aria-labelledby="milestones-heading" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="milestones-heading" className="sr-only">Our milestones</h2>
          <ol className="space-y-20 sm:space-y-28">
            {MILESTONES.map((m, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={m.year} data-reveal className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                    <img
                      src={m.img}
                      alt={m.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover rounded-lg"
                    />
                  </div>
                  <div
                    className={`lg:col-span-5 relative ${
                      flip ? 'lg:order-1 lg:pr-12 lg:text-right' : 'lg:pl-12'
                    }`}
                  >
                    <p
                      aria-hidden="true"
                      className={`flex items-center gap-3 font-bebas text-5xl sm:text-6xl leading-none tracking-wide text-[#071f4c] ${flip ? 'lg:justify-end' : ''}`}
                    >
                      <span className="h-1 w-10 rounded-full bg-[#faba28]" />
                      {m.year}
                    </p>
                    <h3 className={`mt-4 text-xl sm:text-2xl font-bold text-[#a22634] ${flip ? 'lg:ml-auto' : ''}`}>
                      <span className="sr-only">{m.year}: </span>
                      {m.title}
                    </h3>
                    <p className={`mt-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-md ${flip ? 'lg:ml-auto' : ''}`}>
                      {m.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Admissions: closing navy band with a crimson top rule, matching the other pages. */}
      <section className="border-t-4 border-[#a22634] bg-[#0b2a63] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-bebas text-5xl sm:text-7xl uppercase tracking-wider leading-[0.9]">
              Admissions for 2027–28 are open
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              Give your child a strong start in studies and values at Radha Krishna Public School.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={onOpenAdmission}
              className="font-bebas px-8 py-3.5 rounded-full bg-[#faba28] hover:bg-white text-[#071f4c] text-lg sm:text-xl uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Apply for 2027–28
            </button>
            <Link
              to="/vision-mission"
              className="font-semibold text-white underline underline-offset-4 decoration-2 hover:text-[#faba28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Read our vision and mission
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
