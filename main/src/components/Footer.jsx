import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '@assets/logo.jpg';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SCHOOL_INFO } from '../data/rkpsData';

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export default function Footer({ onNavigateAction }) {
  return (
    <footer className="bg-white text-[#2b2b2b] border-t border-slate-200 pt-16 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Column Institutional Layout (Exact match of SAS Page 17) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-slate-200">
          {/* Column 1: School Identity & Social Media */}
          <div className="md:col-span-12 lg:col-span-4 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={logoImg}
                alt="Radha Krishna Public School"
                className="w-14 h-14 rounded-full border-2 border-[#0b2a63] object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#0b2a63] tracking-wide uppercase leading-none">
                  RADHA KRISHNA PUBLIC SCHOOL
                </h3>
                <span className="text-xs text-[#a22634] font-semibold tracking-wider uppercase">
                  GHAZIABAD • EST. 2004
                </span>
              </div>
            </Link>

            <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              Affiliated to the Central Board of Secondary Education (CBSE), New Delhi.
              Good education, good values, and plenty of sports and activities for every child.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3 text-[#0b2a63]">
              <a
                href={SCHOOL_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0b2a63] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={SCHOOL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#a22634] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={SCHOOL_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="YouTube"
              >
                <YoutubeIcon />
              </a>
              <a
                href={SCHOOL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0b2a63] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>

          {/* Column 2: CONTACT */}
          <div className="md:col-span-6 lg:col-span-4">
            <h4 className="font-bebas text-2xl text-[#0b2a63] tracking-wider uppercase mb-4">
              CONTACT
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#a22634] shrink-0 mt-0.5" />
                <span>
                  <strong>Main Campus:</strong> NH-9, Lal Kuan, Ghaziabad, Uttar Pradesh 201001
                  <br />
                  <strong>City Wing:</strong> Sector-11, Pratap Vihar, Ghaziabad 201009
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#a22634] shrink-0" />
                <span>
                  <a href="tel:9810624925" className="hover:text-[#a22634] transition-colors">9810624925</a>,{' '}
                  <a href="tel:9315099591" className="hover:text-[#a22634] transition-colors">9315099591</a>,{' '}
                  <a href="tel:9310300600" className="hover:text-[#a22634] transition-colors">9310300600</a>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#a22634] shrink-0" />
                <a href="mailto:rkps.gzb@gmail.com" className="hover:text-[#a22634] transition-colors">
                  rkps.gzb@gmail.com
                </a>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0b2a63] hover:text-[#a22634] transition-colors"
                >
                  <span>Directions & Enquiry Desk →</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Column 3: QUICK LINKS (2 sub-columns covering EVERY page & portal) */}
          <div className="md:col-span-6 lg:col-span-4">
            <h4 className="font-bebas text-2xl text-[#0b2a63] tracking-wider uppercase mb-4">
              QUICK LINKS
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600">
              <Link to="/admissions" className="hover:text-[#a22634] transition-colors">
                Admissions 2026–27
              </Link>
              <Link to="/school-legacy" className="hover:text-[#a22634] transition-colors">
                School Legacy
              </Link>
              <button
                onClick={() => onNavigateAction({ action: 'admission' })}
                className="text-left hover:text-[#a22634] transition-colors cursor-pointer"
              >
                Apply Online Now
              </button>
              <Link to="/vision-mission" className="hover:text-[#a22634] transition-colors">
                Vision & Mission
              </Link>
              <button
                onClick={() => onNavigateAction({ action: 'visit' })}
                className="text-left hover:text-[#a22634] transition-colors cursor-pointer"
              >
                Schedule a Visit
              </button>
              <Link to="/directors-desk" className="hover:text-[#a22634] transition-colors">
                Director's Desk
              </Link>
              <button
                onClick={() => onNavigateAction({ action: 'virtual-tour' })}
                className="text-left hover:text-[#a22634] transition-colors cursor-pointer"
              >
                Virtual Campus Tour
              </button>
              <Link to="/principals-desk" className="hover:text-[#a22634] transition-colors">
                Principal's Desk
              </Link>
              <button
                onClick={() => onNavigateAction({ action: 'erp-parent' })}
                className="text-left hover:text-[#a22634] transition-colors cursor-pointer"
              >
                ERP & Parent Portal
              </button>
              <Link to="/facilities" className="hover:text-[#a22634] transition-colors">
                Campus & Facilities
              </Link>
              <button
                onClick={() => onNavigateAction({ action: 'erp-student' })}
                className="text-left hover:text-[#a22634] transition-colors cursor-pointer"
              >
                Student & SEVA Portal
              </button>
              <Link to="/gallery" className="hover:text-[#a22634] transition-colors">
                Photo Gallery
              </Link>
              <Link to="/downloads#curriculum" className="hover:text-[#a22634] transition-colors">
                CBSE Curriculum
              </Link>
              <Link to="/mandatory-disclosure" className="hover:text-[#a22634] transition-colors">
                School Information & Disclosures
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col lg:flex-row items-center lg:items-start justify-between text-[11px] text-slate-500 gap-4 text-center lg:text-left">
          <span>
            CBSE Affiliation No: <strong>2132212 / 2130572</strong> • School Code: <strong>60883</strong>
          </span>
          <div className="flex flex-col items-center lg:items-end gap-2">
            {/* Gaps instead of "•" separators: when the row wraps, bullets dangle at line ends. */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-5 gap-y-2">
              <Link to="/mandatory-disclosure" className="hover:text-[#0b2a63] hover:underline">
                Public Disclosure
              </Link>
              <a
                href="/fee-structure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0b2a63] hover:underline"
              >
                Fee Structure (PDF)
              </a>
              <Link to="/contact" className="hover:text-[#0b2a63] hover:underline">
                Child Safeguarding & Contact
              </Link>
            </div>
            <span>Copyright © 2026 Radha Krishna Public School. All rights reserved.</span>
            <span>
              Designed by{' '}
              <a
                href="https://floydschool.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0b2a63] hover:text-[#a22634] hover:underline"
              >
                the Floyd School of Technology
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
